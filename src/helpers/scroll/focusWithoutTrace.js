/**
 * Gives the focus to an element that may not take it by itself, a title or a frame,
 * without scrolling. What this needs is taken away once the focus leaves.
 *
 * @module helpers/scroll/focusWithoutTrace
 *
 * @param {?HTMLElement} element
 * @returns {boolean} Whether it has taken it : a hidden element refuses.
 *
 * @example
 * ```js
 * focusWithoutTrace( document.querySelector( 'h1' ) ) ;
 * ```
 */
const focusWithoutTrace = element =>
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

export default focusWithoutTrace ;
