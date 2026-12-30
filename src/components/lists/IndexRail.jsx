'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

import useI18n from '../../contexts/locale/useI18n' ;

import getScroller from '../../helpers/scroll/getScroller' ;
import foldText    from '../../helpers/strings/foldText' ;

import { SCROLL_CONTAINER_CLASS } from '../../hooks/useResetScroll' ;

import useSections from '../../hooks/useSections' ;

import cn                   from '../../themes/helpers/cn' ;
import prefersReducedMotion from '../../themes/helpers/prefersReducedMotion' ;

export const LEFT  = 'left' ;
export const RIGHT = 'right' ;

export const DOT  = 'dot' ;
export const LINE = 'line' ;
export const NONE = 'none' ;

/** The keys rest that long, in milliseconds, before a part that is missing is asked for. */
const PAUSE = 300 ;

/** The least room a written mark takes, in pixels. */
const ROOM = 14 ;

/** One graduation out of that many is longer. */
const MAJOR = 5 ;

/** A label is a letter, or as short as one, up to that many characters. */
const SHORT = 2 ;

/** What says that the reader uses the list. */
const BEGINNINGS = [ 'keydown' , 'pointerdown' , 'touchmove' , 'wheel' ] ;

/** What scrolls the page from the rail, which has other keys. */
const PAGING = [ ' ' , 'PageDown' , 'PageUp' ] ;

/** With `Ctrl` or `Cmd`, these scroll it too. */
const EDGES = /^(Arrow|End|Home)/ ;

const NO_LOCALE = {} ;

const NO_ITEMS = [] ;

/** What each side changes. The bubble opens over the list, further from the letters of a wave. */
const SIDES =
{
    [ LEFT  ] : { bubble : 'left-full ml-2'  , far : 'left-full ml-10'  , origin : 'origin-left'  , slot : 'justify-start rtl:justify-end' , way :  1 } ,
    [ RIGHT ] : { bubble : 'right-full mr-2' , far : 'right-full mr-10' , origin : 'origin-right' , slot : 'justify-end rtl:justify-start' , way : -1 } ,
} ;

/** The mark of the part being read : its ground, and what is written on it. */
const COLORS =
{
    accent    : { ground : 'bg-accent'    , ink : 'text-accent-content'    } ,
    error     : { ground : 'bg-error'     , ink : 'text-error-content'     } ,
    info      : { ground : 'bg-info'      , ink : 'text-info-content'      } ,
    neutral   : { ground : 'bg-neutral'   , ink : 'text-neutral-content'   } ,
    primary   : { ground : 'bg-primary'   , ink : 'text-primary-content'   } ,
    secondary : { ground : 'bg-secondary' , ink : 'text-secondary-content' } ,
    success   : { ground : 'bg-success'   , ink : 'text-success-content'   } ,
    warning   : { ground : 'bg-warning'   , ink : 'text-warning-content'   } ,
} ;

const SEPARATORS =
{
    [ DOT  ] : 'size-1 bg-base-content/40 forced-colors:bg-[CanvasText]' ,
    [ LINE ] : 'h-px w-2 bg-base-content/50 forced-colors:bg-[CanvasText]' ,
} ;

/** High contrast takes the grounds away : the current mark keeps one. */
const CONTRAST_GROUND = 'forced-color-adjust-none forced-colors:bg-[Highlight]' ;
const CONTRAST_INK    = 'forced-color-adjust-none forced-colors:text-[HighlightText]' ;

/** A wave : how many marks it takes on each side, and how much the one under the pointer grows. */
const REACH  = 4 ;
const GROWTH = 0.9 ;

/** How far a wave pushes a mark towards the list, in pixels. A finger hides more than a mouse. */
const PUSH       = 22 ;
const PUSH_TOUCH = 44 ;

/**
 * @typedef {Object} IndexMark
 * @property {string} id - The `id` of the part of the list, on its group rather than on a title that stays at the top.
 * @property {string} label - What is written : a letter, a month.
 * @property {string} [hint] - What the bubble and a screen reader say, when the label is short : « March 2026 ».
 * @property {boolean} [disabled] - There is nothing under it : it is passed over.
 */

