import isShown from './isShown' ;

const CLOSED = 'details:not([open])' ;

/**
 * Opens each closed `<details>` around an element, as the browser does for a link.
 *
 * @module helpers/scroll/reveal
 *
 * @param {?Element} element
 * @returns {boolean} Whether the element is drawn now.
 *
 * @example
 * ```js
 * reveal( document.getElementById( 'usage' ) ) && scrollToUsage() ;
 * ```
 */
const reveal = element =>
{
    if ( !element || isShown( element ) )
    {
        return Boolean( element ) ;
    }

    for ( let block = element.closest( CLOSED ) ; block ; block = block.closest( CLOSED ) )
    {
        block.open = true ;
    }

    return isShown( element ) ;
} ;

export default reveal ;
