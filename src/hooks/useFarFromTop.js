'use client' ;

import { useCallback , useEffect , useState } from 'react' ;

import resolveRefElement from '../helpers/react/resolveRefElement' ;
import focusWithoutTrace from '../helpers/scroll/focusWithoutTrace' ;
import followScroller    from '../helpers/scroll/followScroller' ;
import getScroller       from '../helpers/scroll/getScroller' ;

import prefersReducedMotion from '../themes/helpers/prefersReducedMotion' ;

import { SCROLL_CONTAINER_CLASS } from './useResetScroll' ;

/** How far down a page is far, in heights of what scrolls. */
export const FAR = 1.5 ;

/**
 * Says whether the reader is far from the top of a long page, and takes them back there.
 *
 * It draws again when an answer changes, not at each scroll. It also follows the
 * height of the content : a list that gets shorter is no longer long.
 *
 * `scrollToTop()` brings the focus along, on the main title of the page : the
 * keyboard goes on from there, and a screen reader says where it is. The page
 * jumps for a reader who asked for less motion.
 *
 * @module hooks/useFarFromTop
 *
 * @param {Object} [options]
 * @param {number} [options.distance=1.5] - How far down is far, in heights of what scrolls.
 * @param {string} [options.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [options.scrollRef] - What scrolls.
 *
 * @returns {{ isFar : boolean , isLong : boolean , scrollToTop : ( focusRef? : React.RefObject<HTMLElement>|HTMLElement ) => void }}
 * `isLong` says whether one can go far. `scrollToTop` takes what receives the focus : the first `h1` by default, or what scrolls.
 *
 * @example
 * ```jsx
 * const { isFar , scrollToTop } = useFarFromTop( { distance : 2 } ) ;
 *
 * return isFar && <button onClick={ () => scrollToTop() } type="button">Back to top</button> ;
 * ```
 */
const useFarFromTop = ( { distance = FAR , scrollClassName = SCROLL_CONTAINER_CLASS , scrollRef } = {} ) =>
{
    const [ isFar  , setFar  ] = useState( false ) ;
    const [ isLong , setLong ] = useState( false ) ;

    useEffect( () =>
    {
        const find = () => getScroller( scrollRef , scrollClassName ) ;

        const measure = () =>
        {
            const { clientHeight , scrollHeight , scrollTop } = find() ;

            const limit = clientHeight * distance ;

            setFar( scrollTop > limit ) ;
            setLong( scrollHeight - clientHeight > limit ) ;
        } ;

        measure() ;

        return followScroller( find , measure ) ;
    }
    , [ distance , scrollClassName , scrollRef ] ) ;

    const scrollToTop = useCallback( focusRef =>
    {
        const frame = getScroller( scrollRef , scrollClassName ) ;

        const surface = frame === document.scrollingElement ? document.body : frame ;

        // A title may be hidden, and then refuses the focus.
        focusWithoutTrace( resolveRefElement( focusRef ) ) || focusWithoutTrace( surface.querySelector( 'h1' ) ) || focusWithoutTrace( surface ) ;

        // `auto` would follow a `scroll-smooth` of the frame.
        frame.scrollTo( { behavior : prefersReducedMotion() ? 'instant' : 'smooth' , top : 0 } ) ;
    }
    , [ scrollClassName , scrollRef ] ) ;

    return { isFar , isLong , scrollToTop } ;
} ;

export default useFarFromTop ;