/**
 * A rail of marks beside a long list, letters, dates or graduations, to go through it fast.
 *
 * A press goes to a mark. Slid along the rail, a finger or the mouse scrolls the list,
 * and a bubble says where it is. The mark of the part being read is always shown.
 *
 * It takes the height it is given. When its marks do not all fit, one out of two or three
 * is written, and a slide reaches the others too. `separator` draws a dot or a line in
 * their place.
 *
 * `wave` makes the marks grow under the mouse or the finger. It does nothing for a reader
 * who asked for less motion.
 *
 * With the keyboard, it is one stop : the arrows go from a mark to the next, Home and End
 * to the first and the last, a letter to the mark that starts with it. Enter goes on in
 * the list.
 *
 * ### A list that comes in pieces
 *
 * A mark whose part is not in the page calls `onJump( mark )`, once the finger is lifted
 * or the keys rest. Load the part : the rail goes there as soon as it is drawn, unless the
 * reader scrolls or uses the list first. Without `onJump`, nothing happens. When the part
 * cannot come, return a promise that fails : the rail would go on waiting.
 *
 * ### Around it
 *
 * It says nothing of its place : `className` holds it, beside the frame that scrolls, or
 * `sticky` with a height in a page that does. The pointer, the keys and `tabIndex` are its own.
 *
 * A frame that is drawn after the rail, or that is replaced, is not seen through a `ref`.
 * Hold it in a state, and give the element : `scrollRef={ frame }`, with `ref={ setFrame }`.
 *
 * {@link module:helpers/lists/groupByLetter} and {@link module:helpers/lists/groupByMonth}
 * make the marks, and the groups under them. With two lists in a page, give each its `prefix`.
 *
 * @module components/lists/IndexRail
 *
 * @param {Object} props
 * @param {string} [props.className] - Its place, and its height.
 * @param {'accent'|'error'|'info'|'neutral'|'primary'|'secondary'|'success'|'warning'} [props.color='primary'] - The colour of the mark of the part being read.
 * @param {IndexMark[]} props.items - The marks, in the order of the list.
 * @param {string} [props.label] - Its name, for a screen reader. The one of `path` by default, « Go to ».
 * @param {number} [props.offset] - Height of the bar that covers the top of the list, in pixels. See {@link module:hooks/useSections}.
 * @param {( mark : IndexMark ) => (void|Promise<*>)} [props.onJump] - Asks for a part that is not in the page. A promise that fails gives it up : return one when the part may never come.
 * @param {string} [props.path='components.indexRail'] - i18n path of the name.
 * @param {string} [props.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.scrollRef] - What scrolls.
 * @param {'dot'|'line'|'none'} [props.separator='none'] - What is drawn in the place of a mark that is not written. Not with `ticks`.
 * @param {'left'|'right'} [props.side='right'] - The side of the list it is on.
 * @param {boolean} [props.ticks=false] - Draws graduations. The labels are in the bubble only.
 * @param {boolean} [props.track=false] - Draws a soft ground behind the marks.
 * @param {boolean} [props.wave=false] - The marks grow under the pointer. Not with `ticks`.
 *
 * @returns {?React.ReactElement}
 *
 * @example
 * ```jsx
 * const frame  = useRef( null ) ;
 * const groups = groupByLetter( people , { read : ( { name } ) => name } ) ;
 *
 * <div className="flex h-96">
 *     <div className="flex-1 overflow-y-auto" ref={ frame }>
 *         { groups.filter( ( { disabled } ) => !disabled ).map( ( { entries , id , label } ) => (
 *             <div aria-label={ label } id={ id } key={ id } role="group">…</div>
 *         ) ) }
 *     </div>
 *     <IndexRail items={ groups } scrollRef={ frame } />
 * </div>
 * ```
 */
