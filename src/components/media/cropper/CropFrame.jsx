import { useRef } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import { CROP_HANDLES } from '../../../helpers/images/crop/resizeCrop' ;

/**
 * How far one press of an arrow goes, in pixels of the screen, and with Shift.
 */
const STEP      = 1 ;
const LONG_STEP = 10 ;

/**
 * A frame pulled with the pointer does not get smaller than that, in pixels of the
 * screen : it could not be caught again.
 */
const SMALLEST = 24 ;

/**
 * Under that, in pixels of the screen, the sides have no room for a handle of their own.
 */
const SIDES_FROM = 72 ;

const ARROWS =
{
    ArrowDown  : { dx :  0 , dy :  1 } ,
    ArrowLeft  : { dx : -1 , dy :  0 } ,
    ArrowRight : { dx :  1 , dy :  0 } ,
    ArrowUp    : { dx :  0 , dy : -1 } ,
} ;

const CURSORS =
{
    bottom      : 'cursor-ns-resize' ,
    bottomLeft  : 'cursor-nesw-resize' ,
    bottomRight : 'cursor-nwse-resize' ,
    left        : 'cursor-ew-resize' ,
    right       : 'cursor-ew-resize' ,
    top         : 'cursor-ns-resize' ,
    topLeft     : 'cursor-nwse-resize' ,
    topRight    : 'cursor-nesw-resize' ,
} ;

/**
 * The words of the handles, for a bundle that has none.
 */
const NAMES =
{
    bottom      : 'Bottom side' ,
    bottomLeft  : 'Bottom left corner' ,
    bottomRight : 'Bottom right corner' ,
    left        : 'Left side' ,
    right       : 'Right side' ,
    top         : 'Top side' ,
    topLeft     : 'Top left corner' ,
    topRight    : 'Top right corner' ,
} ;

const THIRDS = 'pointer-events-none absolute border-white/50' ;

/**
 * The frame over the image : it is moved, and pulled by its corners and its sides, with
 * the pointer or with the arrows.
 *
 * @module components/media/cropper/CropFrame
 *
 * @param {Object} props
 * @param {Object} props.labels
 * @param {{ width? : number , height? : number }} [props.min]
 * @param {boolean} [props.round=false]
 * @param {number} props.scale - Pixels of the screen for one of the image.
 * @param {Object} props.state - From {@link module:components/media/cropper/useCropState}.
 */
const CropFrame = ( { labels , min , round = false , scale , state } ) =>
{
    const { bounds , crop , move , pull } = state ;

    // The pointer that drags, and the frame as it was when it started : no error adds up on the way.
    const drag = useRef( null ) ;

    const box =
    {
        height : crop.height * scale ,
        left   : crop.x * scale ,
        top    : crop.y * scale ,
        width  : crop.width * scale ,
    } ;

    const least =
    {
        height : Math.max( min?.height ?? 1 , Math.min( bounds.height , SMALLEST / scale ) ) ,
        width  : Math.max( min?.width  ?? 1 , Math.min( bounds.width  , SMALLEST / scale ) ) ,
    } ;

    const gestures = handle =>
    {
        const go = ( by , from ) => handle ? pull( handle , by , from , least ) : move( by , from ) ;

        const stop = event =>
        {
            if ( drag.current?.id === event.pointerId )
            {
                drag.current = null ;
            }
        } ;

        return {
            onKeyDown : event =>
            {
                const arrow = ARROWS[ event.key ] ;

                if ( !arrow || event.altKey || event.ctrlKey || event.metaKey )
                {
                    return ;
                }

                event.preventDefault() ;

                // At least one pixel of the image, for a small one shown large.
                const step = Math.max( 1 , Math.round( ( event.shiftKey ? LONG_STEP : STEP ) / scale ) ) ;

                go( { dx : arrow.dx * step , dy : arrow.dy * step } ) ;
            } ,
            onLostPointerCapture : stop ,
            onPointerCancel      : stop ,
            onPointerDown        : event =>
            {
                if ( event.button !== 0 || drag.current )
                {
                    return ;
                }

                event.currentTarget.setPointerCapture( event.pointerId ) ;
                drag.current = { crop , id : event.pointerId , x : event.clientX , y : event.clientY } ;
            } ,
            onPointerMove        : event =>
            {
                if ( drag.current?.id === event.pointerId )
                {
                    const { crop : from , x , y } = drag.current ;
                    go( { dx : ( event.clientX - x ) / scale , dy : ( event.clientY - y ) / scale } , from ) ;
                }
            } ,
            onPointerUp          : stop ,
        } ;
    } ;

    const roomy = { x : box.width >= SIDES_FROM , y : box.height >= SIDES_FROM } ;

    return (
        // A screen reader leaves the arrows to an application, and keeps them otherwise.
        <div aria-label={ labels.frame ?? 'Crop frame' } className="absolute inset-0" role="application">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className={ cn( 'absolute shadow-[0_0_0_9999px_rgb(0_0_0/0.55)]' , round && 'rounded-full' ) } style={ box } />
            </div>

            <button
                aria-label = { labels.move ?? 'Move the frame with the arrows' }
                className  = "group absolute cursor-move touch-none outline-1 outline-white outline-solid focus-visible:outline-2 focus-visible:outline-primary"
                style      = { box }
                type       = "button"
                { ...gestures( null ) }
            >
                <span className="absolute inset-0 opacity-0 group-active:opacity-100 group-focus-visible:opacity-100">
                    <span className={ cn( THIRDS , 'inset-x-0 top-1/3 h-1/3 border-y' ) } />
                    <span className={ cn( THIRDS , 'inset-y-0 left-1/3 w-1/3 border-x' ) } />
                </span>
            </button>

            { Object.entries( CROP_HANDLES ).map( ( [ name , handle ] ) =>
            {
                const corner = handle.x !== 0 && handle.y !== 0 ;

                if ( !corner && !( handle.x === 0 ? roomy.x : roomy.y ) )
                {
                    return null ;
                }

                return (
                    <button
                        aria-label = { labels.handles?.[ name ] ?? NAMES[ name ] }
                        className  = { cn(
                            'group absolute grid size-6 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center outline-hidden pointer-coarse:size-11' ,
                            CURSORS[ name ] ,
                        ) }
                        key        = { name }
                        style      = { { left : box.left + box.width * ( handle.x + 1 ) / 2 , top : box.top + box.height * ( handle.y + 1 ) / 2 } }
                        type       = "button"
                        { ...gestures( handle ) }
                    >
                        <span className={ cn(
                            'rounded-full border border-black/40 bg-white shadow-sm group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-primary contrasted:group-focus-visible:outline-3 group-focus-visible:outline-solid' ,
                            corner ? 'size-3.5' : handle.x === 0 ? 'h-1.5 w-6' : 'h-6 w-1.5' ,
                        ) } />
                    </button>
                ) ;
            } ) }

        </div>
    ) ;
} ;

CropFrame.displayName = 'CropFrame' ;

export default CropFrame ;
