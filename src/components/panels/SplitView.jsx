'use client' ;

import { useId , useLayoutEffect , useRef , useState } from 'react' ;

import
{
    MdChevronLeft  as LeftIcon ,
    MdChevronRight as RightIcon ,
    MdExpandLess   as UpIcon ,
    MdExpandMore   as DownIcon ,
}
from 'react-icons/md' ;

import cn from '../../themes/helpers/cn' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import splitSize from '../../helpers/gestures/splitSize' ;

import usePointerDrag from '../../hooks/usePointerDrag' ;
import useStoredValue from '../../hooks/useStoredValue' ;
import useValue       from '../../hooks/useValue' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;
import useScaledBreakpoint     from '../../themes/hooks/useScaledBreakpoint' ;

import { MD } from '../../themes/enums/breakpoints' ;

export const HORIZONTAL = 'horizontal' ;
export const VERTICAL   = 'vertical' ;

/** How far a key moves the separator, in percent, alone and with `Shift`. */
const STEP     = 2 ;
const BIG_STEP = 10 ;

/** The classes from which the two zones are split. Whole literals : Tailwind reads the source. */
const SPLIT =
{
    none :
    {
        bar        : 'block' ,
        end        : 'grow basis-0' ,
        folded     : 'hidden' ,
        horizontal : { end : 'min-w-(--split-min-end)' , root : 'flex-row' , start : 'min-w-(--split-min-start)' } ,
        start      : 'grow-0 shrink basis-(--split-size)' ,
        vertical   : { end : 'min-h-(--split-min-end)' , start : 'min-h-(--split-min-start)' } ,
    } ,
    sm :
    {
        bar        : 'hidden sm:block' ,
        end        : 'sm:grow sm:basis-0' ,
        folded     : 'sm:hidden' ,
        horizontal : { end : 'sm:min-w-(--split-min-end)' , root : 'sm:flex-row' , start : 'sm:min-w-(--split-min-start)' } ,
        start      : 'sm:grow-0 sm:shrink sm:basis-(--split-size)' ,
        vertical   : { end : 'sm:min-h-(--split-min-end)' , start : 'sm:min-h-(--split-min-start)' } ,
    } ,
    md :
    {
        bar        : 'hidden md:block' ,
        end        : 'md:grow md:basis-0' ,
        folded     : 'md:hidden' ,
        horizontal : { end : 'md:min-w-(--split-min-end)' , root : 'md:flex-row' , start : 'md:min-w-(--split-min-start)' } ,
        start      : 'md:grow-0 md:shrink md:basis-(--split-size)' ,
        vertical   : { end : 'md:min-h-(--split-min-end)' , start : 'md:min-h-(--split-min-start)' } ,
    } ,
    lg :
    {
        bar        : 'hidden lg:block' ,
        end        : 'lg:grow lg:basis-0' ,
        folded     : 'lg:hidden' ,
        horizontal : { end : 'lg:min-w-(--split-min-end)' , root : 'lg:flex-row' , start : 'lg:min-w-(--split-min-start)' } ,
        start      : 'lg:grow-0 lg:shrink lg:basis-(--split-size)' ,
        vertical   : { end : 'lg:min-h-(--split-min-end)' , start : 'lg:min-h-(--split-min-start)' } ,
    } ,
    xl :
    {
        bar        : 'hidden xl:block' ,
        end        : 'xl:grow xl:basis-0' ,
        folded     : 'xl:hidden' ,
        horizontal : { end : 'xl:min-w-(--split-min-end)' , root : 'xl:flex-row' , start : 'xl:min-w-(--split-min-start)' } ,
        start      : 'xl:grow-0 xl:shrink xl:basis-(--split-size)' ,
        vertical   : { end : 'xl:min-h-(--split-min-end)' , start : 'xl:min-h-(--split-min-start)' } ,
    } ,
    '2xl' :
    {
        bar        : 'hidden 2xl:block' ,
        end        : '2xl:grow 2xl:basis-0' ,
        folded     : '2xl:hidden' ,
        horizontal : { end : '2xl:min-w-(--split-min-end)' , root : '2xl:flex-row' , start : '2xl:min-w-(--split-min-start)' } ,
        start      : '2xl:grow-0 2xl:shrink 2xl:basis-(--split-size)' ,
        vertical   : { end : '2xl:min-h-(--split-min-end)' , start : '2xl:min-h-(--split-min-start)' } ,
    } ,
} ;

/** The thickness of the bar : folded, it is no wider than the button it holds. */
const BAR        = { horizontal : 'w-3 pointer-coarse:w-6' , vertical : 'h-3 pointer-coarse:h-6' } ;
const FOLDED_BAR = { horizontal : 'w-6 pointer-coarse:w-9' , vertical : 'h-6 pointer-coarse:h-9' } ;