const IndexRail =
({
    className ,
    color = 'primary' ,
    items = NO_ITEMS ,
    label ,
    offset ,
    onJump ,
    path = 'components.indexRail' ,
    scrollClassName = SCROLL_CONTAINER_CLASS ,
    scrollRef ,
    separator = NONE ,
    side = RIGHT ,
    ticks = false ,
    track = false ,
    wave = false ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { current , goTo } = useSections( items.filter( ( { disabled } ) => !disabled ).map( ( { id } ) => id ) , { offset , scrollClassName , scrollRef } ) ;

    /** The mark under the pointer that is down, and under the mouse that is not. */
    const [ held , setHeld ] = useState( null ) ;
    const [ over , setOver ] = useState( null ) ;

    /** Where a wave is, counted in marks, and how far it pushes them. */
    const [ crest , setCrest ] = useState( null ) ;

    /** The part that was asked for. */
    const [ pending , setPending ] = useState( null ) ;

    /** One mark out of that many is written. */
    const [ step , setStep ] = useState( 1 ) ;

    /** What holds the marks, once it is there : a list may come after the rail. */
    const [ column , setColumn ] = useState( null ) ;

    const pause = useRef( null ) ;

    /** The number of the last request : one that fails late does not give up the next. */
    const request = useRef( 0 ) ;

    const count = items.length ;
    const last  = count - 1 ;

    useEffect( () =>
    {
        if ( !column || typeof ResizeObserver === 'undefined' )
        {
            return ;
        }

        const sizes = new ResizeObserver( () =>
        {
            const { clientHeight } = column ;

            if ( clientHeight > 0 )
            {
                setStep( Math.max( 1 , Math.ceil( count * ROOM / clientHeight ) ) ) ;
            }
        } ) ;

        sizes.observe( column ) ;

        return () => sizes.disconnect() ;
    }
    , [ column , count ] ) ;

    useEffect( () => () => clearTimeout( pause.current ) , [] ) ;

    // A list that is emptied takes the marks away, and no one hears the pointer leave.
    const hold = useCallback( element =>
    {
        setColumn( element ) ;

        if ( !element )
        {
            setHeld( null ) ;
            setOver( null ) ;
            setCrest( null ) ;
        }
    }
    , [] ) ;

    // An empty list may be on its way : one that comes without the part does not have it.
    const isLost = pending !== null && count > 0 && !items.some( ( { disabled , id } ) => id === pending && !disabled ) ;

    useEffect( () =>
    {
        if ( isLost )
        {
            clearTimeout( pause.current ) ;
            setPending( null ) ;
        }
    }
    , [ isLost ] ) ;

    // Goes to the part that was asked for as it comes, unless the reader has scrolled.
    useEffect( () =>
    {
        if ( pending === null )
        {
            return ;
        }

        const frame = getScroller( scrollRef , scrollClassName ) ;

        const arrive = () =>
        {
            if ( goTo( pending , { focus : false , instant : true } ) )
            {
                clearTimeout( pause.current ) ;
                setPending( null ) ;
            }
        } ;

        const giveUp = ( { altKey , ctrlKey , key , metaKey , target , type } ) =>
        {
            const scrolls = type === 'wheel' || PAGING.includes( key ) || ( ( altKey || ctrlKey || metaKey ) && EDGES.test( key ) ) ;

            // In a page that scrolls, the rail is in the frame : its own keys and fingers ask for a part.
            if ( !scrolls && column?.parentElement?.contains( target ) )
            {
                return ;
            }

            clearTimeout( pause.current ) ;
            setPending( null ) ;
        } ;

        const changes = new MutationObserver( arrive ) ;

        changes.observe( frame , { childList : true , subtree : true } ) ;

        for ( const type of BEGINNINGS )
        {
            frame.addEventListener( type , giveUp , { passive : true } ) ;
        }

        // It may have come before anyone looked.
        arrive() ;

        return () =>
        {
            changes.disconnect() ;

            for ( const type of BEGINNINGS )
            {
                frame.removeEventListener( type , giveUp ) ;
            }
        } ;
    }
    , [ column , goTo , pending , scrollClassName , scrollRef ] ) ;

    const isOpen = rank => rank >= 0 && rank <= last && !items[ rank ].disabled ;

    /** The nearest mark with something under it. */
    const nearest = rank =>
    {
        for ( let far = 0 ; far <= last ; far++ )
        {
            if ( isOpen( rank + far ) )
            {
                return rank + far ;
            }

            if ( isOpen( rank - far ) )
            {
                return rank - far ;
            }
        }

        return -1 ;
    } ;

    const first = nearest( 0 ) ;

    // Nothing under any mark.
    if ( first < 0 )
    {
        return null ;
    }

    const rankOf = id => items.findIndex( item => item.id === id ) ;

    // A list that gets shorter under the finger may have lost the one it holds.
    const rank = [ held ?? -1 , rankOf( pending ) , rankOf( current ) , first ].find( isOpen ) ;

    const scrollTo = next => goTo( items[ next ].id , { focus : false , instant : true } ) ;

    /** Asks for a part that is not in the page. */
    const ask = async ( mark , number ) =>
    {
        try
        {
            await onJump( mark ) ;
        }
        catch
        {
            if ( number === request.current )
            {
                setPending( null ) ;
            }
        }
    } ;

    /** Goes to a mark, or asks for its part. Answers `false` when nothing can be done. */
    const jump = ( next , delay = 0 ) =>
    {
        clearTimeout( pause.current ) ;

        if ( scrollTo( next ) )
        {
            setPending( null ) ;
            return true ;
        }

        if ( !onJump )
        {
            return false ;
        }

        const mark   = items[ next ] ;
        const number = ++request.current ;

        setPending( mark.id ) ;

        if ( delay > 0 )
        {
            pause.current = setTimeout( () => ask( mark , number ) , delay ) ;
        }
        else
        {
            ask( mark , number ) ;
        }

        return true ;
    } ;

    // ---- the pointer

    /** Where the pointer is, counted in marks. */
    const placeAt = ( { clientY } ) =>
    {
        const { height , top } = column.getBoundingClientRect() ;

        return height > 0 ? Math.max( 0 , Math.min( ( clientY - top ) / height * count , count ) ) : 0 ;
    } ;

    const rankAt = event => nearest( Math.min( Math.floor( placeAt( event ) ) , last ) ) ;

    const swell = event =>
    {
        if ( wave && !ticks && !prefersReducedMotion() )
        {
            setCrest( { place : placeAt( event ) , push : event.pointerType === 'mouse' ? PUSH : PUSH_TOUCH } ) ;
        }
    } ;

    const press = event =>
    {
        // With `Ctrl`, a Mac opens a menu, and never says that the button is up.
        if ( event.button !== 0 || event.ctrlKey || !event.isPrimary )
        {
            return ;
        }

        const next = rankAt( event ) ;

        // The pointer stays the rail's, even past its edges.
        event.currentTarget.setPointerCapture?.( event.pointerId ) ;

        clearTimeout( pause.current ) ;
        setPending( null ) ;
        setHeld( next ) ;
        swell( event ) ;
        scrollTo( next ) ;
    } ;

    const move = event =>
    {
        if ( !event.isPrimary )
        {
            return ;
        }

        const next = rankAt( event ) ;

        if ( held !== null || event.pointerType === 'mouse' )
        {
            swell( event ) ;
        }

        if ( held === null || event.buttons === 0 )
        {
            // It may have been released where nobody heard it.
            setHeld( null ) ;
            setOver( event.pointerType === 'mouse' ? next : null ) ;
        }
        else if ( next !== held )
        {
            setHeld( next ) ;
            scrollTo( next ) ;
        }
    } ;

    const release = event =>
    {
        if ( held !== null && event.isPrimary )
        {
            const next    = rankAt( event ) ;
            const isMouse = event.pointerType === 'mouse' ;

            setHeld( null ) ;
            setOver( isMouse ? next : null ) ;
            jump( next ) ;

            if ( !isMouse )
            {
                setCrest( null ) ;
            }
        }
    } ;

    const leave = event =>
    {
        if ( event.isPrimary )
        {
            setCrest( null ) ;
            setOver( null ) ;
        }
    } ;

    /** The pointer is no longer the rail's. */
    const drop = event =>
    {
        if ( event.isPrimary )
        {
            setHeld( null ) ;
        }
    } ;

    // ---- the keyboard

    /** The first mark from there that can be reached, without coming back. */
    const walk = ( from , way ) =>
    {
        for ( let next = from ; next >= 0 && next <= last ; next += way )
        {
            if ( isOpen( next ) && jump( next , PAUSE ) )
            {
                return ;
            }
        }
    } ;

    /** Answers `false` when no mark starts with it. */
    const type = letter =>
    {
        const wanted = foldText( letter ) ;

        // `^` folds to nothing, which every label starts with.
        if ( !wanted )
        {
            return false ;
        }

        for ( let far = 1 ; far <= count ; far++ )
        {
            const next = ( rank + far ) % count ;

            if ( isOpen( next ) && foldText( items[ next ].label ).startsWith( wanted ) && jump( next , PAUSE ) )
            {
                return true ;
            }
        }

        return false ;
    } ;

    const onKeyDown = event =>
    {
        const { altKey , ctrlKey , key , metaKey } = event ;

        if ( altKey || ctrlKey || metaKey )
        {
            return ;
        }

        switch ( key )
        {
            case 'ArrowDown' : walk( rank + 1 , 1 ) ; break ;
            case 'ArrowUp'   : walk( rank - 1 , -1 ) ; break ;
            case 'End'       : walk( last , -1 ) ; break ;
            case 'Home'      : walk( 0 , 1 ) ; break ;
            case 'Enter'     : goTo( items[ rank ].id , { instant : true } ) ; break ;

            default :
            {
                if ( key.length !== 1 || key === ' ' || !type( key ) )
                {
                    return ;
                }
            }
        }

        event.preventDefault() ;
    } ;

    // ---- the marks

    const { bubble , far , origin , slot , way } = SIDES[ side ] ?? SIDES[ RIGHT ] ;

    const { ground , ink } = COLORS[ color ] ?? COLORS.primary ;

    // Letters are of any width : one under the other, they read better by their middle.
    const short = items.every( ( { label : text } ) => text.length <= SHORT ) ;

    /** `wave` may be turned off under the pointer. */
    const swollen = wave && !ticks ? crest : null ;

    /** From 0 to 1, how much a wave lifts a mark. */
    const liftOf = place => swollen === null ? 0 : Math.max( 0 , 1 - Math.abs( place + 0.5 - swollen.place ) / REACH ) ** 2 ;

    const peak = swollen === null ? null : Math.min( Math.floor( swollen.place ) , last ) ;

    /** The mark of the part being read, or one that it covers when they are tight. */
    const isCovered = place => place !== rank && Math.abs( place - rank ) < step ;

    const isWritten = place =>
    {
        if ( ticks )
        {
            return false ;
        }

        // Under a wave, they are counted from the one that is pointed.
        if ( liftOf( place ) > 0 )
        {
            return ( place - peak ) % step === 0 ;
        }

        if ( place === rank )
        {
            return true ;
        }

        // The last one is written : those just before it would touch it.
        return !isCovered( place ) && ( place === last || ( place % step === 0 && last - place >= step ) ) ;
    } ;

    const drawTick = place => (
        <span
            className =
            { cn
            (
                'mx-1 h-0.5 rounded-full' ,
                place === rank          ? [ 'w-5' , ground , CONTRAST_GROUND ]
                : place % MAJOR === 0 ? 'w-4 bg-base-content/60 forced-colors:bg-[CanvasText]'
                :                       'w-2 bg-base-content/40 forced-colors:bg-[CanvasText]' ,
            ) }
        />
    ) ;

    const drawMark = ( place , { disabled , label : text } ) =>
    {
        const lift = liftOf( place ) ;

        const isCurrent = place === rank ;

        const isShown = isWritten( place ) ;

        // Those that are not written keep their width : the rail does not change its own.
        return (
            <>
                <span
                    className =
                    { cn
                    (
                        // A wave pushes it over the list, whose clicks it leaves.
                        'pointer-events-none relative text-xs leading-none whitespace-nowrap motion-safe:transition-[color,scale,translate] motion-safe:duration-150' ,
                        short ? 'px-1' : [ 'px-2' , origin ] ,
                        !isShown                  ? 'invisible'
                        : isCurrent && lift === 0 ? [ ink , CONTRAST_INK ]
                        : disabled                ? 'text-base-content/35'
                        : isCurrent               ? 'text-base-content'
                        :                           'text-base-content/70' ,
                        short && isCurrent && 'font-semibold' ,
                    ) }
                    style = { lift > 0 ? { scale : 1 + GROWTH * lift , translate : `${ way * swollen.push * lift }px` } : undefined }
                >
                    { text }
                </span>
                { !isShown && lift === 0 && !isCovered( place ) && SEPARATORS[ separator ] && (
                    <span className={ cn( 'absolute rounded-full' , !short && 'mx-2' , SEPARATORS[ separator ] ) } />
                ) }
            </>
        ) ;
    } ;

    const drawBubble = place =>
    {
        const { hint , label : text } = items[ place ] ;

        const pointed = place === ( held ?? over ) ;

        // A mouse that passes over a letter already reads it, and a wave makes it large. A press on
        // a letter with nothing under it goes to another one.
        const useful = ( held !== null && held !== peak ) || hint !== undefined || !isWritten( place ) ;

        // The keyboard sees where it is.
        if ( !( pointed && useful ) && place !== rank )
        {
            return null ;
        }

        return (
            <span
                className =
                { cn
                (
                    'pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 rounded-box bg-neutral px-3 py-1.5 font-semibold whitespace-nowrap text-neutral-content shadow-lg' ,
                    held === null ? 'text-sm' : 'text-lg' ,
                    swollen === null ? bubble : far ,
                    !( pointed && useful ) && 'hidden group-focus-visible:block' ,
                ) }
            >
                { hint ?? text }
            </span>
        ) ;
    } ;

    const { hint , label : text } = items[ rank ] ;

    return (
        <div
            { ...rest }
            aria-busy            = { pending !== null || undefined }
            aria-label           = { label ?? labels.label ?? 'Go to' }
            aria-orientation     = "vertical"
            aria-valuemax        = { count }
            aria-valuemin        = { 1 }
            aria-valuenow        = { rank + 1 }
            aria-valuetext       = { hint ?? text }
            className            =
            { cn
            (
                'group flex min-w-7 shrink-0 cursor-pointer touch-none flex-col justify-center rounded-field outline-none select-none pointer-coarse:min-w-11 print:hidden' ,
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary' ,
                className ,
            ) }
            onKeyDown            = { onKeyDown }
            onLostPointerCapture = { drop }
            onPointerCancel      = { event => { leave( event ) ; drop( event ) ; } }
            onPointerDown        = { press }
            onPointerLeave       = { leave }
            onPointerMove        = { move }
            onPointerUp          = { release }
            role                 = "slider"
            tabIndex             = { 0 }
        >
            <div aria-hidden className={ cn( 'relative flex min-h-0 flex-col' , track && 'my-1.5' , pending !== null && 'motion-safe:animate-pulse' ) } ref={ hold }>
                { track && (
                    <span className={ cn( 'absolute -inset-y-1.5 rounded-full bg-base-content/5' , short && !ticks ? 'left-1/2 w-7 -translate-x-1/2' : 'inset-x-0' ) } />
                ) }
                { !ticks && (
                    <span
                        className =
                        { cn
                        (
                            'absolute h-5 -translate-y-1/2 rounded-full motion-safe:transition-[top,opacity] motion-safe:duration-150 motion-safe:ease-out' ,
                            short ? 'left-1/2 w-5 -translate-x-1/2' : 'inset-x-0' ,
                            ground ,
                            CONTRAST_GROUND ,
                            // Its letter has grown. One that is not written leaves it in its place.
                            liftOf( rank ) > 0 && isWritten( rank ) && 'opacity-0' ,
                        ) }
                        style = { { top : `${ ( rank + 0.5 ) / count * 100 }%` } }
                    />
                ) }
                { items.map( ( item , place ) => (
                    <div className={ cn( 'relative flex min-h-0 items-center' , ticks ? 'h-2' : 'h-6' , short && !ticks ? 'justify-center' : slot ) } key={ item.id }>
                        { ticks ? drawTick( place ) : drawMark( place , item ) }
                        { drawBubble( place ) }
                    </div>
                ) ) }
            </div>
        </div>
    ) ;
} ;

IndexRail.displayName = 'IndexRail' ;

export default IndexRail ;
