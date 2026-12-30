'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

import focusWithoutTrace from '../helpers/scroll/focusWithoutTrace' ;
import followScroller    from '../helpers/scroll/followScroller' ;
import getScroller       from '../helpers/scroll/getScroller' ;
import reveal            from '../helpers/scroll/reveal' ;

import { NEAR , placeSection , readSection } from '../helpers/scroll/sectionPlaces' ;

import prefersReducedMotion from '../themes/helpers/prefersReducedMotion' ;

import { SCROLL_CONTAINER_CLASS } from './useResetScroll' ;

/** Without a scroll for that long, in milliseconds, the page has arrived. */
const SETTLED = 150 ;

/**
 * Says which part of a page is being read, and goes to another one.
 *
 * The part being read is the last one whose start has reached the top, under the bar
 * that stays there. At the end of the page, it is the last one. A part chosen with
 * `goTo` stays the current one until the reader scrolls : a short one near the end
 * cannot reach the top.
 *
 * It draws again when the part changes, not at each scroll.
 *
 * ⚠️ Give the `id` of a group, not of a title that stays at the top while its group
 * goes by (`sticky`) : such a title does not say where its group starts.
 *
 * ⚠️ What scrolls is looked for at first, then when the window changes size. When it is
 * drawn later, or replaced, hold it in a state and give the element rather than a `ref`.
 *
 * @module hooks/useSections
 *
 * @param {string[]} [ids] - The `id` of each part, in the order of the page. One that is not in the page is passed over.
 * @param {Object} [options]
 * @param {number} [options.gap=0] - Room left over a part, in pixels.
 * @param {number} [options.offset] - Height of the bar that covers the top, in pixels. By default the one of a first child that stays at the top of what scrolls. A `scroll-margin-top` on a part, with the `scroll-padding-top` of what scrolls, counts when it is higher.
 * @param {string} [options.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [options.scrollRef] - What scrolls.
 *
 * @returns {{ current : ?string , goTo : ( id : string , options? : { focus? : boolean , instant? : boolean } ) => boolean }}
 * `current` is `null` before the first part. `goTo` gives the focus to the part unless `focus` is `false`, opens a closed `<details>` around it, jumps with `instant` or
 * for a reader who asked for less motion, and answers `false` when the part is not in the page.
 *
 * @example
 * ```jsx
 * const { current , goTo } = useSections( [ 'spring' , 'summer' ] ) ;
 *
 * return <button aria-pressed={ current === 'summer' } onClick={ () => goTo( 'summer' ) } type="button">Summer</button> ;
 * ```
 */
const useSections = ( ids , { gap = 0 , offset , scrollClassName = SCROLL_CONTAINER_CLASS , scrollRef } = {} ) =>
{
    const [ current , setCurrent ] = useState( null ) ;

    /** The part that was chosen, kept while the page goes there and until the reader scrolls. */
    const chosen = useRef( null ) ;

    // An `id` has no space. A list written in place is a new one at each draw.
    const names = ids?.join( ' ' ) ?? '' ;

    const read = useCallback( () =>
    {
        setCurrent( readSection( names.split( ' ' ) , getScroller( scrollRef , scrollClassName ) , { gap , offset } ) ) ;
    }
    , [ gap , names , offset , scrollClassName , scrollRef ] ) ;

    /** Waits for the page to arrive. */
    const wait = useCallback( () =>
    {
        const held = chosen.current ;

        clearTimeout( held.timer ) ;

        held.timer = setTimeout( () =>
        {
            held.moving = false ;

            // The reader has scrolled in the meantime.
            if ( Math.abs( getScroller( scrollRef , scrollClassName ).scrollTop - held.top ) > NEAR )
            {
                chosen.current = null ;
                read() ;
            }
        }
        , SETTLED ) ;
    }
    , [ read , scrollClassName , scrollRef ] ) ;

    useEffect( () =>
    {
        const measure = event =>
        {
            const scrolled = event?.type === 'scroll' ;

            if ( chosen.current?.moving && scrolled )
            {
                wait() ;
                return ;
            }

            // The reader has scrolled, or the part has left the page.
            if ( scrolled || ( chosen.current && !document.getElementById( chosen.current.id ) ) )
            {
                clearTimeout( chosen.current?.timer ) ;
                chosen.current = null ;
            }

            if ( !chosen.current )
            {
                read() ;
            }
        } ;

        measure() ;

        const stop = followScroller( () => getScroller( scrollRef , scrollClassName ) , measure , { deep : true } ) ;

        return () =>
        {
            stop() ;
            clearTimeout( chosen.current?.timer ) ;
            chosen.current = null ;
        } ;
    }
    , [ read , scrollClassName , scrollRef , wait ] ) ;

    const goTo = useCallback( ( id , { focus = true , instant = false } = {} ) =>
    {
        const frame = getScroller( scrollRef , scrollClassName ) ;

        reveal( document.getElementById( id ) ) ;

        const place = placeSection( id , frame , { gap , offset } ) ;

        if ( !place )
        {
            return false ;
        }

        clearTimeout( chosen.current?.timer ) ;
        chosen.current = { id , moving : true , top : place.top } ;

        setCurrent( id ) ;
        wait() ;

        if ( focus )
        {
            focusWithoutTrace( place.element ) ;
        }

        // `auto` would follow a `scroll-smooth` of the frame.
        frame.scrollTo( { behavior : instant || prefersReducedMotion() ? 'instant' : 'smooth' , top : place.top } ) ;

        return true ;
    }
    , [ gap , offset , scrollClassName , scrollRef , wait ] ) ;

    return { current , goTo } ;
} ;

export default useSections ;
