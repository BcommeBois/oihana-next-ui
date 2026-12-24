/**
 * The sort of a table once the header of a column is pressed : the same column
 * turns around, another one opens in its own direction.
 *
 * A column opens from the largest value down, as a reader of figures expects.
 * Name in `ascending` the ones that read from the smallest up : a name, a due date.
 *
 * @module helpers/sort/nextSort
 *
 * @param {?{ ascending : boolean , column : string }} sort - The current sort.
 * @param {string}   column - The column pressed.
 * @param {Object}   [options]
 * @param {string[]} [options.ascending=[]] - The columns that open from the smallest value up.
 * @returns {{ ascending : boolean , column : string }}
 *
 * @example
 * ```js
 * const [ value , setValue ] = useShallowParam( 'sort' , '-total' ) ;
 *
 * const sort = parseSort( value , { columns : [ 'name' , 'total' ] , fallback : '-total' } ) ;
 *
 * const onSort = column => setValue( formatSort( nextSort( sort , column , { ascending : [ 'name' ] } ) ) ) ;
 * ```
 */
const nextSort = ( sort , column , { ascending = [] } = {} ) => (
{
    ascending : sort?.column === column ? !sort.ascending : ascending.includes( column ) ,
    column ,
} ) ;

export default nextSort ;
