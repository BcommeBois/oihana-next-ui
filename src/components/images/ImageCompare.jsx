'use client' ;

/**
 * ImageCompare — two images one over the other, and a handle that uncovers one or the other :
 * a room before and after the works, a photo and its retouched version, two colours of a product.
 *
 * ### The gesture
 *
 * The handle is dragged from anywhere on the images ; a press brings it there. A finger that
 * moves across the handle's way still scrolls the page, and two fingers zoom it. A double press
 * on the handle puts it back where it started.
 *
 * Your own pointer handlers are called first : `event.preventDefault()` in one of them keeps the
 * component from its part.
 *
 * On the keyboard, the arrows move it by 2 %, by 10 % with `Shift`, and `Home` and `End` go to
 * the edges.
 *
 * ### The images
 *
 * Neither is resized while the handle moves : each one is cut at the handle, so an image with a
 * transparent background never shows the other through it. Both fill the same frame,
 * `aspectRatio` ; with `objectFit="contain"` nothing is cropped.
 *
 * ⚠️ Two photos taken from different places do not line up : nothing here moves one onto the other.
 *
 * @module components/images/ImageCompare
 *
 * @example
 * ```jsx
 * <ImageCompare
 *     after  = { { alt : 'The room, painted'          , src : '/after.jpg'  } }
 *     before = { { alt : 'The room before the works'  , src : '/before.jpg' } }
 * />
 *
 * // Led by the page, with other words on the images.
 * <ImageCompare
 *     showLabels
 *     after    = { { alt : 'The armchair in green' , label : 'Green' , src : '/green.jpg' } }
 *     before   = { { alt : 'The armchair in beige' , label : 'Beige' , src : '/beige.jpg' } }
 *     onChange = { setPlace }
 *     value    = { place }
 * />
 * ```
 */

import { useRef , useState } from 'react' ;

import
{
    MdChevronLeft  as LeftIcon ,
    MdChevronRight as RightIcon ,
    MdExpandLess   as UpIcon ,
    MdExpandMore   as DownIcon ,
}
from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useMergeRefs from '../../hooks/useMergeRefs' ;
import useValue     from '../../hooks/useValue' ;

import cn from '../../themes/helpers/cn' ;

import Picture from './Picture' ;

export const HORIZONTAL = 'horizontal' ;
export const VERTICAL   = 'vertical' ;

/** How far a key moves the handle, in percent, alone and with `Shift`. */
const STEP     = 2 ;
const BIG_STEP = 10 ;

/** The pixels a pointer travels before it drags : under them, it is a press. */
const THRESHOLD = 4 ;

/** Where the handle starts when nothing says it. */
const MIDDLE = 50 ;

const PLACE = '--image-compare' ;

const AXES =
{
    [ HORIZONTAL ] :
    {
        after     : { clipPath : `inset(0 0 0 var(${ PLACE }))` } ,
        before    : { clipPath : `inset(0 calc(100% - var(${ PLACE })) 0 0)` } ,
        End       : RightIcon ,
        handle    : 'inset-y-0 w-11 -translate-x-1/2' ,
        icons     : 'flex-row' ,
        label     : 'top-2 right-2' ,
        less      : [ 'ArrowLeft' , 'ArrowDown' ] ,
        line      : 'inset-y-0 w-0.5' ,
        more      : [ 'ArrowRight' , 'ArrowUp' ] ,
        root      : 'cursor-ew-resize touch-pan-y touch-pinch-zoom' ,
        side      : 'left' ,
        Start     : LeftIcon ,
    } ,
    // The arrows go the way the handle moves, on the screen.
    [ VERTICAL ] :
    {
        after     : { clipPath : `inset(var(${ PLACE }) 0 0 0)` } ,
        before    : { clipPath : `inset(0 0 calc(100% - var(${ PLACE })) 0)` } ,
        End       : DownIcon ,
        handle    : 'inset-x-0 h-11 -translate-y-1/2' ,
        icons     : 'flex-col' ,
        label     : 'bottom-2 left-2' ,
        less      : [ 'ArrowUp' , 'ArrowLeft' ] ,
        line      : 'inset-x-0 h-0.5' ,
        more      : [ 'ArrowDown' , 'ArrowRight' ] ,
        root      : 'cursor-ns-resize touch-pan-x touch-pinch-zoom' ,
        side      : 'top' ,
        Start     : UpIcon ,
    } ,
} ;

