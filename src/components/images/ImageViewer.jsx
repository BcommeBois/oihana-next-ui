'use client' ;

/**
 * ImageViewer — an image to look at closely : zoom into it, move inside it,
 * and, as an option, go from one image to the next. It fills the box it is
 * given — a page, a panel, a dialog (`ImageViewerModal`) ; the host sets the
 * height.
 *
 * ### Zoom
 *
 * At zoom `1` the image is fitted whole in the frame, never enlarged past its
 * own size. The zoom goes from `minZoom` (`1` by default ; `0.5` lets the image
 * shrink to half of that) to `maxZoom` (`4` by default) :
 *
 * - the wheel zooms where the pointer is — in a dialog or in full screen ; on
 *   a page, the wheel scrolls the page, and zooms with Ctrl or ⌘ held, or with
 *   a pinch of the trackpad ;
 * - two fingers pinch on a touch screen, around their middle ;
 * - a double click, or a double tap, goes to ×2 at that point, and back ;
 * - the toolbar's « − » and « + », and « fit » ; with
 *   `toolbarProps.showZoomLevels`, a list of levels to pick from (`zoomLevels`),
 *   which may hold « Real size » (`ZOOM_ACTUAL_SIZE`) : one pixel of the copy
 *   shown for one pixel of the screen, to judge its sharpness ;
 * - once zoomed, the image is dragged to move inside it, and never leaves the
 *   frame empty on a side.
 *
 * ### Navigation (`navigation`, off by default)
 *
 * Previous and next : buttons on both sides, ← and →, Home and End, and a
 * swipe of the finger while the image is not zoomed. A counter says « 3 / 19 ».
 * The neighbours are read ahead (`preload`) so that « next » is immediate,
 * and `onReachEnd` tells a host that loads its images by pages that the last
 * one is shown.
 *
 * ### Full screen
 *
 * The toolbar's button, or the F key, covers the application's window with the viewer — never
 * the browser's own full screen, which is the application's to take or not.
 * The same on every device, an iPhone included ; Escape leaves. Inside a
 * `<dialog>`, the viewer is portaled to the dialog while it covers the window :
 * a dialog sits in the browser's top layer, above everything in `body`.
 *
 * ### Everything is optional
 *
 * `zoom`, `navigation`, the toolbar and each of its controls, the caption, the
 * host's own `actions` in the toolbar. A slide may be drawn by the host
 * (`renderItem`) — a document in an album — and is then not zoomed. For an album
 * of images, videos, sounds and PDFs, `components/media/MediaViewer` draws them.
 *
 * With the focus on the viewer : ← / →, Home / End, `+` / `−`, `0`.
 *
 * ### The focus outline
 *
 * A viewer on a page that holds the keyboard — after a click, after Tab, or
 * while one of its buttons has the focus — is outlined : with several viewers
 * on a page, it says which one the keys go to. 1 px of the colour of the focus
 * by default ; `className` changes it, the rest staying as it is :
 *
 * ```jsx
 * <ImageViewer className="h-96 focus-within:outline-secondary/60" … />   // another colour
 * <ImageViewer className="h-96 focus-within:outline-base-300" … />       // the grey of the borders
 * <ImageViewer className="h-96 focus-within:outline-2" … />              // thicker
 * <ImageViewer className="h-96 focus-within:outline-transparent" … />    // none
 * ```
 *
 * In a dialog (`ImageViewerModal`) the viewer is alone and shows none ; in
 * full screen neither.
 *
 * @module components/images/ImageViewer
 *
 * @example
 * ```jsx
 * <ImageViewer className="h-96" items={ [ { src : '/photos/harbour.jpg' , alt : 'The harbour at dawn' } ] } />
 *
 * <ImageViewer
 *     className  = "h-[70vh]"
 *     items      = { photos }
 *     navigation
 *     onReachEnd = { loadMore }
 * />
 * ```
 */

import { use , useCallback , useEffect , useImperativeHandle , useLayoutEffect , useMemo , useRef , useState } from 'react' ;
import { createPortal } from 'react-dom' ;

