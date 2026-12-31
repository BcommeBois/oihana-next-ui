import { Fragment , useId , useRef , useState } from 'react' ;

import { ANNOTATION_TYPES , inDrawingOrder } from '../../../helpers/images/annotations/annotationShapes' ;

import { BOARD_MARGIN } from '../../../helpers/images/annotations/boardView' ;

import { boundsOf , drawingGripOf , extendStroke , gripsOf , isStroke , moveAnnotation , pullAnnotation } from '../../../helpers/images/annotations/editAnnotation' ;

import cn from '../../../themes/helpers/cn' ;

import AnnotationDrawing from './AnnotationDrawing' ;
import AnnotationReach   from './AnnotationReach' ;
import TextEditor        from './TextEditor' ;

import { SELECT , describeAnnotation } from './tools' ;

const { MARKER , PEN , STAMP , TEXT } = ANNOTATION_TYPES ;

/** Under that, in pixels of the page, a press draws nothing and moves nothing. */
const SMALLEST   = 8 ;
const TOLERANCE  = 4 ;

/** Between two points of a line drawn by hand, in pixels of the page. @type {number} */
const STROKE_GAP = 3 ;

/** What a finger may miss a line by, in pixels of the page. @type {number} */
const REACH = 24 ;

/** Seen on any image, with the white around it : not a colour of the theme. @type {string} */
const MARK = '#0a84ff' ;

const GRIP       = 6 ;
const GRIP_REACH = 18 ;

/** From a text to the frame around it. @type {number} */
const FRAME = 5 ;

const GRIP_NAMES =
{
    bottomLeft  : 'Bottom left corner' ,
    bottomRight : 'Bottom right corner' ,
    end         : 'End' ,
    size        : 'Size' ,
    start       : 'Start' ,
    topLeft     : 'Top left corner' ,
    topRight    : 'Top right corner' ,
    turn        : 'Point' ,
} ;

const distance = ( a , b ) => Math.hypot( a.x - b.x , a.y - b.y ) ;

const pointOf = ( { clientX : x , clientY : y } ) => ( { x , y } ) ;

/**
 * The image with its annotations, and what the pointer does : draw, take, pull, or move
 * inside the image. One finger draws, two zoom.
 *
 * @module components/media/annotator/AnnotatorSurface
 *
 * @param {Object} props
 * @param {string} props.alt
 * @param {?Object} props.draft - The annotation the pointer holds, in place of the one of the list.
 * @param {?Object} props.editing - The text being typed.
 * @param {string} [props.fontFamily]
 * @param {?string} props.grip - The point that has the focus of the keyboard.
 * @param {{ height : number , width : number }} props.image
 * @param {React.RefObject} props.imageRef
 * @param {Object} props.labels
 * @param {Object[]} props.list
 * @param {Function} props.measure
 * @param {Function} props.onCreate - `( type , point ) => annotation`.
 * @param {Function} props.onDraft - `( annotation ) => annotation` ; `null` gives up.
 * @param {Function} props.onDrop - `( annotation , isNew )`, once let go.
 * @param {Function} props.onEdit - `( annotation , isNew )`, a text to type in.
 * @param {Function} props.onEditEnd
 * @param {Function} props.onEditText
 * @param {Function} props.onGrip
 * @param {Function} props.onSelect
 * @param {boolean} props.panning - The space bar is held.
 * @param {?number} props.selected
 * @param {React.RefObject} props.stageRef
 * @param {string} props.tool
 * @param {string} props.url
 * @param {Object} props.view
 */