/** A place between the two edges, to a tenth of a percent. */
const clamp = value => Math.round( Math.min( 100 , Math.max( 0 , value ) ) * 10 ) / 10 ;

const isPlace = value => value !== null && value !== '' && Number.isFinite( Number( value ) ) ;

/** Whether the handler of the page, called first, leaves the event to ours. */
const isLeft = ( event , theirs ) =>
{
    theirs?.( event ) ;
    return !event.defaultPrevented ;
} ;

/**
 * @typedef {Object} ComparedImage
 * @property {string} src - The address of the image.
 * @property {string} [alt] - What the image shows. Without it, its `label`.
 * @property {string} [label] - Its short name, « Before » or « After » by default.
 */

/**
 * @param {Object} props
 * @param {ComparedImage} props.after - The image on the right, or under the handle. Its other keys go to `Picture`.
 * @param {ComparedImage} props.before - The image on the left, or over the handle. Its other keys go to `Picture`.
 * @param {string} [props.aspectRatio='4/3'] - The frame of both images : the page does not jump.
 * @param {string} [props.className] - Extra classes for the frame.
 * @param {number} [props.defaultValue=50] - Where the handle starts and comes back to, in percent of the `before` image. With `value`, the first one.
 * @param {string} [props.label] - The name of the handle, for a screen reader.
 * @param {'contain'|'cover'|'fill'|'none'} [props.objectFit='cover'] - How the images fill the frame.
 * @param {(value: number) => void} [props.onChange] - Called once the handle is released, or moved by a key.
 * @param {'horizontal'|'vertical'} [props.orientation='horizontal'] - `vertical` : the handle goes up and down.
 * @param {string} [props.path='components.imageCompare'] - Dot notation path to the locale.
 * @param {React.Ref<HTMLDivElement>} [props.ref] - Ref of the frame.
 * @param {boolean} [props.showLabels=false] - Writes the name of each image in its corner.
 * @param {string} [props.sizes='100vw'] - The width of the images on the page, as `next/image` takes it.
 * @param {React.CSSProperties} [props.style] - Extra styles for the frame.
 * @param {number} [props.value] - Where the handle is, when the page leads it.
 */