import {
    MdBrokenImage ,
    MdChevronLeft ,
    MdChevronRight ,
    MdFitScreen ,
    MdFullscreen ,
    MdFullscreenExit ,
    MdZoomIn ,
    MdZoomOut ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '../Button' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import FullscreenContext from '../../contexts/fullscreen/context' ;

import pinchScale , { clampOffset , zoomAround } from '../../helpers/grids/pinchScale' ;

import intrinsicWidth from '../../helpers/images/intrinsicWidth' ;

import swipeDecision    from '../../helpers/gestures/swipeDecision' ;
import isEditableTarget from '../../helpers/keyboard/isEditableTarget' ;

import { TOOLBAR_SELECT } from '../../themes/components/select' ;

import cn from '../../themes/helpers/cn' ;

/**
 * An image of the viewer.
 *
 * @typedef {Object} ImageViewerItem
 * @property {string|number} [id] - A stable key ; the index otherwise.
 * @property {string} src - The address of the image.
 * @property {string} [srcSet] - Its copies, `url 640w, url 1280w` : the browser takes the one the frame needs.
 * @property {string} [sizes] - The `sizes` of the `<img>` ; `100vw` by default.
 * @property {string} [alt] - The text alternative ; `title` otherwise.
 * @property {string} [title] - The name of the image (`ImageViewerModal` shows it as its title).
 * @property {React.ReactNode} [caption] - Shown under the image with `caption`.
 */

/**
 * The factor of one step of « + » and « − ».
 * @type {number}
 */
const ZOOM_STEP = 1.5 ;

/**
 * The zoom of a double click or a double tap.
 * @type {number}
 */
const DOUBLE_TAP_ZOOM = 2 ;

/**
 * The level of `zoomLevels` that shows the image at its real size : one pixel of
 * the copy shown for one pixel of the screen.
 * @type {string}
 */
export const ZOOM_ACTUAL_SIZE = 'actual' ;

/**
 * Where the previous and next buttons sit.
 * @type {Readonly<{ BOTH : string , SIDES : string , TOOLBAR : string }>}
 */
export const NAVIGATION_POSITIONS = Object.freeze( { BOTH : 'both' , SIDES : 'sides' , TOOLBAR : 'toolbar' } ) ;

/**
 * The attribute of a part of a slide that keeps the pointer for itself : a
 * drag there does not go to the next one — text to select, a map to move.
 * @type {string}
 */
export const OWN_POINTER_ATTRIBUTE = 'data-viewer-own-pointer' ;

/**
 * What a press belongs to, instead of the viewer.
 * @type {string}
 */
const OWN_POINTER = `button, a, input, [${ OWN_POINTER_ATTRIBUTE }]` ;

/**
 * Two zooms closer than this are the same level.
 * @type {number}
 */
const SAME_LEVEL = 1e-6 ;

/**
 * The levels offered by `toolbarProps.showZoomLevels` : `1` is the image fitted.
 * Those outside `minZoom` – `maxZoom` are left out.
 * @type {number[]}
 */
const DEFAULT_ZOOM_LEVELS = [ 0.5 , 0.75 , 1 , 1.5 , 2 , 3 , 4 ] ;

/**
 * The longest time between the two taps of a double tap, in milliseconds.
 * @type {number}
 */
const DOUBLE_TAP_DELAY = 300 ;

/**
 * How far apart the two taps of a double tap may land, in pixels.
 * @type {number}
 */
const DOUBLE_TAP_DISTANCE = 24 ;

/**
 * How far a pointer travels before a press becomes a drag, in pixels.
 * @type {number}
 */
const DRAG_TOLERANCE = 6 ;

/**
 * The share of the frame's width a swipe must travel to change the image.
 * @type {number}
 */
const SWIPE_THRESHOLD = 0.2 ;

/**
 * How much one pixel of the wheel zooms : a mouse's wheel, and a trackpad's
 * pinch (`ctrlKey`), which reports much smaller steps.
 * @type {{ pinch : number , wheel : number }}
 */
const WHEEL_SENSITIVITY = Object.freeze( { pinch : 0.01 , wheel : 0.002 } ) ;

/**
 * The `sizes` of an image that gives none : the viewer may cover the window.
 * @type {string}
 */
const DEFAULT_SIZES = '100vw' ;

/**
 * The outline of a viewer holding the keyboard — after a click as well as after
 * Tab, and while one of its buttons has the focus : on a page with several
 * viewers, it says which one the keys go to. A host takes it away with
 * `focus-within:outline-transparent`, or sets its own colour —
 * `focus-within:outline-secondary/60`.
 * @type {string}
 */
const FOCUS_RING = 'outline-hidden focus-within:outline-solid focus-within:outline-1 focus-within:-outline-offset-1 focus-within:outline-focus' ;

/**
 * The size of an image brought within the frame, its proportions kept, and
 * never enlarged past its own size.
 *
 * @param {{ height : number , width : number }} natural
 * @param {{ height : number , width : number }} frame
 * @returns {?{ height : number , width : number }}
 */
const fitInFrame = ( natural , frame ) =>
{
    if ( !natural || !( frame.width > 0 ) || !( frame.height > 0 ) )
    {
        return null ;
    }

    const scale = Math.min( frame.width / natural.width , frame.height / natural.height , 1 ) ;

    return { height : natural.height * scale , width : natural.width * scale } ;
} ;

/**
 * The distance between two pointers.
 *
 * @param {{ x : number , y : number }} a
 * @param {{ x : number , y : number }} b
 * @returns {number}
 */
const distance = ( a , b ) => Math.hypot( a.x - b.x , a.y - b.y ) ;

/**
 * Where a pointer is in a box, in its pixels.
 *
 * @param {{ clientX : number , clientY : number }} event
 * @param {DOMRect} rect
 * @returns {{ x : number , y : number }}
 */
const pointOf = ( event , rect ) => ( { x : event.clientX - rect.left , y : event.clientY - rect.top } ) ;

/**
 * The same translation when it does not move : a state left alone renders nothing again.
 *
 * @param {{ x : number , y : number }} value
 * @param {{ x : number , y : number }} next
 * @returns {{ x : number , y : number }}
 */
const sameOr = ( value , next ) => ( value.x === next.x && value.y === next.y ? value : next ) ;

/**
 * The first and the last parts take the corners of the viewer : their background
 * would go over them. Not `overflow-hidden`, which would cut the tooltips.
 * @type {string}
 */
const CORNERS_CLASS = '*:first:rounded-t-[inherit] *:last:rounded-b-[inherit]' ;

/**
 * One button of the toolbar : an icon, its name, and the name again as a
 * tooltip. Declared at module level, so a button keeps its focus across renders.
 *
 * @param {Object} props
 * @param {string} props.label
 * @returns {JSX.Element}
 */
const ToolButton = ( { label , ...rest } ) => (
    <Button
        shape           = "square"
        size            = "sm"
        style           = "ghost"
        title           = { label }
        tooltip         = { label }
        tooltipPosition = "bottom"
        { ...rest }
    />
) ;

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.actions] - The host's own buttons, at the end of the toolbar (download, share…).
 * @param {React.ReactNode} [props.aside] - A panel beside the image, below it where there is no room : what is known of it, a list…
 * @param {boolean} [props.autoFocus=false] - The viewer takes the focus when the dialog it sits in opens, so the keys work at once.
 * @param {boolean} [props.caption=false] - Show the image's `caption` under it.
 * @param {string} [props.className] - Classes on the root. Set the height here : the viewer fills its box. The focus outline too : `focus-within:outline-<colour>`, `focus-within:outline-2`, `focus-within:outline-transparent`.
 * @param {number} [props.defaultIndex=0] - The image shown first, uncontrolled.
 * @param {React.ReactNode} [props.footer] - A band of your own under the image, in place of the caption.
 * @param {number} [props.index] - The image shown (controlled), with `onIndexChange`.
 * @param {ImageViewerItem[]} [props.items=[]] - The images.
 * @param {boolean} [props.loop=false] - After the last image, the first ; before the first, the last.
 * @param {number} [props.maxZoom=4] - The strongest zoom, `1` being the image fitted.
 * @param {number} [props.minZoom=1] - The weakest zoom : `1` the image fitted, below `1` smaller than the frame.
 * @param {boolean} [props.navigation=false] - Previous / next : side buttons, ← / →, Home / End, a swipe, and the counter.
 * @param {'sides'|'toolbar'|'both'} [props.navigationPosition='sides'] - Where the previous and next buttons sit : over the image, in the toolbar when they would hide what a slide shows there, or both.
 * @param {Function} [props.onIndexChange] - `( index ) => void` when another image is shown.
 * @param {Function} [props.onKeyDown] - `( event ) => void`, before the viewer's own keys : `preventDefault()` keeps a key from it. So does a slide that has answered it.
 * @param {Function} [props.onReachEnd] - `( index ) => void` once the last image is shown : the host may load more.
 * @param {Function} [props.onZoomChange] - `( zoom ) => void`.
 * @param {string} [props.path='components.imageViewer'] - i18n path the labels are read from.
 * @param {number} [props.preload=1] - How many images on each side are read ahead.
 * @param {React.Ref} [props.ref] - An imperative handle : `next`, `previous`, `goTo`, `zoomIn`, `zoomOut`, `zoomTo( level )` (a number or `ZOOM_ACTUAL_SIZE`), `reset`, `toggleFullscreen`.
 * @param {Function} [props.renderItem] - `( item , { index } ) => node` : draws a slide itself ; `null` / `undefined` keeps the image. A slide drawn by the host is not zoomed.
 * @param {'top'|'bottom'|false} [props.toolbar='top'] - Where the toolbar sits, or none.
 * @param {Object} [props.toolbarProps] - `showCounter`, `showFullscreen`, `showZoom` : each control can be taken away ; `showZoomLevels` (off by default) turns the zoom's percentage into a list of levels to pick from.
 * @param {boolean} [props.zoom=true] - The image can be zoomed and moved.
 * @param {Array<number|string>} [props.zoomLevels] - The levels of `showZoomLevels`, `1` being the image fitted ; `0.5`, `0.75`, `1`, `1.5`, `2`, `3`, `4` by default. `ZOOM_ACTUAL_SIZE` (`'actual'`) adds « Real size », known once the image is read. Those outside `minZoom` – `maxZoom` are left out.
 * @returns {JSX.Element}
 */
