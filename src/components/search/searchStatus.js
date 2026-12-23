import format from 'vegas-js-core/src/strings/fastformat' ;

/**
 * What a search found, in words : for a screen reader, and on the screen when
 * there is nothing.
 *
 * @module components/search/searchStatus
 *
 * @param {Object} labels
 * @param {string} labels.count    - `{0}` is the number of results.
 * @param {string} labels.countOne
 * @param {string} labels.empty    - `{0}` is what was typed.
 * @param {string} query
 * @param {number} count
 * @returns {string} Empty while nothing is searched.
 *
 * @example
 * ```js
 * searchStatus( { count : '{0} pages' , countOne : 'One page' , empty : 'Nothing for “{0}”' } , 'photo' , 3 ) ; // '3 pages'
 * ```
 */
const searchStatus = ( { count : several , countOne , empty } , query , count ) =>
{
    const text = String( query ?? '' ).trim() ;

    if ( text === '' )
    {
        return '' ;
    }

    if ( count === 0 )
    {
        return format( empty , text ) ;
    }

    return count === 1 ? countOne : format( several , count ) ;
} ;

export default searchStatus ;