const ImageCompare =
({
    after ,
    aspectRatio = '4/3' ,
    before ,
    className ,
    defaultValue ,
    label ,
    objectFit = 'cover' ,
    onChange ,
    onDoubleClick ,
    onDragStart ,
    onLostPointerCapture ,
    onPointerCancel ,
    onPointerDown ,
    onPointerMove ,
    onPointerUp ,
    orientation = HORIZONTAL ,
    path = 'components.imageCompare' ,
    ref ,
    showLabels = false ,
    sizes = '100vw' ,
    style ,
    value : valueFromProps ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    // Where it comes back to.
    const [ start ] = useState( () => [ defaultValue , valueFromProps , MIDDLE ].find( isPlace ) ) ;

    const [ current , setCurrent ] = useValue( start , valueFromProps , onChange ) ;

    const value = clamp( isPlace( current ) ? current : start ) ;

    const rootRef   = useRef( null ) ;
    const handleRef = useRef( null ) ;
    const mergedRef = useMergeRefs( rootRef , ref ) ;

    /** The pointer that is down : where it was pressed, and how far from the handle. */
    const gesture = useRef( null ) ;

    /** Whether each of the last two presses was on the handle, and left it there. */
    const presses = useRef( [] ) ;

    const vertical = orientation === VERTICAL ;

    const axis = AXES[ vertical ? VERTICAL : HORIZONTAL ] ;

    const names = { after : after?.label ?? labels.after ?? 'After' , before : before?.label ?? labels.before ?? 'Before' } ;

    const paint = place => rootRef.current?.style.setProperty( PLACE , `${ place }%` ) ;

    const move = place =>
    {
        const next = clamp( place ) ;

        // Back first : a page that refuses the new place renders nothing.
        paint( value ) ;

        if ( next !== value )
        {
            setCurrent( next ) ;
        }
    } ;

    /** The place under the pointer, in percent of the frame. */
    const placeOf = event =>
    {
        const { height , left , top , width } = rootRef.current.getBoundingClientRect() ;

        const [ from , room ] = vertical ? [ event.clientY - top , height ] : [ event.clientX - left , width ] ;

        return room > 0 ? from / room * 100 : value ;
    } ;

    /** The pointer is not ours any more : the page scrolls, or zooms, or a menu is open. */
    const giveUp = () =>
    {
        if ( gesture.current )
        {
            gesture.current = null ;
            paint( value ) ;
        }
    } ;

    const press = event =>
    {
        const other = gesture.current && gesture.current.id !== event.pointerId ;

        giveUp() ;

        // A second finger : the page is zoomed.
        if ( other )
        {
            return ;
        }

        // With `Ctrl`, a Mac opens the menu of the image, and never says that the button is up.
        if ( event.button !== 0 || event.ctrlKey )
        {
            return ;
        }

        const onHandle = handleRef.current?.contains( event.target ) ?? false ;

        gesture.current =
        {
            id       : event.pointerId ,
            moved    : false ,
            offset   : onHandle ? value - placeOf( event ) : 0 ,
            onHandle ,
            x        : event.clientX ,
            y        : event.clientY ,
        } ;

        // The pointer stays the frame's, even past its edges.
        event.currentTarget.setPointerCapture?.( event.pointerId ) ;
    } ;

    const drag = event =>
    {
        const held = gesture.current ;

        if ( held?.id !== event.pointerId )
        {
            return ;
        }

        // Released where nobody heard it.
        if ( event.buttons === 0 )
        {
            giveUp() ;
            return ;
        }

        if ( !held.moved )
        {
            const x = Math.abs( event.clientX - held.x ) ;
            const y = Math.abs( event.clientY - held.y ) ;

            const [ along , across ] = vertical ? [ y , x ] : [ x , y ] ;

            // A finger that goes the other way is about to scroll the page.
            held.moved = along >= THRESHOLD && ( along >= across || event.pointerType === 'mouse' ) ;
        }

        // The page is not rendered while the handle moves : only the variable is written.
        if ( held.moved )
        {
            paint( clamp( placeOf( event ) + held.offset ) ) ;
        }
    } ;

    const release = event =>
    {
        const held = gesture.current ;

        if ( held?.id !== event.pointerId )
        {
            return ;
        }

        gesture.current = null ;
        presses.current = [ presses.current.at( -1 ) , held.onHandle && !held.moved ] ;

        if ( held.moved || !held.onHandle )
        {
            move( placeOf( event ) + held.offset ) ;
        }

        // For the arrows to go on from there.
        handleRef.current?.focus( { preventScroll : true } ) ;
    } ;

    // Heard on the frame, which holds the pointer. A double press beside the handle first brings it there.
    const comeBack = () =>
    {
        if ( presses.current.every( Boolean ) )
        {
            move( start ) ;
        }
    } ;

    const lose = event =>
    {
        // A finger is first held by the element under it : that one lets go as the frame takes it.
        if ( event.target === event.currentTarget && gesture.current?.id === event.pointerId )
        {
            giveUp() ;
        }
    } ;

    const cancel = event =>
    {
        if ( gesture.current?.id === event.pointerId )
        {
            giveUp() ;
        }
    } ;

    const onKeyDown = event =>
    {
        const { altKey , ctrlKey , key , metaKey , shiftKey } = event ;

        const step = shiftKey ? BIG_STEP : STEP ;

        const place = key === 'Home'            ? 0
                    : key === 'End'             ? 100
                    : axis.less.includes( key ) ? value - step
                    : axis.more.includes( key ) ? value + step
                    : null ;

        if ( place === null || altKey || ctrlKey || metaKey )
        {
            return ;
        }

        event.preventDefault() ;
        move( place ) ;
    } ;

    const draw = ( { alt , label : _label , ...picture } , name , clip , corner , hidden ) => (
        <div className="absolute inset-0" style={ clip }>
            <Picture
                // A browser never loads a lazy image that is wholly covered : it would come once uncovered.
                loading = { hidden ? 'eager' : undefined }
                sizes   = { sizes }
                { ...picture }
                fill
                alt       = { alt ?? name }
                objectFit = { objectFit }
            />
            { showLabels && (
                // Cut with its image : it leaves as the handle comes over it.
                <span aria-hidden={ alt === undefined } className={ cn( 'badge badge-neutral badge-sm absolute max-w-[45%] truncate' , corner ) }>{ name }</span>
            ) }
        </div>
    ) ;

    const { End , Start } = axis ;

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: the pointer only ; the keyboard has the handle.
        <div
            { ...rest }
            className            = { cn( 'relative w-full overflow-hidden rounded-box select-none' , axis.root , className ) }
            onDoubleClick        = { event => { if ( isLeft( event , onDoubleClick ) ) { comeBack() ; } } }
            onDragStart          = { event => { onDragStart?.( event ) ; event.preventDefault() ; } }
            onLostPointerCapture = { event => { if ( isLeft( event , onLostPointerCapture ) ) { lose( event ) ; } } }
            onPointerCancel      = { event => { if ( isLeft( event , onPointerCancel ) ) { cancel( event ) ; } } }
            onPointerDown        = { event => { if ( isLeft( event , onPointerDown ) ) { press( event ) ; } } }
            onPointerMove        = { event => { if ( isLeft( event , onPointerMove ) ) { drag( event ) ; } } }
            onPointerUp          = { event => { if ( isLeft( event , onPointerUp ) ) { release( event ) ; } } }
            ref                  = { mergedRef }
            style                = { { aspectRatio , ...style , [ PLACE ] : `${ value }%` } }
        >
            { before && draw( before , names.before , axis.before , 'top-2 left-2' , value === 0 ) }
            { after  && draw( after  , names.after  , axis.after  , axis.label , value === 100 ) }

            <div
                aria-label       = { label ?? labels.handle ?? 'Compare the two images' }
                aria-orientation = { vertical ? VERTICAL : HORIZONTAL }
                aria-valuemax    = { 100 }
                aria-valuemin    = { 0 }
                aria-valuenow    = { Math.round( value ) }
                aria-valuetext   = { format( labels.value ?? '{0}: {1}%' , names.before , Math.round( value ) ) }
                className        = { cn( 'group absolute flex items-center justify-center outline-none' , axis.handle ) }
                onKeyDown        = { onKeyDown }
                ref              = { handleRef }
                role             = "slider"
                style            = { { [ axis.side ] : `var(${ PLACE })` } }
                tabIndex         = { 0 }
            >
                <span aria-hidden className={ cn( 'absolute bg-base-100 shadow-[0_0_3px_rgb(0_0_0/0.6)]' , axis.line ) } />
                <span
                    aria-hidden
                    // The arrows point to the edges, in a page read from the right too.
                    dir       = "ltr"
                    className = { cn
                    (
                        'relative flex size-9 items-center justify-center rounded-full border border-base-content/20 contrasted:border-base-content/60 bg-base-100 text-base-content shadow-md' ,
                        'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-primary contrasted:group-focus-visible:outline-3' ,
                        axis.icons ,
                    ) }
                >
                    <Start className={ vertical ? '-mb-1.5' : '-mr-1.5' } size="1.125rem" />
                    <End   className={ vertical ? '-mt-1.5' : '-ml-1.5' } size="1.125rem" />
                </span>
            </div>
        </div>
    ) ;
} ;

ImageCompare.displayName = 'ImageCompare' ;

export default ImageCompare ;
