/**
 * Gives the focus to an element that may not take it by itself, a title or a frame,
 * without scrolling. What this needs is taken away once the focus leaves.
 *
 * @module helpers/scroll/focusWithoutTrace
 *
 * @param {?HTMLElement} element - Anything else, the event of a click for one, is refused.
 * @returns {boolean} Whether it has taken it : a hidden element refuses.
 *
 * @example
 * ```js
 * focusWithoutTrace( document.querySelector( 'h1' ) ) ;
 * ```
 */
const focusWithoutTrace = element =>
{
    if ( typeof element?.focus !== 'function' )
    {
        return false ;
    }

    const isHelped = element.tabIndex < 0 && !element.hasAttribute( 'tabindex' ) ;

    const { outline } = element.style ;

    const clean = () =>
    {
        element.style.outline = outline ;
        element.removeAttribute( 'tabindex' ) ;
    } ;

    if ( isHelped )
    {
        element.style.outline = 'none' ;
        element.tabIndex      = -1 ;
    }

    element.focus( { preventScroll : true } ) ;

    const isTaken = document.activeElement === element ;

    if ( isHelped && isTaken )
    {
        element.addEventListener( 'blur' , clean , { once : true } ) ;
    }
    else if ( isHelped )
    {
        clean() ;
    }

    return isTaken ;
} ;

export default focusWithoutTrace ;
