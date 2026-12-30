import resolveRefElement from '../react/resolveRefElement' ;

/** A panel may bear the class of the frame, and not scroll. */
const scrolls = element => [ 'auto' , 'scroll' ].includes( getComputedStyle( element ).overflowY ) ;

/**
 * What scrolls : the element given, the frame of the application, or the page.
 *
 * @module helpers/scroll/getScroller
 *
 * @param {React.RefObject<HTMLElement>|HTMLElement} [scrollRef]
 * @param {string} [scrollClassName] - Class of the frame of the application.
 * @returns {Element}
 *
 * @example
 * ```js
 * getScroller( null , 'drawer-content' ).scrollTop ;
 * ```
 */
const getScroller = ( scrollRef , scrollClassName ) => resolveRefElement( scrollRef )
    ?? Array.from( document.querySelectorAll( `.${ scrollClassName }` ) ).find( scrolls )
    ?? document.scrollingElement ;

export default getScroller ;