/** The slide of the first zone, folded and unfolded. The bar takes its new thickness meanwhile (`duration-250`). */
const SLIDE = { duration : 250 , easing : 'cubic-bezier( 0.4 , 0 , 0.2 , 1 )' , fill : 'forwards' } ;

/** What a device may have kept under `storageKey`. */
const isKept = stored => Number.isFinite( stored?.size ) && typeof stored.collapsed === 'boolean' ;

/**
 * Two zones and a separator the reader moves : a list and its record, a map and
 * its places, a text and its preview.
 *
 * Under `breakpoint` the zones follow each other, without a separator. From it on
 * the separator is dragged with a mouse or a finger, and moved with the arrows
 * (`Shift` : further), `Home` and `End`. A double click gives `defaultSize` back.
 *
 * Side by side, the taller zone gives the height. One above the other, the root
 * needs a height : `className="md:h-96"`.
 *
 * For a column of a fixed width that becomes a drawer on a phone, see `SplitPanel` ;
 * for a panel over the page, `SidePanel`.
 *
 * @module components/panels/SplitView
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - The first zone slides when it is folded and unfolded. Never under `prefers-reduced-motion`.
 * @param {string|null} [props.breakpoint='md'] - From where the zones are split : `sm`, `md`, `lg`, `xl`, `2xl`. `null` splits them on every screen.
 * @param {string} [props.className] - Classes of the root.
 * @param {boolean} [props.collapsed] - Whether the first zone is folded (controlled).
 * @param {boolean} [props.collapsible=false] - Lets the first zone be folded, with a button on the separator or `Enter`. Its content stays mounted.
 * @param {string} [props.collapseLabel] - The name of the button that folds. Defaults to the i18n `collapse` key read at `path`.
 * @param {boolean} [props.defaultCollapsed=false] - Whether the first zone starts folded.
 * @param {number} [props.defaultSize=50] - The first size of the first zone, in percent.
 * @param {React.ReactNode} props.end - The second zone.
 * @param {string} [props.endClassName] - Classes of the second zone.
 * @param {string} [props.expandLabel] - The name of the button that unfolds. Defaults to the i18n `expand` key.
 * @param {string} [props.label] - The name of the separator. Defaults to the i18n `separator` key.
 * @param {number} [props.minEnd=120] - The least size of the second zone, in pixels.
 * @param {number} [props.minStart=120] - The least size of the first zone, in pixels. It wins when both do not fit.
 * @param {Function} [props.onChange] - `( size ) => void`, once the separator is released or moved by a key.
 * @param {Function} [props.onCollapsedChange] - `( collapsed ) => void`.
 * @param {'horizontal'|'vertical'} [props.orientation='horizontal'] - Side by side, or one above the other.
 * @param {string} [props.path='components.splitView'] - i18n path of the labels.
 * @param {number} [props.size] - The size of the first zone, in percent (controlled).
 * @param {React.ReactNode} props.start - The first zone.
 * @param {string} [props.startClassName] - Classes of the first zone.
 * @param {string} [props.storageKey] - Keeps the size, and the fold, on the device under this key. `size` and `collapsed` win over it.
 *
 * @example
 * ```jsx
 * <SplitView
 *     defaultSize = { 35 }
 *     end         = { <Record id={ id } /> }
 *     minStart    = { 220 }
 *     start       = { <List onSelect={ setId } /> }
 *     storageKey  = "customers.split"
 * />
 * ```
 */
