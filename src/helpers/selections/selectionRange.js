/**
 * The keys from one key to another, both included, in the order of a list :
 * what **Shift + click** selects.
 *
 * The list is the one ON SCREEN, in its order — a sort or a filter changes
 * which keys lie between the two. Either key missing from the list, the range
 * is just `to` : a click whose anchor scrolled out of the list, or was taken
 * out of it, still selects what was clicked.
 *
 * @module helpers/selections/selectionRange
 *
 * @param {Array<string|number>} keys - The keys of the list, in its order.
 * @param {?(string|number)}     from - The anchor : the last key clicked without Shift.
 * @param {string|number}        to   - The key clicked with Shift.
 * @returns {Array<string|number>}
 *
 * @example
 * ```js
 * selectionRange( [ 'a' , 'b' , 'c' , 'd' ] , 'b' , 'd' ) ; // [ 'b' , 'c' , 'd' ]
 * selectionRange( [ 'a' , 'b' , 'c' , 'd' ] , 'd' , 'b' ) ; // [ 'b' , 'c' , 'd' ]
 * selectionRange( [ 'a' , 'b' , 'c' , 'd' ] , 'x' , 'c' ) ; // [ 'c' ]
 * ```
 */
const selectionRange = ( keys , from , to ) =>
{
    const list = Array.isArray( keys ) ? keys : [] ;

    const end = list.indexOf( to ) ;

    if ( end === -1 )
    {
        return to === undefined || to === null ? [] : [ to ] ;
    }

    const start = from === undefined || from === null ? -1 : list.indexOf( from ) ;

    if ( start === -1 )
    {
        return [ to ] ;
    }

    return start <= end ? list.slice( start , end + 1 ) : list.slice( end , start + 1 ) ;
} ;

export default selectionRange ;
