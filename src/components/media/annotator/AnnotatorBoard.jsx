import { useEffect , useImperativeHandle , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import annotateImage            from '../../../helpers/images/annotateImage' ;
import { RESIZE_DEFAULTS }      from '../../../helpers/images/resizeImage' ;
import isEditableTarget         from '../../../helpers/keyboard/isEditableTarget' ;

import hiddenTones                                                 from '../../../helpers/images/annotations/hiddenTones' ;
import { ANNOTATION_TYPES , STAMP_LOOKS , STAMP_REACH , TEXT_RATIO } from '../../../helpers/images/annotations/annotationShapes' ;
import { textFont }                                                from '../../../helpers/images/annotations/drawAnnotations' ;
import { boundsOf , gripsOf , holdText , isStroke , moveAnnotation , nextNumber , pullAnnotation , settleAnnotation , turnStamp } from '../../../helpers/images/annotations/editAnnotation' ;

import AnnotatorOptions from './AnnotatorOptions' ;
import AnnotatorSurface from './AnnotatorSurface' ;
import AnnotatorTools   from './AnnotatorTools' ;

import useAnnotations from './useAnnotations' ;
import useBoardView   from './useBoardView' ;

import { SELECT , SHAPE , SHAPES , TOOLS , describeAnnotation , markerColorOf , nameFor , thicknessFor } from './tools' ;

const { HIDE , MARKER , PEN , STAMP , TEXT } = ANNOTATION_TYPES ;

/** The smaller copy the tones of a hidden area are read from. @type {number} */
const COPY_SIZE = 400 ;

/** One press of an arrow, in pixels of the page, and with Shift. */
const STEP      = 1 ;
const LONG_STEP = 10 ;

/** What they turn a stamp by, in radians : 5 degrees, and with Shift an eighth of a turn. */
const TURN      = Math.PI / 36 ;
const LONG_TURN = Math.PI / 4 ;

/** How far the arrows move inside the image when nothing is selected. @type {number} */
const PAN_STEP = 60 ;

const ARROWS =
{
    ArrowDown  : { dx :  0 , dy :  1 } ,
    ArrowLeft  : { dx : -1 , dy :  0 } ,
    ArrowRight : { dx :  1 , dy :  0 } ,
    ArrowUp    : { dx :  0 , dy : -1 } ,
} ;

/** `true` is the size and the quality of `resizeImage`, the type being kept. */
const resizeOptions = resize => resize === true ? { maxSize : RESIZE_DEFAULTS.maxSize , quality : RESIZE_DEFAULTS.quality } : resize || {} ;

/** The width of a line in the font of the page. */
const measureWith = family =>
{
    const context = document.createElement( 'canvas' ).getContext( '2d' ) ;

    return ( line , height ) =>
    {
        context.font = textFont( 100 , family ) ;
        return context.measureText( line ).width * height / 100 ;
    } ;
} ;

/** The same annotation, or a new one that says the same. */
const isSame = ( a , b ) => JSON.stringify( a ) === JSON.stringify( b ) ;

/**
 * The image once it is read : its annotations, its tools, and the keys.
 *
 * @module components/media/annotator/AnnotatorBoard
 *
 * @param {Object} props - Those of {@link module:components/media/ImageAnnotator}, and :
 * @param {Object} props.labels
 * @param {{ width : number , height : number }} props.image - The size of the image, upright.
 * @param {{ file : File|Blob , url : string }} props.source
 */
const AnnotatorBoard = ( { alt = '' , autoFocus , colors , defaultColor , defaultLook , defaultSize , defaultTool , defaultValue , image , labels , onChange , ref , resize , shapes , source , stamps , tools } ) =>
{
    const imageRef = useRef( null ) ;
    const stageRef = useRef( null ) ;

    const history = useAnnotations( defaultValue ) ;
    const view    = useBoardView( stageRef , image ) ;

    const { commit , list } = history ;

    const [ color    , setColor    ] = useState( defaultColor ?? colors[ 0 ]?.value ) ;
    const [ filled   , setFilled   ] = useState( false ) ;
    const [ look     , setLook     ] = useState( defaultLook ) ;
    const [ marker   , setMarker   ] = useState( () => markerColorOf( colors ) ?? color ) ;
    const [ shape    , setShape    ] = useState( shapes[ 0 ] ) ;
    const [ size     , setSize     ] = useState( () => thicknessFor( defaultSize , image ) ) ;
    const [ stamp    , setStamp    ] = useState( stamps[ 0 ] ) ;
    const [ tool     , setTool     ] = useState( defaultTool ) ;

    const [ draft    , setDraft    ] = useState( null ) ;
    const [ editing  , setEditing  ] = useState( null ) ;
    const [ font     , setFont     ] = useState( {} ) ;
    const [ grip     , setGrip     ] = useState( null ) ;
    const [ panning  , setPanning  ] = useState( false ) ;
    const [ said     , setSaid     ] = useState( { text : '' , turn : 0 } ) ;
    const [ selected , setSelected ] = useState( null ) ;

    // An undo may take the selected one away.
    const current = list.find( ( { id } ) => id === selected ) ?? null ;

    // --------- The font of the texts : the one of the page, measured again once it is loaded

    useEffect( () =>
    {
        const { fontFamily : family } = getComputedStyle( stageRef.current ) ;

        let there = true ;

        const read = () => there && setFont( { family , measure : measureWith( family ) } ) ;

        read() ;
        document.fonts?.load( textFont( 20 , family ) ).then( read , () => {} ) ;

        return () =>
        {
            there = false ;
        } ;
    }
    , [] ) ;

    const { family , measure } = font ;

    // --------- Told to the host

    const latest = useRef( null ) ;
    useEffect( () =>
    {
        latest.current = onChange ;
    } ) ;

    const told = useRef( null ) ;
    useEffect( () =>
    {
        if ( told.current !== list )
        {
            told.current = list ;
            latest.current?.( list ) ;
        }
    }
    , [ list ] ) ;

    useEffect( () =>
    {
        if ( autoFocus )
        {
            stageRef.current.focus( { preventScroll : true } ) ;
        }
    }
    , [ autoFocus ] ) ;

    // The key may be let go in another window.
    useEffect( () =>
    {
        const stop = () => setPanning( false ) ;

        globalThis.addEventListener( 'blur' , stop ) ;
        return () => globalThis.removeEventListener( 'blur' , stop ) ;
    }
    , [] ) ;

    // --------- What is hidden takes two tones of the image

    const copy = useRef( null ) ;

    const dress = annotation =>
    {
        if ( annotation?.type !== HIDE )
        {
            return annotation ;
        }

        if ( !copy.current )
        {
            const scale  = Math.min( 1 , COPY_SIZE / Math.max( image.width , image.height ) ) ;
            const width  = Math.max( 1 , Math.round( image.width  * scale ) ) ;
            const height = Math.max( 1 , Math.round( image.height * scale ) ) ;

            const context = Object.assign( document.createElement( 'canvas' ) , { height , width } ).getContext( '2d' ) ;

            context.drawImage( imageRef.current , 0 , 0 , width , height ) ;
            copy.current = { pixels : context.getImageData( 0 , 0 , width , height ) , scale } ;
        }

        return { ...annotation , tones : hiddenTones( boundsOf( annotation ) , copy.current.pixels , copy.current.scale ) } ;
    } ;

    // --------- What is done to the annotations

    /** Read aloud, even the same sentence twice. */
    const say = text => setSaid( ( { turn } ) => ( { text , turn : turn + 1 } ) ) ;

    /** What had the focus in the image may go : the keys stay with the image. */
    const keepFocus = () =>
    {
        if ( stageRef.current.contains( document.activeElement ) )
        {
            stageRef.current.focus( { preventScroll : true } ) ;
        }
    } ;

    const add = ( annotation , held = true ) =>
    {
        commit( before => [ ...before , annotation ] ) ;
        setSelected( held ? annotation.id : null ) ;
        say( format( labels.added ?? 'Added : {0}' , describeAnnotation( annotation , labels ) ) ) ;
    } ;

    const replace = ( annotation , tag ) => commit( before =>
    {
        const old = before.find( ( { id } ) => id === annotation.id ) ;
        return !old || isSame( old , annotation ) ? before : before.map( one => ( one === old ? annotation : one ) ) ;
    }
    , tag ) ;

    /** What a stamp says ; the numbers follow each other. */
    const stamped = name => ( { ...name === STAMP_LOOKS.NUMBER && { number : nextNumber( list ) } , stamp : name } ) ;

    const create = ( type , { x , y } ) =>
    {
        const id = Math.max( 0 , ...list.map( annotation => annotation.id ) ) + 1 ;

        switch ( type )
        {
            // The press is on the middle of the first line.
            case TEXT   : return { color , id , size , text : '' , type , x , y : y - size * TEXT_RATIO * 0.6 } ;
            case HIDE   : return { id , look , size : thicknessFor( 'medium' , image ) , type , x1 : x , x2 : x , y1 : y , y2 : y } ;
            case PEN    : return { color , id , points : [ [ x , y ] ] , size , type } ;
            case MARKER : return { color : marker , id , points : [ [ x , y ] ] , size , type } ;
            // Its point is on the left, unless the edge would cut it.
            case STAMP  : return { color , id , size , ...stamped( stamp ) , turn : x < size * STAMP_REACH ? 0 : Math.PI , type , x , y } ;
            case SHAPE  : return { color , ...filled && { filled } , id , size , type : shape , x1 : x , x2 : x , y1 : y , y2 : y } ;
            default     : return { color , id , size , type , x1 : x , x2 : x , y1 : y , y2 : y } ;
        }
    } ;

    const drop = ( annotation , isNew ) =>
    {
        const settled = settleAnnotation( annotation ) ;

        if ( isNew )
        {
            // Its points would be in the way of the next line drawn by hand.
            add( settled , !isStroke( settled ) ) ;
        }
        else
        {
            replace( settled ) ;
        }
    } ;

    const edit = ( annotation , isNew ) =>
    {
        setSelected( annotation.id ) ;
        setEditing( { annotation , isNew } ) ;
    } ;

    /** The list with the text being typed, as it will be. */
    const withText = before =>
    {
        const { annotation : typed , isNew } = editing ?? {} ;

        if ( !typed )
        {
            return before ;
        }

        const annotation = holdText( { ...typed , text : typed.text.trimEnd() } , image , measure ) ;

        const old = before.find( ( { id } ) => id === annotation.id ) ;

        // Ended twice in one press, by the key then by the focus that leaves : it is there already.
        if ( isNew )
        {
            return annotation.text && !old ? [ ...before , annotation ] : before ;
        }

        if ( !old )
        {
            return before ;
        }

        return !annotation.text
            ? before.filter( one => one !== old )
            : old.text === annotation.text ? before : before.map( one => ( one === old ? annotation : one ) ) ;
    } ;

    const endEdit = () =>
    {
        if ( !editing )
        {
            return ;
        }

        const empty = !editing.annotation.text.trim() ;

        commit( withText ) ;
        setEditing( null ) ;
        setSelected( empty ? null : editing.annotation.id ) ;

        if ( !empty )
        {
            setTool( SELECT ) ;
        }

        const sentence = editing.isNew
            ? !empty && ( labels.added ?? 'Added : {0}' )
            : empty ? labels.removed ?? 'Removed : {0}' : labels.changed ?? 'Changed : {0}' ;

        if ( sentence )
        {
            say( format( sentence , nameFor( TEXT , labels ) ) ) ;
        }
    } ;

    const remove = () =>
    {
        if ( current )
        {
            commit( before => before.filter( ( { id } ) => id !== current.id ) ) ;
            setSelected( null ) ;
            say( format( labels.removed ?? 'Removed : {0}' , describeAnnotation( current , labels ) ) ) ;
            keepFocus() ;
        }
    } ;

    const clear = () =>
    {
        commit( before => ( before.length === 0 ? before : [] ) ) ;
        setSelected( null ) ;

        if ( list.length > 0 )
        {
            say( labels.cleared ?? 'Everything is removed' ) ;
        }
    } ;

    const undo = () =>
    {
        keepFocus() ;
        history.undo() ;

        if ( history.canUndo )
        {
            say( labels.undone ?? 'Undone' ) ;
        }
    } ;

    const redo = () =>
    {
        keepFocus() ;
        history.redo() ;

        if ( history.canRedo )
        {
            say( labels.redone ?? 'Done again' ) ;
        }
    } ;

    const chooseTool = next =>
    {
        setTool( next ) ;

        if ( next !== SELECT )
        {
            keepFocus() ;
            setSelected( null ) ;
        }
    } ;

    // A choice is for the selected one, and for the next ones.
    const choose = ( name , value , set ) =>
    {
        set( value ) ;

        if ( current )
        {
            replace( settleAnnotation( { ...current , [ name ] : value } ) ) ;
        }
    } ;

    const chooseStamp = value =>
    {
        setStamp( value ) ;

        if ( current && current.stamp !== value )
        {
            const { number , stamp : before , ...rest } = current ;
            replace( { ...rest , ...stamped( value ) } ) ;
        }
    } ;

    /** Without a pointer : in the middle of what is seen. */
    const place = () =>
    {
        const { height , width } = view.room ;

        const middle = { x : ( width / 2 - view.x ) / view.scale , y : ( height / 2 - view.y ) / view.scale } ;

        if ( tool === TEXT )
        {
            edit( create( TEXT , middle ) , true ) ;
            return ;
        }

        if ( tool === STAMP )
        {
            add( create( STAMP , middle ) ) ;
            return ;
        }

        const reach = { x : Math.min( width / view.scale , image.width ) / 8 , y : Math.min( height / view.scale , image.height ) / 8 } ;

        if ( tool === PEN || tool === MARKER )
        {
            add( { ...create( tool , middle ) , points : [ [ middle.x - reach.x , middle.y ] , [ middle.x + reach.x , middle.y ] ] } ) ;
            return ;
        }

        const box = { x1 : middle.x - reach.x , x2 : middle.x + reach.x , y1 : middle.y - reach.y , y2 : middle.y + reach.y } ;

        add( dress( { ...create( tool , middle ) , ...box } ) ) ;
    } ;

    // --------- The file

    useImperativeHandle( ref , () => (
    {
        clear ,
        redo ,
        save : async () =>
        {
            const typed = withText( list ) ;

            // What the pointer holds is there too : hidden on the screen, it has to be in the file.
            const held = draft && settleAnnotation( draft ) ;

            const annotations = !held ? typed
                : typed.some( ( { id } ) => id === held.id ) ? typed.map( one => ( one.id === held.id ? held : one ) ) : [ ...typed , held ] ;

            endEdit() ;

            const options = resizeOptions( resize ) ;
            const fits    = !options.type && !( options.maxSize > 0 && Math.max( image.width , image.height ) > options.maxSize ) ;

            // Encoding it again would only lose some of it.
            const result = annotations.length === 0 && fits
                ? { file : source.file , height : image.height , width : image.width }
                : await annotateImage( source.file , annotations , { ...options , fontFamily : family } ) ;

            return { ...result , annotations } ;
        } ,
        undo ,
    } ) ) ;

    // --------- The keys

    const onKeyDown = event =>
    {
        const { altKey , ctrlKey , key , metaKey , shiftKey , target } = event ;

        if ( event.defaultPrevented || isEditableTarget( target ) )
        {
            return ;
        }

        const run = action =>
        {
            event.preventDefault() ;
            action() ;
        } ;

        const letter = key.toLowerCase() ;

        if ( ( metaKey || ctrlKey ) && !altKey )
        {
            if ( letter === 'z' )
            {
                run( shiftKey ? redo : undo ) ;
            }
            else if ( letter === 'y' && ctrlKey && !shiftKey )
            {
                run( redo ) ;
            }
            return ;
        }

        if ( altKey || metaKey || ctrlKey )
        {
            return ;
        }

        // Escape goes back one step at a time ; with nothing left, it is for the dialog.
        if ( key === 'Escape' )
        {
            if ( current )
            {
                run( () =>
                {
                    keepFocus() ;
                    setSelected( null ) ;
                } ) ;
            }
            return ;
        }

        // Before the digits : on some keyboards, they share their key with one.
        if ( key === '+' || key === '=' )
        {
            run( view.zoomIn ) ;
            return ;
        }

        if ( key === '-' )
        {
            run( view.zoomOut ) ;
            return ;
        }

        // A French keyboard gives its digits with Shift only : the key itself is read.
        if ( key === '0' || event.code === 'Digit0' )
        {
            run( view.fit ) ;
            return ;
        }

        if ( key === '1' || event.code === 'Digit1' )
        {
            run( view.real ) ;
            return ;
        }

        if ( ( key === 'Delete' || key === 'Backspace' ) && current )
        {
            run( remove ) ;
            return ;
        }

        const next = tools.find( name => TOOLS[ name ].key === letter ) ;

        if ( next )
        {
            run( () => chooseTool( next ) ) ;
            return ;
        }

        const nextShape = tools.includes( SHAPE ) && shapes.find( name => SHAPES[ name ].key === letter ) ;

        if ( nextShape )
        {
            run( () =>
            {
                setShape( nextShape ) ;
                chooseTool( SHAPE ) ;
            } ) ;
            return ;
        }

        // The rest is for the image : the buttons keep their own keys.
        if ( !target.closest( '[data-board]' ) )
        {
            return ;
        }

        if ( key === ' ' )
        {
            run( () => setPanning( true ) ) ;
            return ;
        }

        if ( key === 'Enter' )
        {
            if ( target.closest( '[data-annotation]' ) )
            {
                run( () => current?.type === TEXT && edit( current , false ) ) ;
            }
            else if ( target === stageRef.current && tool !== SELECT )
            {
                run( place ) ;
            }
            return ;
        }

        const arrow = ARROWS[ key ] ;

        if ( !arrow )
        {
            return ;
        }

        run( () =>
        {
            if ( !current )
            {
                view.pan( { dx : -arrow.dx * PAN_STEP , dy : -arrow.dy * PAN_STEP } ) ;
                return ;
            }

            const step = ( shiftKey ? LONG_STEP : STEP ) / view.scale ;
            const by   = { dx : arrow.dx * step , dy : arrow.dy * step } ;

            const point = grip && gripsOf( current , measure ).find( ( { name } ) => name === grip ) ;

            const moved = grip === 'turn' ? turnStamp( current , ( arrow.dx + arrow.dy ) * ( shiftKey ? LONG_TURN : TURN ) )
                : point ? pullAnnotation( current , grip , { x : point.x + by.dx , y : point.y + by.dy } , image , { measure } )
                : moveAnnotation( current , by , image , measure ) ;

            replace( dress( moved ) , `keys-${ current.id }-${ grip ?? '' }` ) ;
        } ) ;
    } ;

    const onKeyUp = ( { key } ) =>
    {
        if ( key === ' ' )
        {
            setPanning( false ) ;
        }
    } ;

    const kind = current?.type ?? ( tool === SHAPE ? shape : tool ) ;

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: the keys of the buttons and of the image, read in one place.
        <div className="flex min-h-0 flex-1 flex-col" onKeyDown={ onKeyDown } onKeyUp={ onKeyUp }>

            <AnnotatorOptions
                color   = { current?.color ?? ( kind === MARKER ? marker : color ) }
                colors  = { colors }
                filled  = { Boolean( current ? current.filled : filled ) }
                image   = { image }
                kind    = { kind }
                labels  = { labels }
                look    = { current?.look ?? look }
                onColor = { value => choose( 'color' , value , kind === MARKER ? setMarker : setColor ) }
                onFill  = { value => choose( 'filled' , value , setFilled ) }
                onLook  = { value => choose( 'look' , value , setLook ) }
                onSize  = { value => choose( 'size' , value , setSize ) }
                onShape = { value => choose( 'type' , value , setShape ) }
                onStamp = { chooseStamp }
                shapes  = { shapes }
                size    = { current?.size ?? size }
                stamp   = { current?.stamp ?? stamp }
                stamps  = { stamps }
                view    = { view }
            />

            <div className="flex min-h-0 flex-1 flex-col-reverse @xl:flex-row">
                <AnnotatorTools
                    canClear  = { list.length > 0 }
                    canRedo   = { history.canRedo }
                    canRemove = { current !== null }
                    canUndo   = { history.canUndo }
                    labels    = { labels }
                    onClear   = { clear }
                    onRedo    = { redo }
                    onRemove  = { remove }
                    onTool    = { chooseTool }
                    onUndo    = { undo }
                    shape     = { shape }
                    shapes    = { shapes }
                    tool      = { tool }
                    tools     = { tools }
                />
                <AnnotatorSurface
                    alt        = { alt }
                    draft      = { draft }
                    editing    = { editing }
                    fontFamily = { family }
                    grip       = { grip }
                    image      = { image }
                    imageRef   = { imageRef }
                    labels     = { labels }
                    list       = { list }
                    measure    = { measure }
                    onCreate   = { create }
                    onDraft    = { annotation =>
                    {
                        const dressed = dress( annotation ) ;
                        setDraft( dressed ) ;
                        return dressed ;
                    } }
                    onDrop     = { drop }
                    onEdit     = { edit }
                    onEditEnd  = { byKey =>
                    {
                        endEdit() ;

                        if ( byKey )
                        {
                            keepFocus() ;
                        }
                    } }
                    onEditText = { text => setEditing( before => before && { ...before , annotation : { ...before.annotation , text } } ) }
                    onGrip     = { setGrip }
                    onSelect   = { ( id , area ) =>
                    {
                        setSelected( id ) ;

                        if ( area )
                        {
                            view.reveal( area ) ;
                        }
                    } }
                    panning    = { panning }
                    selected   = { selected }
                    stageRef   = { stageRef }
                    tool       = { tool }
                    url        = { source.url }
                    view       = { view }
                />
            </div>

            <span aria-live="polite" className="sr-only"><span key={ said.turn }>{ said.text }</span></span>
        </div>
    ) ;
} ;

AnnotatorBoard.displayName = 'AnnotatorBoard' ;

export default AnnotatorBoard ;
