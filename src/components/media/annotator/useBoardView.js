import { useEffect , useLayoutEffect , useRef , useState } from 'react' ;

import resolveView , { WHOLE_VIEW , panView , revealView , zoomView } from '../../../helpers/images/annotations/boardView' ;

/** How much one pixel of the wheel zooms : a trackpad's pinch reports smaller steps than a mouse. */
const PINCH_STEP = 0.01 ;
const WHEEL_STEP = 0.002 ;

/** From this step on, it is a mouse. @type {number} */
const MOUSE_FROM = 40 ;

/** One press of « + ». @type {number} */
const ZOOM_STEP = 1.5 ;

/**
 * The zoom of the board : ⌘ or Ctrl with the wheel, or a pinch, where the pointer is ; the
 * wheel alone moves inside the image, and leaves the page scroll once at its edge.
 *
 * @module components/media/annotator/useBoardView
 *
 * @param {React.RefObject} stageRef
 * @param {{ height : number , width : number }} image
 */
const useBoardView = ( stageRef , image ) =>
{
    const [ room , setRoom ] = useState( null ) ;
    const [ view , setView ] = useState( WHOLE_VIEW ) ;

    useLayoutEffect( () =>
    {
        const node = stageRef.current ;

        const measure = () => setRoom( { height : node.clientHeight , width : node.clientWidth } ) ;

        measure() ;

        const observer = new ResizeObserver( measure ) ;
        observer.observe( node ) ;

        return () => observer.disconnect() ;
    }
    , [ stageRef ] ) ;

    const board = { image , ratio : globalThis.devicePixelRatio || 1 , room : room ?? { height : 0 , width : 0 } } ;

    const zoomBy = ( factor , point ) => setView( before => zoomView( before , board , scale => scale * factor , point ) ) ;
    const pan    = by => setView( before => panView( before , board , by ) ) ;

    const onWheel = event =>
    {
        const { deltaX , deltaY } = event ;

        if ( event.ctrlKey || event.metaKey )
        {
            event.preventDefault() ;

            const { left , top } = stageRef.current.getBoundingClientRect() ;
            const step = Math.abs( deltaY ) < MOUSE_FROM ? PINCH_STEP : WHEEL_STEP ;

            zoomBy( Math.exp( -deltaY * step ) , { x : event.clientX - left , y : event.clientY - top } ) ;
            return ;
        }

        // A mouse has one wheel : Shift turns it.
        const by = event.shiftKey && !deltaX ? { dx : -deltaY , dy : 0 } : { dx : -deltaX , dy : -deltaY } ;

        if ( panView( view , board , by ) !== view )
        {
            event.preventDefault() ;
            pan( by ) ;
        }
    } ;

    const latest = useRef( null ) ;

    useEffect( () =>
    {
        latest.current = onWheel ;
    } ) ;

    // Not `onWheel` : React listens passively, and the page would zoom too.
    useEffect( () =>
    {
        const node   = stageRef.current ;
        const listen = event => latest.current?.( event ) ;

        node.addEventListener( 'wheel' , listen , { passive : false } ) ;

        return () => node.removeEventListener( 'wheel' , listen ) ;
    }
    , [ stageRef ] ) ;

    return {
        ...resolveView( view , board ) ,
        fit     : () => setView( WHOLE_VIEW ) ,
        pan ,
        ready   : room !== null ,
        real    : () => setView( before => zoomView( before , board , () => 1 / board.ratio ) ) ,
        reveal  : box => setView( before => revealView( before , board , box ) ) ,
        room    : board.room ,
        zoomBy ,
        zoomIn  : () => zoomBy( ZOOM_STEP ) ,
        zoomOut : () => zoomBy( 1 / ZOOM_STEP ) ,
    } ;
} ;

export default useBoardView ;
