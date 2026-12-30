import resolveRefElement from '../react/resolveRefElement' ;

/** A panel may bear the class of the frame, and not scroll. */
export const scrolls = element => [ 'auto' , 'scroll' ].includes( getComputedStyle( element ).overflowY ) ;

/** An element given for what scrolls may only do so from a width. One that hides what is too high still scrolls when it is asked. */
const isFrame = element => element === document.scrollingElement || ![ 'clip' , 'visible' ].includes( getComputedStyle( element ).overflowY ) ;

/**
 * What scrolls : the element given, the frame of the application, or the page. An
 * element that lets its content out does not, and what is around it does.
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
const getScroller = ( scrollRef , scrollClassName ) =>
{
    const given = resolveRefElement( scrollRef ) ;

    return given && isFrame( given )
        ? given
        : Array.from( document.querySelectorAll( `.${ scrollClassName }` ) ).find( scrolls ) ?? document.scrollingElement ;
} ;

export default getScroller ;
