/**
 * Whether something is scrolled down between an element and the surface that
 * holds it : pulling down there scrolls back up first.
 *
 * @module helpers/gestures/isScrolledDown
 *
 * @param {?Element} element - Where the finger is.
 * @param {?Element} surface - Where the search ends, itself included.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isScrolledDown( event.target , dialog ) ;
 * ```
 */
const isScrolledDown = ( element , surface ) =>
{
    for ( let node = element ; node ; node = node.parentElement )
    {
        if ( node.scrollTop > 0 )
        {
            return true ;
        }

        if ( node === surface )
        {
            return false ;
        }
    }

    return false ;
} ;

export default isScrolledDown ;
