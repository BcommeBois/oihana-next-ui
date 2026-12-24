import DESCENDING_PREFIX from './descendingPrefix' ;

/**
 * Writes the sort of a table as one value, for an address or a request : `name`
 * from the smallest up, `-total` from the largest down.
 *
 * @module helpers/sort/formatSort
 *
 * @param {?Object}  [sort]
 * @param {boolean}  [sort.ascending=true] - From the smallest value up.
 * @param {string}   [sort.column]         - The column it is sorted on.
 * @returns {string} `''` without a column.
 *
 * @example
 * ```js
 * formatSort( { ascending : false , column : 'total' } ) ; // '-total'
 * ```
 */
const formatSort = ( sort ) =>
{
    const { ascending = true , column } = sort ?? {} ;

    if ( !column )
    {
        return '' ;
    }

    return ascending ? column : `${ DESCENDING_PREFIX }${ column }` ;
} ;

export default formatSort ;