const ImageViewer =
({
    actions ,
    aside ,
    autoFocus = false ,
    caption = false ,
    className ,
    defaultIndex = 0 ,
    footer ,
    index ,
    items = [] ,
    loop = false ,
    maxZoom = 4 ,
    minZoom = 1 ,
    navigation = false ,
    navigationPosition = NAVIGATION_POSITIONS.SIDES ,
    onIndexChange ,
    onKeyDown : onHostKeyDown ,
    onReachEnd ,
    onZoomChange ,
    path = 'components.imageViewer' ,
    preload = 1 ,
    ref ,
    renderItem ,
    toolbar = 'top' ,
    toolbarProps ,
    zoom : zoomable = true ,
    zoomLevels = DEFAULT_ZOOM_LEVELS ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const {
        showCounter    = true ,
        showFullscreen = true ,
        showZoom       = true ,
        showZoomLevels = false ,
    } = toolbarProps ?? {} ;

    const count = items.length ;

    // --------- The image shown

    const [ own , setOwn ] = useState( defaultIndex ) ;

    const controlled = typeof index === 'number' ;

    const current = count > 0 ? Math.min( count - 1 , Math.max( 0 , controlled ? index : own ) ) : 0 ;

    const item = items[ current ] ?? null ;

    const custom = item && typeof renderItem === 'function' ? renderItem( item , { index : current } ) : null ;

    const hasCustom = custom !== null && custom !== undefined ;

    const canZoom = zoomable && !!item && !hasCustom ;

    // --------- The root, and whether it covers the window

    const root = useRef( null ) ;

    const [ fullscreen , setFullscreen ] = useState( false ) ;

    // --------- The frame, the image, the zoom

    // A node in state, not a ref : the stage is a new node once the viewer goes to its dialog for
    // the full screen, and what observes it must follow.
    const [ stage , setStage ] = useState( null ) ;

    const [ frame   , setFrame   ] = useState( { height : 0 , width : 0 } ) ;
    const [ natural , setNatural ] = useState( null ) ;
    const [ failed  , setFailed  ] = useState( null ) ;
    // The zoom of an image shown afresh : fitted, unless the bounds keep it out of reach.
    const base = Math.min( maxZoom , Math.max( minZoom , 1 ) ) ;

    const [ zoom    , setZoom    ] = useState( base ) ;

    // Closer than the image shown afresh : a drag moves inside it, instead of swiping to the next.
    const zoomed = zoom > base ;
    const [ offset  , setOffset  ] = useState( { x : 0 , y : 0 } ) ;
    const [ moving  , setMoving  ] = useState( false ) ;
    const [ swipe   , setSwipe   ] = useState( 0 ) ;

    // Eased only when a key or a button asks : the pointer, the wheel and a new image move at once.
    const [ smooth , setSmooth ] = useState( false ) ;

    const src = item?.src ?? null ;

    const srcSet = item?.srcSet ;

    const loaded = !!natural && natural.src === src ;
    const broken = failed === src && !!src ;

    const naturalWidth  = loaded ? natural.width : 0 ;
    const naturalHeight = loaded ? natural.height : 0 ;

    const fitted = useMemo( () => ( naturalWidth > 0
        ? fitInFrame( { height : naturalHeight , width : naturalWidth } , { height : frame.height , width : frame.width } )
        : null ) , [ frame.height , frame.width , naturalHeight , naturalWidth ] ) ;

    // Real size : the copy's pixels, one per pixel of the screen, against the width of the image fitted.
    const pixels = loaded ? natural.pixels : 0 ;

    const actual = fitted && pixels > 0
        ? pixels / ( globalThis.devicePixelRatio || 1 ) / fitted.width
        : null ;

    const planeOf = useCallback( scale => ( fitted
        ? { height : fitted.height * scale , width : fitted.width * scale }
        : { height : 0 , width : 0 } ) , [ fitted ] ) ;

    useEffect( () =>
    {
        const node = stage ;

        if ( !node || typeof ResizeObserver === 'undefined' )
        {
            return undefined ;
        }

        const observer = new ResizeObserver( ( [ entry ] ) =>
        {
            const { height , width } = entry.contentRect ;
            setFrame( previous => ( previous.width === width && previous.height === height ? previous : { height , width } ) ) ;
        } ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    }
    , [ stage ] ) ;

    // The frame or the image changed : the image is placed again, centred when it is smaller.
    useEffect( () =>
    {
        setOffset( value => sameOr( value , clampOffset( value , planeOf( zoom ) , frame ) ) ) ;
    }
    , [ frame , planeOf , zoom ] ) ;

    // Told once per change of the zoom, not once per render of a host passing a new function.
    const told = useRef( zoom ) ;

    useEffect( () =>
    {
        if ( told.current !== zoom )
        {
            told.current = zoom ;
            onZoomChange?.( zoom ) ;
        }
    }
    , [ onZoomChange , zoom ] ) ;

    const zoomTo = useCallback( ( next , around , eased = false ) =>
    {
        if ( !canZoom || !fitted )
        {
            return ;
        }

        setSmooth( eased ) ;

        const target = Math.min( maxZoom , Math.max( minZoom , next ) ) ;
        const point  = around ?? { x : frame.width / 2 , y : frame.height / 2 } ;

        setOffset( value => clampOffset( zoomAround( value , point , zoom , target ) , planeOf( target ) , frame ) ) ;
        setZoom( target ) ;
    }
    , [ canZoom , fitted , frame , maxZoom , minZoom , planeOf , zoom ] ) ;

    const zoomIn  = useCallback( () => zoomTo( zoom * ZOOM_STEP , undefined , true ) , [ zoom , zoomTo ] ) ;
    const zoomOut = useCallback( () => zoomTo( zoom / ZOOM_STEP , undefined , true ) , [ zoom , zoomTo ] ) ;

    const reset = useCallback( () =>
    {
        setSmooth( true ) ;
        setZoom( base ) ;
        setOffset( clampOffset( { x : 0 , y : 0 } , planeOf( base ) , frame ) ) ;
    }
    , [ base , frame , planeOf ] ) ;

    // The image read : its own size, or its failure.
    const settle = useCallback( node =>
    {
        if ( node.naturalWidth > 0 )
        {
            setSmooth( false ) ;
            setNatural( { height : node.naturalHeight , pixels : intrinsicWidth( node , srcSet ) , src , width : node.naturalWidth } ) ;
        }
        else
        {
            setFailed( src ) ;
        }
    }
    , [ src , srcSet ] ) ;

    // An image the browser read before React was there to listen — a page rendered on the server,
    // an image in its cache — fires no `load` React sees : its state is read off the node itself.
    const image = useCallback( node =>
    {
        if ( node?.complete && node.currentSrc )
        {
            settle( node ) ;
        }
    }
    , [ settle ] ) ;

    // --------- Going from one image to another

    const goTo = useCallback( target =>
    {
        if ( count === 0 )
        {
            return ;
        }

        let next = target ;

        if ( loop )
        {
            next = ( ( target % count ) + count ) % count ;
        }

        next = Math.min( count - 1 , Math.max( 0 , next ) ) ;

        if ( next === current )
        {
            return ;
        }

        setSmooth( false ) ;
        setZoom( base ) ;
        setOffset( { x : 0 , y : 0 } ) ;
        setSwipe( 0 ) ;

        if ( !controlled )
        {
            setOwn( next ) ;
        }

        onIndexChange?.( next ) ;
    }
    , [ base , controlled , count , current , loop , onIndexChange ] ) ;

    const hasPrevious = count > 1 && ( loop || current > 0 ) ;
    const hasNext     = count > 1 && ( loop || current < count - 1 ) ;

    const previous = useCallback( () => goTo( current - 1 ) , [ current , goTo ] ) ;
    const next     = useCallback( () => goTo( current + 1 ) , [ current , goTo ] ) ;

    // The neighbours are read ahead : « next » shows at once.
    useEffect( () =>
    {
        if ( !navigation || preload < 1 || typeof Image === 'undefined' )
        {
            return ;
        }

        for ( let step = 1 ; step <= preload ; step++ )
        {
            for ( const position of [ current - step , current + step ] )
            {
                const neighbour = items[ loop ? ( ( position % count ) + count ) % count : position ] ;

                if ( neighbour?.src )
                {
                    const image = new Image() ;

                    image.sizes = neighbour.sizes ?? DEFAULT_SIZES ;

                    if ( neighbour.srcSet )
                    {
                        image.srcset = neighbour.srcSet ;
                    }

                    image.src = neighbour.src ;
                }
            }
        }
    }
    , [ count , current , items , loop , navigation , preload ] ) ;

    // The last image is shown : once per length of the list, a host loading by pages adds the next one.
    const reached = useRef( -1 ) ;

    useEffect( () =>
    {
        if ( count > 0 && current === count - 1 && reached.current !== count )
        {
            reached.current = count ;
            onReachEnd?.( current ) ;
        }
    }
    , [ count , current , onReachEnd ] ) ;

    // --------- Pointers : one drags or swipes, two pinch, two quick taps zoom

    const pointers = useRef( new Map() ) ;
    const gesture  = useRef( null ) ;
    const lastTap  = useRef( null ) ;

    const onPointerDown = event =>
    {
        // A press on a control — the side buttons — is the control's : neither a drag nor a tap.
        if ( event.button > 0 || !item || event.target.closest?.( OWN_POINTER ) )
        {
            return ;
        }

        setSmooth( false ) ;

        pointers.current.set( event.pointerId , { x : event.clientX , y : event.clientY } ) ;

        const list = [ ...pointers.current.values() ] ;

        if ( list.length === 1 )
        {
            gesture.current = { captured : false , from : offset , kind : 'drag' , start : list[ 0 ] } ;
        }
        else if ( list.length === 2 && canZoom )
        {
            const rect = event.currentTarget.getBoundingClientRect() ;

            gesture.current =
            {
                captured : true ,
                distance : distance( list[ 0 ] , list[ 1 ] ) ,
                from     : offset ,
                kind     : 'pinch' ,
                mid      : { x : ( list[ 0 ].x + list[ 1 ].x ) / 2 - rect.left , y : ( list[ 0 ].y + list[ 1 ].y ) / 2 - rect.top } ,
                scale    : zoom ,
            } ;

            setMoving( true ) ;
            setSwipe( 0 ) ;
            event.currentTarget.setPointerCapture( event.pointerId ) ;
        }
    } ;

    const onPointerMove = event =>
    {
        if ( !pointers.current.has( event.pointerId ) || !gesture.current )
        {
            return ;
        }

        pointers.current.set( event.pointerId , { x : event.clientX , y : event.clientY } ) ;

        const list = [ ...pointers.current.values() ] ;
        const g    = gesture.current ;

        if ( g.kind === 'pinch' && list.length >= 2 )
        {
            const scale = pinchScale( g.distance , distance( list[ 0 ] , list[ 1 ] ) , g.scale , { max : maxZoom , min : minZoom } ) ;

            setOffset( clampOffset( zoomAround( g.from , g.mid , g.scale , scale ) , planeOf( scale ) , frame ) ) ;
            setZoom( scale ) ;
            return ;
        }

        if ( g.kind !== 'drag' )
        {
            return ;
        }

        const dx = list[ 0 ].x - g.start.x ;
        const dy = list[ 0 ].y - g.start.y ;

        if ( !g.captured && Math.hypot( dx , dy ) < DRAG_TOLERANCE )
        {
            return ;
        }

        if ( !g.captured )
        {
            g.captured = true ;
            setMoving( true ) ;
            event.currentTarget.setPointerCapture( event.pointerId ) ;
        }

        if ( zoomed )
        {
            setOffset( clampOffset( { x : g.from.x + dx , y : g.from.y + dy } , planeOf( zoom ) , frame ) ) ;
            return ;
        }

        if ( navigation && count > 1 )
        {
            const decision = swipeDecision( { dx , dy , threshold : SWIPE_THRESHOLD , width : frame.width } ) ;

            g.swipe = decision ;

            setSwipe( decision.axis === 'x' ? dx : 0 ) ;
        }
    } ;

    const onTap = event =>
    {
        if ( !canZoom )
        {
            return ;
        }

        const rect  = event.currentTarget.getBoundingClientRect() ;
        const point = pointOf( event , rect ) ;
        const now   = event.timeStamp ;
        const tap   = lastTap.current ;

        if ( tap && now - tap.time < DOUBLE_TAP_DELAY && distance( tap.point , point ) < DOUBLE_TAP_DISTANCE )
        {
            lastTap.current = null ;

            if ( zoom !== base )
            {
                reset() ;
            }
            else
            {
                zoomTo( Math.max( DOUBLE_TAP_ZOOM , base * DOUBLE_TAP_ZOOM ) , point , true ) ;
            }

            return ;
        }

        lastTap.current = { point , time : now } ;
    } ;

    const onPointerEnd = event =>
    {
        if ( !pointers.current.has( event.pointerId ) )
        {
            return ;
        }

        pointers.current.delete( event.pointerId ) ;

        const g = gesture.current ;

        if ( pointers.current.size > 0 )
        {
            // One finger left after a pinch : it drags from here.
            const [ rest ] = [ ...pointers.current.values() ] ;
            gesture.current = { captured : true , from : offset , kind : 'drag' , start : rest } ;
            return ;
        }

        gesture.current = null ;

        setMoving( false ) ;
        setSmooth( true ) ;
        setSwipe( 0 ) ;

        if ( !g || event.type === 'pointercancel' )
        {
            return ;
        }

        if ( g.kind === 'drag' && !g.captured )
        {
            onTap( event ) ;
            return ;
        }

        if ( g.swipe?.beyond )
        {
            if ( g.swipe.direction === 'left' && hasNext )
            {
                next() ;
            }
            else if ( g.swipe.direction === 'right' && hasPrevious )
            {
                previous() ;
            }
        }
    } ;

    // The wheel and Safari's trackpad pinch, listened to by hand : a passive listener could not keep
    // the page — or the browser's own zoom — from moving along.
    useEffect( () =>
    {
        const node = stage ;

        if ( !node || !canZoom )
        {
            return undefined ;
        }

        // On a page, the wheel is the page's : it zooms with Ctrl or ⌘ held — a trackpad's pinch holds Ctrl.
        const wheelZooms = fullscreen || !!node.closest( 'dialog' ) ;

        const onWheel = event =>
        {
            if ( !wheelZooms && !event.ctrlKey && !event.metaKey )
            {
                return ;
            }

            event.preventDefault() ;

            const rect   = node.getBoundingClientRect() ;
            const factor = Math.exp( -event.deltaY * ( event.ctrlKey ? WHEEL_SENSITIVITY.pinch : WHEEL_SENSITIVITY.wheel ) ) ;

            zoomTo( zoom * factor , pointOf( event , rect ) ) ;
        } ;

        let start = zoom ;

        const onGestureStart = event =>
        {
            event.preventDefault() ;
            start = zoom ;
        } ;

        const onGestureChange = event =>
        {
            event.preventDefault() ;

            const rect = node.getBoundingClientRect() ;

            zoomTo( start * event.scale , pointOf( event , rect ) ) ;
        } ;

        node.addEventListener( 'wheel'         , onWheel         , { passive : false } ) ;
        node.addEventListener( 'gesturestart'  , onGestureStart  , { passive : false } ) ;
        node.addEventListener( 'gesturechange' , onGestureChange , { passive : false } ) ;

        return () =>
        {
            node.removeEventListener( 'wheel'         , onWheel ) ;
            node.removeEventListener( 'gesturestart'  , onGestureStart ) ;
            node.removeEventListener( 'gesturechange' , onGestureChange ) ;
        } ;
    }
    , [ canZoom , fullscreen , stage , zoom , zoomTo ] ) ;

    // --------- Full screen : the viewer covers the application's window

    // The <dialog> the viewer sits in, if any : where it goes while it covers the window.
    const [ dialog , setDialog ] = useState( null ) ;

    // Set by a toggle : the viewer is a new node in its new place, and takes the focus back there.
    const refocus = useRef( false ) ;

    const toggleFullscreen = useCallback( () =>
    {
        refocus.current = true ;
        setDialog( root.current?.closest( 'dialog' ) ?? null ) ;
        setFullscreen( value => !value ) ;
    }
    , [] ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: runs once the viewer has moved in or out of the full screen.
    useEffect( () =>
    {
        if ( refocus.current )
        {
            refocus.current = false ;
            root.current?.focus( { preventScroll : true } ) ;
        }
    }
    , [ fullscreen ] ) ;

    // `autofocus` is read by a dialog when it opens — React's `autoFocus` focuses on mount instead,
    // while the dialog is still closed. A layout effect : a dialog that opens as it mounts
    // (`useModal( { openOnMount : true } )`) does so when its ref is attached, right after the layout
    // effects of what it holds and before any `useEffect`.
    // biome-ignore lint/correctness/useExhaustiveDependencies: `fullscreen` gives a new root node, which takes the attribute again.
    useLayoutEffect( () =>
    {
        const node = root.current ;

        if ( !node || !autoFocus )
        {
            return undefined ;
        }

        // Mounted in a dialog already open, which has read its `autofocus`.
        if ( node.closest( 'dialog' )?.open )
        {
            node.focus( { preventScroll : true } ) ;
        }

        node.setAttribute( 'autofocus' , '' ) ;

        return () => node.removeAttribute( 'autofocus' ) ;
    }
    , [ autoFocus , fullscreen ] ) ;

    // Whether the keyboard is somewhere in the viewer. What is taken off the page with the focus
    // on it tells nobody.
    const held = useRef( false ) ;

    // A button that has just disabled itself — « next » on the last image, « zoom in » at the
    // strongest — loses the focus to the page, and the keys with it : the viewer takes it back.
    // So does a slide that goes away with the focus in it. After every render, since each one may
    // do either.
    useLayoutEffect( () =>
    {
        const node    = root.current ;
        const focused = document.activeElement ;

        const disabled = focused !== node && focused?.disabled && node?.contains( focused ) ;
        const lost     = held.current && ( !focused || focused === document.body ) ;

        if ( node && ( disabled || lost ) )
        {
            node.focus( { preventScroll : true } ) ;
        }
    } ) ;

    const appHoldsEscape = use( FullscreenContext )?.escapeLocked ?? false ;

    useEffect( () =>
    {
        if ( !fullscreen )
        {
            return undefined ;
        }

        // The key is the viewer's : nothing above it — the application's own full screen, a
        // dialog — should see it once the viewer has answered.
        const onEscape = event =>
        {
            if ( event.key === 'Escape' )
            {
                event.preventDefault() ;
                event.stopPropagation() ;
                setFullscreen( false ) ;
            }
        } ;

        const { overflow } = document.body.style ;

        document.body.style.overflow = 'hidden' ;

        // `keyup` as well : a browser in its own full screen keeps the `keydown` of Escape.
        document.addEventListener( 'keydown' , onEscape , true ) ;
        document.addEventListener( 'keyup'   , onEscape , true ) ;

        const locked = !appHoldsEscape && !!document.fullscreenElement && typeof navigator.keyboard?.lock === 'function' ;

        if ( locked )
        {
            navigator.keyboard.lock( [ 'Escape' ] ).catch( () => {} ) ;
        }

        return () =>
        {
            document.body.style.overflow = overflow ;
            document.removeEventListener( 'keydown' , onEscape , true ) ;
            document.removeEventListener( 'keyup'   , onEscape , true ) ;

            if ( locked )
            {
                navigator.keyboard.unlock() ;
            }
        } ;
    }
    , [ appHoldsEscape , fullscreen ] ) ;

    // --------- Keyboard, with the focus on the viewer

    const onKeyDown = event =>
    {
        onHostKeyDown?.( event ) ;

        if ( event.defaultPrevented || isEditableTarget( event.target ) || event.ctrlKey || event.metaKey || event.altKey )
        {
            return ;
        }

        const browsing = navigation && count > 1 ;

        switch ( event.key )
        {
            case 'ArrowLeft' :
            {
                if ( browsing )
                {
                    event.preventDefault() ;
                    previous() ;
                }
                break ;
            }
            case 'ArrowRight' :
            {
                if ( browsing )
                {
                    event.preventDefault() ;
                    next() ;
                }
                break ;
            }
            case 'Home' :
            {
                if ( browsing )
                {
                    event.preventDefault() ;
                    goTo( 0 ) ;
                }
                break ;
            }
            case 'End' :
            {
                if ( browsing )
                {
                    event.preventDefault() ;
                    goTo( count - 1 ) ;
                }
                break ;
            }
            case '+' :
            case '=' :
            {
                if ( canZoom )
                {
                    event.preventDefault() ;
                    zoomIn() ;
                }
                break ;
            }
            case '-' :
            {
                if ( canZoom )
                {
                    event.preventDefault() ;
                    zoomOut() ;
                }
                break ;
            }
            case '0' :
            {
                if ( canZoom )
                {
                    event.preventDefault() ;
                    reset() ;
                }
                break ;
            }
            case 'f' :
            case 'F' :
            {
                if ( showFullscreen )
                {
                    event.preventDefault() ;

                    if ( !event.repeat )
                    {
                        toggleFullscreen() ;
                    }
                }
                break ;
            }
            default :
            {
                break ;
            }
        }
    } ;

    useImperativeHandle( ref , () => (
    {
        goTo ,
        next ,
        previous ,
        reset ,
        toggleFullscreen ,
        zoomIn ,
        zoomOut ,
        zoomTo : level => zoomTo( level === ZOOM_ACTUAL_SIZE ? actual : level , undefined , true ) ,
    } )
    , [ actual , goTo , next , previous , reset , toggleFullscreen , zoomIn , zoomOut , zoomTo ] ) ;

    // --------- Render

    const browsing = navigation && count > 1 ;

    const counter = browsing && showCounter
        ? format( labels.counter ?? '{0} / {1}' , current + 1 , count )
        : null ;

    const zoomControls = canZoom && showZoom ;

    const percent = level => format( labels.zoom ?? '{0}%' , Math.round( level * 100 ) ) ;

    const levels = showZoomLevels
        ? [ ...new Set( zoomLevels ) ]
            .map( value => ( value === ZOOM_ACTUAL_SIZE
                ? { key : ZOOM_ACTUAL_SIZE , label : labels.actualSize ?? 'Real size' , level : actual }
                : { key : String( value ) , label : percent( value ) , level : value } ) )
            .filter( ( { level } ) => typeof level === 'number' && level >= minZoom && level <= maxZoom )
            .sort( ( a , b ) => a.level - b.level )
        : [] ;

    // A zoom reached by the wheel or a pinch is between two levels : the list shows it as it is.
    const chosen = levels.find( ( { level } ) => Math.abs( level - zoom ) < SAME_LEVEL ) ;

    // Without a toolbar to sit in, the buttons stay on the sides.
    const inToolbar = browsing && toolbar !== false && navigationPosition !== NAVIGATION_POSITIONS.SIDES ;
    const onSides   = browsing && !( inToolbar && navigationPosition === NAVIGATION_POSITIONS.TOOLBAR ) ;

    const hasToolbar = toolbar !== false && ( !!counter || inToolbar || zoomControls || !!actions || showFullscreen ) ;

    const bar = hasToolbar ? (
        <div
            aria-label = { labels.toolbar ?? 'Image tools' }
            className  = { cn(
                'flex flex-wrap items-center gap-x-3 gap-y-1 border-base-300 bg-base-100 px-2 py-1' ,
                toolbar === 'bottom' ? 'border-t' : 'border-b' ,
            ) }
            role       = "toolbar"
        >
            { ( counter || inToolbar ) && (
                <div className="flex items-center gap-1">
                    { inToolbar && <ToolButton disabled={ !hasPrevious } icon={ MdChevronLeft } label={ labels.previous ?? 'Previous image' } onClick={ previous } tooltipAlign="start" /> }
                    { counter && (
                        <span aria-live="polite" className="px-1 text-sm tabular-nums text-muted">
                            { counter }
                        </span>
                    ) }
                    { inToolbar && <ToolButton disabled={ !hasNext } icon={ MdChevronRight } label={ labels.next ?? 'Next image' } onClick={ next } /> }
                </div>
            ) }

            { zoomControls && (
                <div className="flex items-center gap-1">
                    <ToolButton disabled={ !loaded || zoom <= minZoom } icon={ MdZoomOut } label={ labels.zoomOut ?? 'Zoom out' } onClick={ zoomOut } tooltipAlign="start" />
                    { levels.length > 0 ? (
                        <select
                            aria-label = { labels.zoomLevel ?? 'Zoom level' }
                            className  = { cn( TOOLBAR_SELECT , 'w-32 tabular-nums' ) }
                            disabled   = { !loaded }
                            onChange   = { event =>
                            {
                                const picked = levels.find( ( { key } ) => key === event.target.value ) ;

                                if ( picked )
                                {
                                    zoomTo( picked.level , undefined , true ) ;
                                }
                            } }
                            value      = { chosen?.key ?? String( zoom ) }
                        >
                            { !chosen && (
                                <option hidden value={ String( zoom ) }>{ percent( zoom ) }</option>
                            ) }
                            { levels.map( ( { key , label } ) => (
                                <option key={ key } value={ key }>{ label }</option>
                            ) ) }
                        </select>
                    ) : (
                        <span className="w-12 text-center text-sm tabular-nums text-muted">
                            { percent( zoom ) }
                        </span>
                    ) }
                    <ToolButton disabled={ !loaded || zoom >= maxZoom } icon={ MdZoomIn } label={ labels.zoomIn ?? 'Zoom in' } onClick={ zoomIn } />
                    <ToolButton disabled={ !loaded || zoom === base } icon={ MdFitScreen } label={ labels.fit ?? 'Fit to the frame' } onClick={ reset } />
                </div>
            ) }

            <div className="ms-auto flex items-center gap-1">
                { actions }
                { showFullscreen && (
                    <ToolButton
                        icon         = { fullscreen ? MdFullscreenExit : MdFullscreen }
                        label        = { fullscreen ? ( labels.exitFullscreen ?? 'Leave full screen' ) : ( labels.fullscreen ?? 'Full screen' ) }
                        onClick      = { toggleFullscreen }
                        tooltipAlign = "end"
                    />
                ) }
            </div>
        </div>
    ) : null ;

    // Placed at render as well : a new image is centred from its first frame, not one later.
    const placed = fitted ? clampOffset( offset , planeOf( zoom ) , frame ) : offset ;

    const x = placed.x + ( zoomed ? 0 : swipe ) ;

    const node = (
        <section
            aria-label = { item?.title ?? labels.region ?? 'Image viewer' }
            className  = { cn(
                'relative flex min-h-0 flex-col bg-base-200' ,
                CORNERS_CLASS ,
                aside && '@container' ,
                !fullscreen && FOCUS_RING ,
                className ,
                fullscreen && 'fixed inset-0 z-[60] h-auto max-h-none w-auto max-w-none rounded-none border-0 bg-base-200' ,
            ) }
            onBlur     = { event => { held.current = event.currentTarget.contains( event.relatedTarget ) ; } }
            onFocus    = { () => { held.current = true ; } }
            onKeyDown  = { onKeyDown }
            ref        = { root }
            // biome-ignore lint/a11y/noNoninteractiveTabindex: the viewer answers to the keyboard — images, zoom — so it has to take the focus
            tabIndex  = { 0 }
        >
            { toolbar === 'top' && bar }

            {/* Always there, for what is shown not to be mounted again when the panel opens. */}
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden @3xl:flex-row">
                <div
                    className       = { cn(
                        'relative min-h-0 min-w-0 flex-1 select-none overflow-hidden' ,
                        zoomed ? 'touch-none' : 'touch-pan-y' ,
                        canZoom && zoomed && ( moving ? 'cursor-grabbing' : 'cursor-grab' ) ,
                    ) }
                    onPointerCancel = { onPointerEnd }
                    onPointerDown   = { onPointerDown }
                    onPointerMove   = { onPointerMove }
                    onPointerUp     = { onPointerEnd }
                    ref             = { setStage }
                >
                    { hasCustom && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            { custom }
                        </div>
                    ) }

                    { !hasCustom && item && !broken && (
                        <>
                            { !loaded && <div aria-hidden="true" className="skeleton absolute inset-4 rounded-box" /> }

                            {/* biome-ignore lint/performance/noImgElement: the host's own address and copies, measured and moved by hand — not for next/image to rewrite. */}
                            <img
                                alt       = { item.alt ?? item.title ?? '' }
                                className = { cn(
                                    'absolute top-0 left-0 max-w-none origin-top-left' ,
                                    smooth && !moving && 'transition-transform duration-150 ease-out motion-reduce:transition-none' ,
                                    !loaded && 'invisible' ,
                                ) }
                                decoding  = "async"
                                draggable = { false }
                                height    = { fitted ? Math.round( fitted.height ) : undefined }
                                key       = { src }
                                onError   = { () => setFailed( src ) }
                                onLoad    = { event => settle( event.currentTarget ) }
                                ref       = { image }
                                sizes     = { item.sizes ?? DEFAULT_SIZES }
                                src       = { src }
                                srcSet    = { item.srcSet }
                                style     = { fitted ? { transform : `translate3d(${ x }px, ${ placed.y }px, 0) scale(${ zoom })` } : undefined }
                                width     = { fitted ? Math.round( fitted.width ) : undefined }
                            />
                        </>
                    ) }

                    { !hasCustom && broken && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted" role="alert">
                            <MdBrokenImage aria-hidden="true" size="3rem" />
                            <span className="text-sm">{ labels.failed ?? 'This image could not be read.' }</span>
                        </div>
                    ) }

                    { onSides && (
                        <>
                            <Button
                                className = "absolute top-1/2 left-2 -translate-y-1/2 bg-base-100/80"
                                disabled  = { !hasPrevious }
                                icon      = { MdChevronLeft }
                                onClick   = { previous }
                                shape     = "circle"
                                title     = { labels.previous ?? 'Previous image' }
                            />
                            <Button
                                className = "absolute top-1/2 right-2 -translate-y-1/2 bg-base-100/80"
                                disabled  = { !hasNext }
                                icon      = { MdChevronRight }
                                onClick   = { next }
                                shape     = "circle"
                                title     = { labels.next ?? 'Next image' }
                            />
                        </>
                    ) }
                </div>

                { aside && (
                    <div className="flex min-h-0 flex-1 flex-col border-t border-base-300 bg-base-100 @3xl:w-80 @3xl:flex-none @3xl:border-t-0 @3xl:border-l">
                        { aside }
                    </div>
                ) }
            </div>

            { footer }

            { !footer && caption && item?.caption && (
                <div className="border-t border-base-300 bg-base-100 px-3 py-2 text-sm text-base-content/80">
                    { item.caption }
                </div>
            ) }

            { toolbar === 'bottom' && bar }
        </section>
    ) ;

    return fullscreen && dialog ? createPortal( node , dialog ) : node ;
} ;

ImageViewer.displayName = 'ImageViewer' ;

export default ImageViewer ;
