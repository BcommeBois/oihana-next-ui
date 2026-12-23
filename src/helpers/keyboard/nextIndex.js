/**
 * Where the keyboard goes in a list of one column : the arrows by one, `PageUp`
 * and `PageDown` by a page, `Home` and `End` to its ends. It stops at the ends.
 *
 * @module helpers/keyboard/nextIndex
 *
 * @param {number} index - The row it leaves.
 * @param {string} key - The `key` of the event.
 * @param {number} count - How many rows there are.
 * @param {Object} [options]
 * @param {number} [options.page=10] - The rows of a page.
 * @returns {?number} The row reached, or `null` for a key that does not move.
 *
 * @example
 * ```js
 * nextIndex( 2 , 'ArrowDown' , 5 ) ; // 3
 * nextIndex( 4 , 'ArrowDown' , 5 ) ; // 4
 * nextIndex( 2 , 'Enter' , 5 ) ;     // null
 * ```
 */
const nextIndex = ( index , key , count , { page = 10 } = {} ) =>
{
    if ( count < 1 )
    {
        return null ;
    }

    const last = count - 1 ;

    const targets =
    {
        ArrowDown : index + 1 ,
        ArrowUp   : index - 1 ,
        End       : last ,
        Home      : 0 ,
        PageDown  : index + page ,
        PageUp    : index - page ,
    } ;

    return Object.hasOwn( targets , key ) ? Math.min( Math.max( targets[ key ] , 0 ) , last ) : null ;
} ;

export default nextIndex ;
