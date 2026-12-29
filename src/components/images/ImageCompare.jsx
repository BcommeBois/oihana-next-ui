'use client' ;

/**
 * ImageCompare — two images one over the other, and a handle that uncovers one or the other :
 * a room before and after the works, a photo and its retouched version, two colours of a product.
 *
 * ### The gesture
 *
 * The handle is dragged from anywhere on the images ; a press brings it there. A finger that
 * moves across the handle's way still scrolls the page. A double press on the handle puts it
 * back where it started.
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

import { useRef } from 'react' ;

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
        root      : 'cursor-ew-resize touch-pan-y' ,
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
        root      : 'cursor-ns-resize touch-pan-x' ,
        side      : 'top' ,
        Start     : UpIcon ,
    } ,
} ;

/** A place between the two edges, to a tenth of a percent. */
const clamp = value => Math.round( Math.min( 100 , Math.max( 0 , value ) ) * 10 ) / 10 ;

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
 * @param {number} [props.defaultValue=50] - Where the handle starts and comes back to, in percent of the `before` image.
 * @param {string} [props.label] - The name of the handle, for a screen reader.
 * @param {'contain'|'cover'|'fill'|'none'} [props.objectFit='cover'] - How the images fill the frame.
 * @param {(value: number) => void} [props.onChange] - Called once the handle is released, or moved by a key.
 * @param {'horizontal'|'vertical'} [props.orientation='horizontal'] - `vertical` : the handle goes up and down.
 * @param {string} [props.path='components.imageCompare'] - Dot notation path to the locale.
 * @param {React.Ref<HTMLDivElement>} [props.ref] - Ref of the frame.
 * @param {boolean} [props.showLabels=false] - Writes the name of each image in its corner.
 * @param {string} [props.sizes='100vw'] - The width of the images on the page, as `next/image` takes it.
 * @param {number} [props.value] - Where the handle is, when the page leads it.
 */
const ImageCompare =
({
    after ,
    aspectRatio = '4/3' ,
    before ,
    className ,
    defaultValue = 50 ,
    label ,
    objectFit = 'cover' ,
    onChange ,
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

    const [ current , setCurrent ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const value = clamp( current ) ;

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

    const onPointerDown = event =>
    {
        if ( gesture.current || event.button !== 0 )
        {
            return ;
        }

        const held = handleRef.current?.contains( event.target ) ?? false ;

        gesture.current =
        {
            held ,
            id     : event.pointerId ,
            moved  : false ,
            offset : held ? value - placeOf( event ) : 0 ,
            x      : event.clientX ,
            y      : event.clientY ,
        } ;

        // The pointer stays the frame's, even past its edges.
        event.currentTarget.setPointerCapture?.( event.pointerId ) ;
    } ;

    const onPointerMove = event =>
    {
        const press = gesture.current ;

        if ( press?.id !== event.pointerId )
        {
            return ;
        }

        press.moved ||= Math.hypot( event.clientX - press.x , event.clientY - press.y ) >= THRESHOLD ;

        // The page is not rendered while the handle moves : only the variable is written.
        if ( press.moved )
        {
            paint( clamp( placeOf( event ) + press.offset ) ) ;
        }
    } ;

    const onPointerUp = event =>
    {
        const press = gesture.current ;

        if ( press?.id !== event.pointerId )
        {
            return ;
        }

        gesture.current = null ;
        presses.current = [ presses.current.at( -1 ) , press.held && !press.moved ] ;

        if ( press.moved || !press.held )
        {
            move( placeOf( event ) + press.offset ) ;
        }

        // For the arrows to go on from there.
        handleRef.current?.focus( { preventScroll : true } ) ;
    } ;

    // Heard on the frame, which holds the pointer. A double press beside the handle first brings it there.
    const onDoubleClick = () =>
    {
        if ( presses.current.every( Boolean ) )
        {
            move( defaultValue ) ;
        }
    } ;

    // The browser took the pointer to scroll the page.
    const onPointerCancel = event =>
    {
        if ( gesture.current?.id === event.pointerId )
        {
            gesture.current = null ;
            paint( value ) ;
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

    const draw = ( { alt , label : _label , ...picture } , name , clip , corner ) => (
        <div className="absolute inset-0" style={ clip }>
            <Picture
                sizes = { sizes }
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
            className       = { cn( 'relative w-full overflow-hidden rounded-box select-none' , axis.root , className ) }
            onDoubleClick   = { onDoubleClick }
            onDragStart     = { event => event.preventDefault() }
            onPointerCancel = { onPointerCancel }
            onPointerDown   = { onPointerDown }
            onPointerMove   = { onPointerMove }
            onPointerUp     = { onPointerUp }
            ref             = { mergedRef }
            style           = { { aspectRatio , ...style , [ PLACE ] : `${ value }%` } }
        >
            { before && draw( before , names.before , axis.before , 'top-2 left-2' ) }
            { after  && draw( after  , names.after  , axis.after  , axis.label ) }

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
                    className = { cn
                    (
                        'relative flex size-9 items-center justify-center rounded-full border border-base-content/20 bg-base-100 text-base-content shadow-md' ,
                        'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-primary' ,
                        axis.icons ,
                    ) }
                >
                    <Start className={ vertical ? '-mb-1.5' : '-mr-1.5' } size={ 18 } />
                    <End   className={ vertical ? '-mt-1.5' : '-ml-1.5' } size={ 18 } />
                </span>
            </div>
        </div>
    ) ;
} ;

ImageCompare.displayName = 'ImageCompare' ;

export default ImageCompare ;
