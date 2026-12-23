import { useEffect , useLayoutEffect , useRef } from 'react' ;

/**
 * How far from its place the strip may stop, in pixels : browsers round.
 * @type {number}
 */
const TOLERANCE = 1 ;

/**
 * The slide in the middle of the strip, `null` while it has no width.
 *
 * @param {HTMLElement} node
 * @returns {number|null}
 */
const rankAt = node => ( node.clientWidth > 0 ? Math.round( node.scrollLeft / node.clientWidth ) : null ) ;

/**
 * A strip of slides as wide as itself, that the browser scrolls and snaps : a
 * finger moves it, and so does `current`. The one never fights the other — while
 * the strip goes where it was sent, what it passes over is not reported.
 *
 * It slides to a neighbour and jumps farther : crossing ten images would load
 * them all. Whether it slides at all is the CSS of the strip, `scroll-behavior`.
 *
 * @module components/media/hooks/useSnapStrip
 *
 * @param {Object} options
 * @param {number} options.current - The slide to show.
 * @param {Function} options.onReach - `( rank ) => void`, when the reader scrolls to another one.
 * @param {string} options.signature - Changes with the slides : the strip then goes to its place at once.
 * @returns {{ ref : React.RefObject , onPointerDown : Function , onScroll : Function , onScrollEnd : Function }} For the strip.
 *
 * @example
 * ```jsx
 * const strip = useSnapStrip( { current , onReach : setCurrent , signature : ids.join() } ) ;
 *
 * <div className="flex snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth" { ...strip }>…</div>
 * ```
 */
const useSnapStrip = ( { current , onReach , signature } ) =>
{
    const ref = useRef( null ) ;

    // The place the strip is on its way to.
    const target = useRef( null ) ;

    const last = useRef( { current : null , signature : null } ) ;

    useLayoutEffect( () =>
    {
        const node = ref.current ;

        const { current : from , signature : before } = last.current ;

        last.current = { current , signature } ;

        if ( !node || ( signature === before && target.current === null && rankAt( node ) === current ) )
        {
            return ;
        }

        const left = current * node.clientWidth ;

        if ( Math.abs( node.scrollLeft - left ) <= TOLERANCE )
        {
            target.current = null ;
            return ;
        }

        target.current = current ;

        node.scrollTo( { behavior : signature === before && Math.abs( current - from ) === 1 ? 'auto' : 'instant' , left } ) ;
    }
    , [ current , signature ] ) ;

    // A strip that was hidden, or that changes its width, goes back to its slide.
    useEffect( () =>
    {
        const node = ref.current ;

        if ( !node || typeof ResizeObserver === 'undefined' )
        {
            return ;
        }

        let width = node.clientWidth ;

        const observer = new ResizeObserver( () =>
        {
            if ( node.clientWidth !== width && node.clientWidth > 0 )
            {
                width = node.clientWidth ;
                node.scrollTo( { behavior : 'instant' , left : last.current.current * width } ) ;
            }
        } ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    }
    , [] ) ;

    const free = () =>
    {
        target.current = null ;
    } ;

    const onScroll = event =>
    {
        const node = event.currentTarget ;

        if ( target.current !== null )
        {
            if ( Math.abs( node.scrollLeft - target.current * node.clientWidth ) <= TOLERANCE )
            {
                free() ;
            }

            return ;
        }

        const rank = rankAt( node ) ;

        if ( rank !== null && rank !== current )
        {
            onReach( rank ) ;
        }
    } ;

    return { onPointerDown : free , onScroll , onScrollEnd : free , ref } ;
} ;

export default useSnapStrip ;