const SplitView =
({
    animate = true ,
    breakpoint = MD ,
    className ,
    collapsed : collapsedFromProps ,
    collapsible = false ,
    collapseLabel ,
    defaultCollapsed = false ,
    defaultSize = 50 ,
    end ,
    endClassName ,
    expandLabel ,
    label ,
    minEnd = 120 ,
    minStart = 120 ,
    onChange ,
    onCollapsedChange ,
    orientation = HORIZONTAL ,
    path = 'components.splitView' ,
    size : sizeFromProps ,
    start ,
    startClassName ,
    storageKey ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const startId = useId() ;
    const rootRef = useRef( null ) ;

    const [ kept , keep ] = useStoredValue( storageKey ?? null , null , { accept : isKept , cookie : false } ) ;

    const [ ownSize , setSize , sizeControlled ] = useValue( defaultSize , sizeFromProps , onChange ) ;
    const [ ownFold , setFold , foldControlled ] = useValue( defaultCollapsed , collapsedFromProps , onCollapsedChange ) ;

    const size   = sizeControlled ? ownSize : kept?.size ?? ownSize ;
    const folded = collapsible && ( foldControlled ? ownFold : kept?.collapsed ?? ownFold ) ;

    // Under it the zones follow each other. Larger texts need it wider.
    const step = useScaledBreakpoint( breakpoint === null ? null : SPLIT[ breakpoint ] ? breakpoint : MD ) ;

    const vertical = orientation === VERTICAL ;
    const split    = SPLIT[ step ] ?? SPLIT.none ;
    const side     = vertical ? VERTICAL : HORIZONTAL ;
    const axis     = split[ side ] ;

    const resize = next =>
    {
        if ( next === null || next === size )
        {
            return ;
        }

        setSize( next ) ;
        keep( { collapsed : folded , size : next } ) ;
    } ;

    const reduced = usePrefersReducedMotion() ;
    const sliding = animate && !reduced ;

    const [ asked  , setAsked  ] = useState( false ) ;
    const [ moving , setMoving ] = useState( false ) ;
    const [ seen   , setSeen   ] = useState( folded ) ;

    if ( seen !== folded )
    {
        // While rendering, so that the zone is never painted at its new place first. What the device
        // kept is read after the first render : it is no gesture, and does not slide.
        setSeen( folded ) ;
        setMoving( sliding && ( asked || foldControlled ) ) ;
    }

    /** How much of the zone is out, from 0 to 1, when a slide is taken back on its way. */
    const outRef = useRef( null ) ;

    // The zone keeps its size and slides out of the root, which clips it : its content does not wrap again
    // at each frame. The root goes meanwhile from its height with the zone to its height without it.
    useLayoutEffect( () =>
    {
        if ( !moving )
        {
            return ;
        }

        const root = rootRef.current ;
        const zone = root?.children[ 0 ] ;

        const { height : barHeight = 0 } = root?.children[ 1 ].getBoundingClientRect() ?? {} ;

        // Under the breakpoint there is no bar, and nothing folds.
        if ( !zone?.animate || barHeight === 0 )
        {
            setMoving( false ) ;
            return ;
        }

        const { height , width } = zone.getBoundingClientRect() ;

        const length = vertical ? height : width ;
        const open   = root.getBoundingClientRect().height ;

        zone.style.display = 'none' ;

        const closed = root.getBoundingClientRect().height ;

        zone.style.display = '' ;

        const from = outRef.current ?? ( folded ? 0 : 1 ) ;
        const to   = folded ? 1 : 0 ;

        const held   = { flex : `0 0 ${ length }px` , [ vertical ? 'minHeight' : 'minWidth' ] : '0px' } ;
        const zoneAt = out => ( { ...held , [ vertical ? 'marginTop' : 'marginInlineStart' ] : `${ -length * out }px` } ) ;
        const rootAt = out => ( { height : `${ open + ( closed - open ) * out }px` } ) ;

        const slide = zone.animate( [ zoneAt( from ) , zoneAt( to ) ] , SLIDE ) ;
        const grow  = root.animate( [ rootAt( from ) , rootAt( to ) ] , SLIDE ) ;

        slide.onfinish = () =>
        {
            outRef.current = null ;
            setMoving( false ) ;
        } ;

        return () =>
        {
            if ( slide.playState === 'running' )
            {
                outRef.current = from + ( to - from ) * ( slide.effect.getComputedTiming().progress ?? 0 ) ;
            }

            slide.cancel() ;
            grow.cancel() ;
        } ;
    }
    , [ folded , moving , vertical ] ) ;

    const fold = next =>
    {
        setAsked( true ) ;
        setFold( next ) ;
        keep( { collapsed : next , size } ) ;
    } ;

    /** What is on screen, in pixels : a least size may hold the zone away from `size`. */
    const measure = () =>
    {
        const [ first , bar , second ] = [ ...rootRef.current.children ].map( node =>
        {
            const { height , width } = node.getBoundingClientRect() ;

            return vertical ? height : width ;
        } ) ;

        return {
            origin : first ,
            room   : { bar , minEnd , minStart , total : first + bar + second } ,
            sign   : !vertical && getComputedStyle( rootRef.current ).direction === 'rtl' ? -1 : 1 ,
        } ;
    } ;

    const paint = value => rootRef.current?.style.setProperty( '--split-size' , `${ value }%` ) ;

    const sizeAt = ( { dx , dy , payload : { origin , room , sign } } ) => splitSize( origin + ( vertical ? dy : dx ) * sign , room ) ;

    // The page is not rendered while the separator moves : only the variable is written.
    const drag = usePointerDrag
    ({
        cursor    : vertical ? 'row-resize' : 'col-resize' ,
        longPress : 0 ,
        onCancel  : () => paint( size ) ,
        onEnd     : context =>
        {
            // Back first : a parent that refuses the new size renders nothing.
            paint( size ) ;

            if ( context.dx !== 0 || context.dy !== 0 )
            {
                resize( sizeAt( context ) ) ;
            }
        } ,
        onMove : context => paint( sizeAt( context ) ?? size ) ,
    }) ;

    const press = event =>
    {
        if ( folded || moving )
        {
            return ;
        }

        // The pointer stays the separator's, even over a map or a frame.
        event.currentTarget.setPointerCapture?.( event.pointerId ) ;

        drag.start( event , measure() ) ;
    } ;

    const reset = () => ( folded ? fold( false ) : resize( defaultSize ) ) ;

    const onKeyDown = event =>
    {
        const { key , shiftKey } = event ;

        if ( key === 'Enter' && collapsible )
        {
            event.preventDefault() ;
            fold( !folded ) ;
            return ;
        }

        const less = vertical ? 'ArrowUp'   : 'ArrowLeft' ;
        const more = vertical ? 'ArrowDown' : 'ArrowRight' ;

        if ( folded || moving || ![ less , more , 'Home' , 'End' ].includes( key ) )
        {
            return ;
        }

        event.preventDefault() ;

        const { origin , room , sign } = measure() ;

        const step = ( shiftKey ? BIG_STEP : STEP ) / 100 * room.total * sign ;

        const targets = { End : room.total , Home : 0 , [ less ] : origin - step , [ more ] : origin + step } ;

        resize( splitSize( targets[ key ] , room ) ) ;
    } ;

    const foldLabel = folded ? expandLabel ?? labels.expand ?? 'Unfold the first area' : collapseLabel ?? labels.collapse ?? 'Fold the first area' ;

    const FoldIcon = vertical ? ( folded ? DownIcon : UpIcon ) : ( folded ? RightIcon : LeftIcon ) ;

    return (
        <div
            className = { cn( 'flex flex-col' , axis.root , className , moving && 'overflow-clip' ) }
            ref       = { rootRef }
            style     = { { '--split-min-end' : `${ minEnd }px` , '--split-min-start' : `${ minStart }px` , '--split-size' : `${ size }%` } }
        >
            <div className={ cn( 'overflow-auto' , split.start , axis.start , startClassName , moving ? 'overflow-hidden' : folded && split.folded ) } id={ startId }>
                { start }
            </div>

            <div className={ cn( 'group relative z-1 shrink-0' , split.bar , ( folded ? FOLDED_BAR : BAR )[ side ] , moving && 'transition-[width,height] duration-250' ) }>
                { /* biome-ignore lint/a11y/useSemanticElements: an `<hr>` cannot be moved. */ }
                <div
                    aria-controls    = { startId }
                    aria-label       = { label ?? labels.separator ?? 'Separator between the two areas' }
                    aria-orientation = { vertical ? 'horizontal' : 'vertical' }
                    aria-valuemax    = { 100 }
                    aria-valuemin    = { 0 }
                    aria-valuenow    = { folded ? 0 : Math.round( size ) }
                    className        = { cn
                    (
                        'absolute inset-0 flex touch-none items-center justify-center rounded-field focus-visible:outline-2 focus-visible:outline-primary' ,
                        !folded && ( vertical ? 'cursor-row-resize' : 'cursor-col-resize' ) ,
                    ) }
                    onDoubleClick    = { reset }
                    onKeyDown        = { onKeyDown }
                    onPointerDown    = { press }
                    role             = "separator"
                    tabIndex         = { 0 }
                >
                    { !folded && (
                        <span
                            aria-hidden
                            className = { cn
                            (
                                'absolute bg-base-content/20 transition-colors group-hover:bg-primary' ,
                                vertical ? 'inset-x-0 h-px' : 'inset-y-0 w-px' ,
                                drag.isDragging && 'bg-primary' ,
                            ) }
                        />
                    ) }
                    { !collapsible && (
                        <span
                            aria-hidden
                            className = { cn
                            (
                                'relative rounded-full bg-base-content/40 transition-colors group-hover:bg-primary' ,
                                vertical ? 'h-1 w-8' : 'h-8 w-1' ,
                                drag.isDragging && 'bg-primary' ,
                            ) }
                        />
                    ) }
                </div>

                { collapsible && (
                    <button
                        aria-controls = { startId }
                        aria-label    = { foldLabel }
                        className     = { cn
                        (
                            'absolute top-1/2 left-1/2 flex size-6 -translate-1/2 cursor-pointer items-center justify-center rounded-full border border-base-content/20 contrasted:border-base-content/60 bg-base-100 pointer-coarse:size-9' ,
                            'hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary' ,
                        ) }
                        onClick       = { () => fold( !folded ) }
                        title         = { foldLabel }
                        type          = "button"
                    >
                        <FoldIcon aria-hidden className="size-4 rtl:rotate-180" />
                    </button>
                ) }
            </div>

            <div className={ cn( 'overflow-auto' , split.end , axis.end , endClassName , moving && 'overflow-hidden' ) }>
                { end }
            </div>
        </div>
    ) ;
} ;

SplitView.displayName = 'SplitView' ;

export default SplitView ;
