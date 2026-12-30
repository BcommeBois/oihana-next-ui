'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import useI18n from '../../contexts/locale/useI18n' ;

import getScroller from '../../helpers/scroll/getScroller' ;
import foldText    from '../../helpers/strings/foldText' ;

import { SCROLL_CONTAINER_CLASS } from '../../hooks/useResetScroll' ;

import useSections from '../../hooks/useSections' ;

import cn from '../../themes/helpers/cn' ;

export const LEFT  = 'left' ;
export const RIGHT = 'right' ;

/** The keys rest that long, in milliseconds, before a part that is missing is asked for. */
const PAUSE = 300 ;

/** The least room a written mark takes, in pixels. */
const LINE = 14 ;

/** One graduation out of that many is longer. */
const MAJOR = 5 ;

/** A label is a letter, or as short as one, up to that many characters. */
const SHORT = 2 ;

const NO_LOCALE = {} ;

const NONE = [] ;

/** What each side changes. The bubble opens over the list. */
const SIDES =
{
    [ LEFT  ] : { bubble : 'left-full ml-2'  , slot : 'justify-start' } ,
    [ RIGHT ] : { bubble : 'right-full mr-2' , slot : 'justify-end'   } ,
} ;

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
 * is written, and the others are dots : a slide reaches them all.
 *
 * With the keyboard, it is one stop : the arrows go from a mark to the next, Home and End
 * to the first and the last, a letter to the mark that starts with it. Enter goes on in
 * the list.
 *
 * ### A list that comes in pieces
 *
 * A mark whose part is not in the page calls `onJump( mark )`, once the finger is lifted
 * or the keys rest. Load the part : the rail goes there as soon as it is drawn, unless the
 * reader scrolls first. Without `onJump`, nothing happens.
 *
 * It says nothing of its place : `className` holds it, beside the frame that scrolls, or
 * `sticky` with a height in a page that does.
 *
 * {@link module:helpers/lists/groupByLetter} and {@link module:helpers/lists/groupByMonth}
 * make the marks, and the groups under them.
 *
 * @module components/lists/IndexRail
 *
 * @param {Object} props
 * @param {string} [props.className] - Its place, and its height.
 * @param {IndexMark[]} props.items - The marks, in the order of the list.
 * @param {string} [props.label] - Its name, for a screen reader. The one of `path` by default, « Go to ».
 * @param {number} [props.offset] - Height of the bar that covers the top of the list, in pixels. See {@link module:hooks/useSections}.
 * @param {( mark : IndexMark ) => (void|Promise<*>)} [props.onJump] - Asks for a part that is not in the page. A promise that fails gives it up.
 * @param {string} [props.path='components.indexRail'] - i18n path of the name.
 * @param {string} [props.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.scrollRef] - What scrolls.
 * @param {'left'|'right'} [props.side='right'] - The side of the list it is on.
 * @param {boolean} [props.ticks=false] - Draws graduations. The labels are in the bubble only.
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
    items = NONE ,
    label ,
    offset ,
    onJump ,
    path = 'components.indexRail' ,
    scrollClassName = SCROLL_CONTAINER_CLASS ,
    scrollRef ,
    side = RIGHT ,
    ticks = false ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { current , goTo } = useSections( items.map( ( { id } ) => id ) , { offset , scrollClassName , scrollRef } ) ;

    /** The mark under the pointer that is down, and under the mouse that is not. */
    const [ held , setHeld ] = useState( null ) ;
    const [ over , setOver ] = useState( null ) ;

    /** The part that was asked for. */
    const [ pending , setPending ] = useState( null ) ;

    /** One mark out of that many is written. */
    const [ step , setStep ] = useState( 1 ) ;

    /** What holds the marks, once it is there : a list may come after the rail. */
    const [ column , setColumn ] = useState( null ) ;

    const pause = useRef( null ) ;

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
                setStep( Math.max( 1 , Math.ceil( count * LINE / clientHeight ) ) ) ;
            }
        } ) ;

        sizes.observe( column ) ;

        return () => sizes.disconnect() ;
    }
    , [ column , count ] ) ;

    useEffect( () => () => clearTimeout( pause.current ) , [] ) ;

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
                setPending( null ) ;
            }
        } ;

        const giveUp = () =>
        {
            clearTimeout( pause.current ) ;
            setPending( null ) ;
        } ;

        const changes = new MutationObserver( arrive ) ;

        changes.observe( frame , { childList : true , subtree : true } ) ;
        frame.addEventListener( 'touchmove' , giveUp , { passive : true } ) ;
        frame.addEventListener( 'wheel'     , giveUp , { passive : true } ) ;

        return () =>
        {
            changes.disconnect() ;
            frame.removeEventListener( 'touchmove' , giveUp ) ;
            frame.removeEventListener( 'wheel'     , giveUp ) ;
        } ;
    }
    , [ goTo , pending , scrollClassName , scrollRef ] ) ;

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

    const rank = held ?? [ rankOf( pending ) , rankOf( current ) , first ].find( isOpen ) ;

    const scrollTo = next => goTo( items[ next ].id , { focus : false , instant : true } ) ;

    /** Asks for a part that is not in the page. */
    const ask = async mark =>
    {
        try
        {
            await onJump( mark ) ;
        }
        catch
        {
            setPending( before => before === mark.id ? null : before ) ;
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

        const mark = items[ next ] ;

        setPending( mark.id ) ;

        if ( delay > 0 )
        {
            pause.current = setTimeout( () => ask( mark ) , delay ) ;
        }
        else
        {
            ask( mark ) ;
        }

        return true ;
    } ;

    // ---- the pointer

    const rankAt = ( { clientY } ) =>
    {
        const { height , top } = column.getBoundingClientRect() ;

        const place = height > 0 ? Math.floor( ( clientY - top ) / height * count ) : 0 ;

        return nearest( Math.max( 0 , Math.min( place , last ) ) ) ;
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
        scrollTo( next ) ;
    } ;

    const move = event =>
    {
        const next = rankAt( event ) ;

        if ( held === null )
        {
            setOver( event.pointerType === 'mouse' ? next : null ) ;
        }
        else if ( event.buttons === 0 )
        {
            // Released where nobody heard it.
            setHeld( null ) ;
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
            setHeld( null ) ;
            jump( rankAt( event ) ) ;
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

    const type = letter =>
    {
        const wanted = foldText( letter ) ;

        for ( let far = 1 ; far <= count ; far++ )
        {
            const next = ( rank + far ) % count ;

            if ( isOpen( next ) && foldText( items[ next ].label ).startsWith( wanted ) && jump( next , PAUSE ) )
            {
                return ;
            }
        }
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
                if ( key.length !== 1 || key === ' ' )
                {
                    return ;
                }

                type( key ) ;
            }
        }

        event.preventDefault() ;
    } ;

    // ---- the marks

    const { bubble , slot } = SIDES[ side ] ?? SIDES[ RIGHT ] ;

    // Letters are of any width : one under the other, they read better by their middle.
    const align = !ticks && items.every( ( { label : text } ) => text.length <= SHORT ) ? 'justify-center' : slot ;

    // The last one is written : those just before it would touch it.
    const isWritten = place => !ticks && ( place === last || ( place % step === 0 && last - place >= step ) ) ;

    const drawMark = ( place , { disabled , label : text } ) =>
    {
        const isCurrent = place === rank ;

        if ( isWritten( place ) )
        {
            return (
                <span
                    className =
                    { cn
                    (
                        'rounded-sm px-1 py-px text-xs leading-none whitespace-nowrap' ,
                        isCurrent ? 'bg-primary font-semibold text-primary-content' : disabled ? 'text-base-content/35' : 'text-base-content/70' ,
                    ) }
                >
                    { text }
                </span>
            ) ;
        }

        return (
            <span
                className =
                { cn
                (
                    'mx-1 rounded-full' ,
                    ticks ? 'h-0.5' : 'h-1' ,
                    isCurrent               ? 'w-5 bg-primary'
                        : !ticks            ? 'w-1 bg-base-content/50'
                        : place % MAJOR === 0 ? 'w-4 bg-base-content/60'
                        :                     'w-2 bg-base-content/40' ,
                ) }
            />
        ) ;
    } ;

    const drawBubble = place =>
    {
        const { hint , label : text } = items[ place ] ;

        const pointed = place === ( held ?? over ) ;

        // A mouse that passes over a letter already reads it.
        const useful = held !== null || hint !== undefined || !isWritten( place ) ;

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
                    bubble ,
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
            onLostPointerCapture = { () => setHeld( null ) }
            onPointerCancel      = { () => setHeld( null ) }
            onPointerDown        = { press }
            onPointerLeave       = { () => setOver( null ) }
            onPointerMove        = { move }
            onPointerUp          = { release }
            role                 = "slider"
            tabIndex             = { 0 }
        >
            <div aria-hidden className={ cn( 'flex min-h-0 flex-col' , pending !== null && 'motion-safe:animate-pulse' ) } ref={ setColumn }>
                { items.map( ( item , place ) => (
                    <div className={ cn( 'relative flex min-h-0 items-center' , ticks ? 'h-2' : 'h-6' , align ) } key={ item.id }>
                        { drawMark( place , item ) }
                        { drawBubble( place ) }
                    </div>
                ) ) }
            </div>
        </div>
    ) ;
} ;

IndexRail.displayName = 'IndexRail' ;

export default IndexRail ;
