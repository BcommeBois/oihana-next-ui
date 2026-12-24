import DESCENDING_PREFIX from './descendingPrefix' ;

/**
 * What a table is sorted on.
 *
 * @typedef  {Object} Sort
 * @property {boolean} ascending - From the smallest value up.
 * @property {string}  column    - The column it is sorted on.
 */

/**
 * @param {*} value
 * @returns {?Sort}
 */
const read = value =>
{
    if ( typeof value !== 'string' )
    {
        return null ;
    }

    const ascending = !value.startsWith( DESCENDING_PREFIX ) ;

    const column = ascending ? value : value.slice( DESCENDING_PREFIX.length ) ;

    return column ? { ascending , column } : null ;
} ;

/**
 * Reads the sort of a table written as one value : `name` from the smallest up,
 * `-total` from the largest down. It is what {@link module:helpers/sort/formatSort} writes.
 *
 * An address can hold anything : name the `columns` of the table, and any other
 * one gives the `fallback`. Works on the server too, on `searchParams.sort`.
 *
 * @module helpers/sort/parseSort
 *
 * @param {*}        value
 * @param {Object}   [options]
 * @param {string[]} [options.columns]  - The columns that sort. All of them without it.
 * @param {string}   [options.fallback] - The sort of a value that is empty or unknown, written the same way.
 * @returns {?Sort} `null` when neither the value nor the fallback names a column.
 *
 * @example
 * ```js
 * parseSort( '-total' ) ; // { ascending : false , column : 'total' }
 * parseSort( 'secret' , { columns : [ 'name' , 'total' ] , fallback : '-total' } ) ; // { ascending : false , column : 'total' }
 * ```
 */
const parseSort = ( value , { columns , fallback } = {} ) =>
{
    const sort = read( value ) ;

    const known = sort && ( !columns || columns.includes( sort.column ) ) ;

    return known ? sort : read( fallback ) ;
} ;

export default parseSort ;
