'use client' ;

import { useCallback , useEffect , useState } from 'react' ;

import resolveRefElement    from '../helpers/react/resolveRefElement' ;
import prefersReducedMotion from '../themes/helpers/prefersReducedMotion' ;

import { SCROLL_CONTAINER_CLASS } from './useResetScroll' ;

/** How far down a page is far, in heights of what scrolls. */
export const FAR = 1.5 ;

/** @returns {Element} What scrolls : the one given, the frame of the application, or the page. */
const frameOf = ( scrollRef , scrollClassName ) => resolveRefElement( scrollRef )
    ?? document.querySelector( `.${ scrollClassName }` )
    ?? document.scrollingElement ;

/**
 * Gives the focus to an element that may not take it by itself, a title or a frame.
 * What this needs is taken away once the focus leaves.
 *
 * @param {?HTMLElement} element
 * @returns {boolean} Whether it has taken it.
 */
const focusOn = element =>
{
    if ( !element )
    {
        return false ;
    }

    if ( element.tabIndex < 0 && !element.hasAttribute( 'tabindex' ) )
    {
        const { outline } = element.style ;

        element.style.outline = 'none' ;
        element.tabIndex      = -1 ;

        element.addEventListener( 'blur' , () =>
        {
            element.style.outline = outline ;
            element.removeAttribute( 'tabindex' ) ;
        }
        , { once : true } ) ;
    }

    element.focus( { preventScroll : true } ) ;

    return document.activeElement === element ;
} ;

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
        const frame = frameOf( scrollRef , scrollClassName ) ;

        const measure = () =>
        {
            const { clientHeight , scrollHeight , scrollTop } = frame ;

            const limit = clientHeight * distance ;

            setFar( scrollTop > limit ) ;
            setLong( scrollHeight - clientHeight > limit ) ;
        } ;

        // The page itself says that it scrolls on the document.
        const source = frame === document.scrollingElement ? document : frame ;

        measure() ;
        source.addEventListener( 'scroll' , measure , { passive : true } ) ;

        const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver( measure ) ;

        // The height of a content is the one of its parts, which come and go.
        const watch = () =>
        {
            sizes.disconnect() ;
            [ frame , ...frame.children ].forEach( element => { sizes.observe( element ) ; } ) ;
        } ;

        const parts = sizes && new MutationObserver( watch ) ;

        if ( sizes )
        {
            watch() ;
            parts.observe( frame , { childList : true } ) ;
        }

        return () =>
        {
            source.removeEventListener( 'scroll' , measure ) ;
            parts?.disconnect() ;
            sizes?.disconnect() ;
        } ;
    }
    , [ distance , scrollClassName , scrollRef ] ) ;

    const scrollToTop = useCallback( focusRef =>
    {
        const frame = frameOf( scrollRef , scrollClassName ) ;

        const surface = frame === document.scrollingElement ? document.body : frame ;

        // A title may be hidden, and then refuses the focus.
        focusOn( resolveRefElement( focusRef ) ) || focusOn( surface.querySelector( 'h1' ) ) || focusOn( surface ) ;

        // `auto` would follow a `scroll-smooth` of the frame.
        frame.scrollTo( { behavior : prefersReducedMotion() ? 'instant' : 'smooth' , top : 0 } ) ;
    }
    , [ scrollClassName , scrollRef ] ) ;

    return { isFar , isLong , scrollToTop } ;
} ;

export default useFarFromTop ;
