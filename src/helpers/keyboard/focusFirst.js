/**
 * Gives the focus to the first element of a node that takes it, and leaves the
 * page where it is : a plain `focus()` scrolls it to show the element.
 *
 * @module helpers/keyboard/focusFirst
 *
 * @param {?Element} node
 * @returns {boolean} Whether there was one.
 *
 * @example
 * ```js
 * focusFirst( bubble ) ; // its first link, button or field
 * ```
 */

/** What takes the focus with the Tab key. */
export const FOCUSABLE =
[
    'a[href]' ,
    'button:not([disabled])' ,
    'input:not([disabled])' ,
    'select:not([disabled])' ,
    'textarea:not([disabled])' ,
    '[contenteditable]:not([contenteditable="false"])' ,
    '[tabindex]:not([tabindex="-1"])' ,
]
.join( ',' ) ;

const focusFirst = node =>
{
    const target = node?.querySelector( FOCUSABLE ) ;

    target?.focus( { preventScroll : true } ) ;

    return !!target ;
} ;

export default focusFirst ;