const AnnotatorSurface =
({
    alt ,
    draft ,
    editing ,
    fontFamily ,
    grip ,
    image ,
    imageRef ,
    labels ,
    list ,
    measure ,
    onCreate ,
    onDraft ,
    onDrop ,
    onEdit ,
    onEditEnd ,
    onEditText ,
    onGrip ,
    onSelect ,
    panning ,
    selected ,
    stageRef ,
    tool ,
    url ,
    view ,
}) =>
{
    const helpId = useId() ;

    // What the pointer is doing, and the fingers down.
    const gesture = useRef( null ) ;
    const fingers = useRef( new Map() ) ;

    // The text a press fell on while it was selected already.
    const again = useRef( null ) ;

    // The press moved inside the image : its click is not for the tool.
    const moving = useRef( false ) ;

    const [ dragging , setDragging ] = useState( false ) ;

    const { scale , x , y } = view ;

    const inImage = event =>
    {
        const { left , top } = stageRef.current.getBoundingClientRect() ;
        return { x : ( event.clientX - left - x ) / scale , y : ( event.clientY - top - y ) / scale } ;
    } ;

    /** A press beside the image, not far, is on its edge ; further, it is `null`. */
    const placeOf = event =>
    {
        const point = inImage( event ) ;

        const near =
        {
            x : Math.min( image.width  , Math.max( 0 , point.x ) ) ,
            y : Math.min( image.height , Math.max( 0 , point.y ) ) ,
        } ;

        return distance( point , near ) * scale <= BOARD_MARGIN ? near : null ;
    } ;

    const begin = ( event , next ) =>
    {
        stageRef.current.setPointerCapture( event.pointerId ) ;
        gesture.current = { ...next , at : pointOf( event ) , id : event.pointerId , press : pointOf( event ) , start : inImage( event ) , stylus : event.pointerType === 'pen' } ;
        setDragging( next.kind === 'pan' ) ;
    } ;

    /** A line drawn by hand may end where it began. */
    const isSmall = ( annotation , far ) =>
    {
        const { height , width } = annotation.type === MARKER ? boundsOf( annotation ) : { height : far / scale , width : 0 } ;
        return Math.max( height , width ) * scale < SMALLEST ;
    } ;

    const stop = () =>
    {
        gesture.current = null ;
        setDragging( false ) ;
        onDraft( null ) ;
    } ;

    const pairOf = () =>
    {
        const [ a , b ] = [ ...fingers.current.values() ] ;
        const { left , top } = stageRef.current.getBoundingClientRect() ;

        return { middle : { x : ( a.x + b.x ) / 2 - left , y : ( a.y + b.y ) / 2 - top } , spread : Math.max( 1 , distance( a , b ) ) } ;
    } ;

    const onPointerDown = event =>
    {
        if ( event.target.closest( 'textarea' ) )
        {
            return ;
        }

        again.current  = null ;
        moving.current = false ;

        // The palm of the hand that holds the stylus is not a finger, whichever came first.
        if ( event.pointerType === 'touch' && gesture.current?.stylus )
        {
            return ;
        }

        if ( event.pointerType === 'pen' && fingers.current.size > 0 )
        {
            fingers.current.clear() ;
            stop() ;
        }

        if ( event.pointerType === 'touch' )
        {
            fingers.current.set( event.pointerId , pointOf( event ) ) ;

            if ( fingers.current.size === 2 )
            {
                // What the first finger had begun is given up.
                stop() ;
                stageRef.current.setPointerCapture( event.pointerId ) ;
                gesture.current = { kind : 'pinch' , ...pairOf() } ;
                return ;
            }
        }

        if ( gesture.current || fingers.current.size > 1 )
        {
            return ;
        }

        if ( editing )
        {
            onEditEnd( false ) ;
            return ;
        }

        if ( event.button === 1 || ( event.button === 0 && panning ) )
        {
            event.preventDefault() ;
            moving.current = true ;
            begin( event , { kind : 'pan' } ) ;
            return ;
        }

        if ( event.button !== 0 )
        {
            return ;
        }

        const held = event.target.closest( '[data-grip]' )?.dataset.grip ;

        if ( held )
        {
            const from = list.find( ( { id } ) => id === selected ) ;

            begin( event , { from , grip : held , hold : gripsOf( from , measure ).find( ( { name } ) => name === held ) , kind : 'pull' } ) ;
            return ;
        }

        if ( tool === SELECT )
        {
            const id   = Number( event.target.closest( '[data-annotation]' )?.dataset.annotation ) ;
            const from = list.find( annotation => annotation.id === id ) ;

            if ( from )
            {
                again.current = from.type === TEXT && selected === id ? from : null ;
                begin( event , { from , kind : 'move' } ) ;
            }
            else
            {
                begin( event , { kind : 'pan' } ) ;
            }

            onSelect( from?.id ?? null ) ;
            return ;
        }

        const start = placeOf( event ) ;

        // A text is placed by the click : before it, a phone would not open its keyboard.
        if ( tool !== TEXT && start )
        {
            const from = onCreate( tool , start ) ;

            onSelect( null ) ;
            begin( event , { from , grip : drawingGripOf( from ) , isNew : true , kind : isStroke( from ) ? 'stroke' : 'pull' } ) ;

            // A press is enough : a stamp, or a dot.
            if ( tool === STAMP || tool === PEN )
            {
                gesture.current.placed = true ;
                gesture.current.draft  = onDraft( from ) ;
            }
        }
    } ;

    const onPointerMove = event =>
    {
        const now = gesture.current ;

        if ( fingers.current.has( event.pointerId ) )
        {
            fingers.current.set( event.pointerId , pointOf( event ) ) ;
        }

        if ( now?.kind === 'pinch' )
        {
            if ( fingers.current.size === 2 )
            {
                const { middle , spread } = pairOf() ;

                view.zoomBy( spread / now.spread , now.middle ) ;
                view.pan( { dx : middle.x - now.middle.x , dy : middle.y - now.middle.y } ) ;

                gesture.current = { kind : 'pinch' , middle , spread } ;
            }
            return ;
        }

        if ( !now || now.id !== event.pointerId )
        {
            return ;
        }

        // Let go where the page could not know it : a menu of the system, another window.
        if ( event.buttons === 0 )
        {
            stop() ;
            return ;
        }

        const at = pointOf( event ) ;

        if ( now.kind === 'pan' )
        {
            view.pan( { dx : at.x - now.at.x , dy : at.y - now.at.y } ) ;
            now.at = at ;
            return ;
        }

        if ( !now.moved && distance( at , now.press ) < TOLERANCE )
        {
            return ;
        }

        now.moved     = true ;
        again.current = null ;

        if ( now.kind === 'stroke' )
        {
            const gap = STROKE_GAP / scale ;

            if ( event.shiftKey )
            {
                now.draft = onDraft( extendStroke( now.from , inImage( event ) , image , { straight : true } ) ) ;
                return ;
            }

            // A fast hand gives several points for one event.
            const passed = event.nativeEvent.getCoalescedEvents?.() ?? [] ;

            for ( const one of passed.length > 0 ? passed : [ event ] )
            {
                now.from = extendStroke( now.from , inImage( one ) , image , { gap } ) ;
            }

            now.draft = onDraft( now.from ) ;
            return ;
        }

        const point = inImage( event ) ;

        const by = { dx : point.x - now.start.x , dy : point.y - now.start.y } ;

        // A point follows the pointer from where it was, not from where it was caught.
        now.draft = onDraft( now.kind === 'move'
            ? moveAnnotation( now.from , by , image , measure )
            : pullAnnotation( now.from , now.grip , now.hold ? { x : now.hold.x + by.dx , y : now.hold.y + by.dy } : point , image , { measure , regular : event.shiftKey } ) ) ;
    } ;

    const onPointerUp = event =>
    {
        fingers.current.delete( event.pointerId ) ;

        const now = gesture.current ;

        if ( now?.kind === 'pinch' )
        {
            // The finger that stays draws nothing.
            if ( fingers.current.size === 0 )
            {
                gesture.current = null ;
            }
            return ;
        }

        if ( !now || now.id !== event.pointerId )
        {
            return ;
        }

        if ( now.draft && ( !now.isNew || now.placed || !isSmall( now.draft , distance( pointOf( event ) , now.press ) ) ) )
        {
            onDrop( now.draft , Boolean( now.isNew ) ) ;
        }

        stop() ;
    } ;

    const onPointerCancel = event =>
    {
        fingers.current.delete( event.pointerId ) ;

        if ( gesture.current?.id === event.pointerId || ( gesture.current?.kind === 'pinch' && fingers.current.size === 0 ) )
        {
            stop() ;
        }
    } ;

    const onLostPointerCapture = event =>
    {
        if ( event.target === stageRef.current && gesture.current )
        {
            onPointerCancel( event ) ;
        }
    } ;

    /** Escape gives up what the pointer holds ; its release adds nothing. */
    const onKeyDown = event =>
    {
        if ( event.key === 'Escape' && gesture.current?.draft )
        {
            event.preventDefault() ;
            stop() ;
        }
    } ;

    const onClick = event =>
    {
        if ( moving.current || event.target.closest( 'textarea' ) || editing )
        {
            return ;
        }

        if ( tool === SELECT )
        {
            if ( again.current )
            {
                onEdit( again.current , false ) ;
                again.current = null ;
            }
            return ;
        }

        const point = placeOf( event ) ;

        if ( tool === TEXT && point )
        {
            onEdit( onCreate( TEXT , point ) , true ) ;
        }
    } ;

    // The one the pointer holds takes its place in the list, or comes last.
    const shown = draft && !list.some( ( { id } ) => id === draft.id ) ? [ ...list , draft ] : list.map( annotation => ( annotation.id === draft?.id ? draft : annotation ) ) ;

    const chosen = editing || !shown.some( ( { id } ) => id === selected ) ? null : shown.find( ( { id } ) => id === selected ) ;

    const box = chosen && boundsOf( chosen , measure ) ;

    // One point at a corner : a frame says what it is the corner of.
    const framed = chosen && ( chosen.type === TEXT || ( isStroke( chosen ) && chosen.points.length !== 2 ) ) ;

    return (
        <div
            aria-describedby = { helpId }
            aria-label       = { labels.board ?? 'The image and its annotations' }
            className        = { cn(
                'relative min-h-0 min-w-0 flex-1 touch-none overflow-hidden outline-hidden select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary focus-visible:outline-solid' ,
                panning || dragging ? 'cursor-grab [&_*]:cursor-grab' : tool === SELECT ? 'cursor-default' : 'cursor-crosshair' ,
            ) }
            data-board
            onClick          = { onClick }
            onKeyDown        = { onKeyDown }
            onLostPointerCapture = { onLostPointerCapture }
            onPointerCancel  = { onPointerCancel }
            onPointerDown    = { onPointerDown }
            onPointerMove    = { onPointerMove }
            onPointerUp      = { onPointerUp }
            ref              = { stageRef }
            role             = "application"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: it takes the arrows.
            tabIndex         = { 0 }
        >
            <span className="sr-only" id={ helpId }>{ labels.help ?? 'Enter puts the chosen tool in the middle. The arrows move the selected annotation.' }</span>

            { view.ready && (
                <>
                    { /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */ }
                    <img
                        alt       = { alt }
                        className = "pointer-events-none absolute max-w-none shadow-lg"
                        draggable = { false }
                        ref       = { imageRef }
                        src       = { url }
                        style     = { { height : image.height * scale , left : x , top : y , width : image.width * scale } }
                    />

                    { /* biome-ignore lint/a11y/useSemanticElements: a drawing holds no fieldset. */ }
                    <svg aria-label={ labels.annotations ?? 'Annotations' } className="absolute inset-0 size-full" role="group">

                        { /* What is out of the image is not in the file. */ }
                        <clipPath id={ `${ helpId }-image` }>
                            <rect height={ image.height } width={ image.width } />
                        </clipPath>

                        <g className={ tool === SELECT ? undefined : 'pointer-events-none' } clipPath={ `url(#${ helpId }-image)` } transform={ `translate( ${ x } ${ y } ) scale( ${ scale } )` }>
                            { inDrawingOrder( shown ).map( annotation =>
                            {
                                const { id , type } = annotation ;

                                if ( id === editing?.annotation.id )
                                {
                                    return null ;
                                }

                                return (
                                    <Fragment key={ id }>
                                        { /* biome-ignore lint/a11y/useSemanticElements: a drawing holds no button. */ }
                                        <g
                                            aria-label      = { describeAnnotation( annotation , labels ) }
                                            aria-pressed    = { id === selected }
                                            className       = { cn( 'outline-hidden' , tool === SELECT && 'cursor-move' ) }
                                            data-annotation = { id }
                                            onFocus         = { () => !gesture.current && onSelect( id , boundsOf( annotation , measure ) ) }
                                            role            = "button"
                                            tabIndex        = { 0 }
                                        >
                                            { type === TEXT
                                                ? <rect { ...boundsOf( annotation , measure ) } fill="transparent" />
                                                : tool === SELECT && <AnnotationReach annotation={ annotation } reach={ REACH / scale } /> }

                                            <AnnotationDrawing annotation={ annotation } fontFamily={ fontFamily } />
                                        </g>

                                        { /* The points for the keyboard, after their annotation ; those that are seen are over everything. */ }
                                        { id === chosen?.id && !draft && gripsOf( annotation , measure ).map( ( { name , x : left , y : top } ) => (
                                            // biome-ignore lint/a11y/useSemanticElements: the same.
                                            <g
                                                aria-label    = { labels.grips?.[ name ] ?? GRIP_NAMES[ name ] }
                                                className     = "pointer-events-none outline-hidden"
                                                key           = { name }
                                                onBlur        = { () => onGrip( null ) }
                                                onFocus       = { () => onGrip( name ) }
                                                role          = "button"
                                                tabIndex      = { 0 }
                                            >
                                                <rect fill="transparent" height={ 1 } width={ 1 } x={ left } y={ top } />
                                            </g>
                                        ) ) }
                                    </Fragment>
                                ) ;
                            } ) }
                        </g>

                        { chosen && (
                            <g>
                                { framed && [ { stroke : '#ffffff' } , { stroke : MARK , strokeDasharray : '4 4' } ].map( line => (
                                    <rect className="pointer-events-none" fill="none" height={ box.height * scale + 2 * FRAME } key={ line.stroke } strokeWidth={ 1.5 } width={ box.width * scale + 2 * FRAME } x={ x + box.x * scale - FRAME } y={ y + box.y * scale - FRAME } { ...line } />
                                ) ) }

                                { gripsOf( chosen , measure ).map( ( { name , x : left , y : top } ) =>
                                {
                                    // On the frame, not over the last letter of a text.
                                    const aside = framed ? FRAME : 0 ;

                                    const place = { cx : x + left * scale + aside , cy : y + top * scale + aside } ;

                                    return (
                                        <g className="cursor-grab" data-grip={ name } key={ name }>
                                            <circle { ...place } fill="transparent" r={ GRIP_REACH } />
                                            { name === grip && <circle { ...place } fill="#ffffff" r={ GRIP + 6 } stroke={ MARK } strokeWidth={ 2.5 } /> }
                                            <circle { ...place } fill="#ffffff" r={ GRIP } stroke={ MARK } strokeWidth={ 3 } />
                                        </g>
                                    ) ;
                                } ) }
                            </g>
                        ) }
                    </svg>

                    { editing && (
                        <TextEditor
                            annotation = { editing.annotation }
                            box        = { boundsOf( editing.annotation , measure ) }
                            key        = { editing.annotation.id }
                            label      = { labels.textField ?? 'Text to put on the image' }
                            onChange   = { onEditText }
                            onEnd      = { onEditEnd }
                            view       = { view }
                        />
                    ) }
                </>
            ) }
        </div>
    ) ;
} ;

AnnotatorSurface.displayName = 'AnnotatorSurface' ;

export default AnnotatorSurface ;
