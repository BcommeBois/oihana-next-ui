import resolveRefElement from '../react/resolveRefElement' ;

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
    ?? document.querySelector( `.${ scrollClassName }` )
    ?? document.scrollingElement ;

export default getScroller ;
