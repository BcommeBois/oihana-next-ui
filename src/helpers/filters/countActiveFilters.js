import countFilterChoices from './countFilterChoices' ;

/**
 * How many choices narrow a list, over a whole bar.
 *
 * A criterion that carries `counted : false` is left out : a sort changes the
 * order of the rows and removes none.
 *
 * @module helpers/filters/countActiveFilters
 *
 * @param {Object[]} [filters] - The criteria : `{ value , type , defaultValue , counted }`.
 * @returns {number}
 *
 * @example
 * ```js
 * countActiveFilters(
 * [
 *     { type : 'choices' , value : [ 'draft' , 'sent' ] } ,
 *     { type : 'menu'    , value : 'oldest' , defaultValue : 'recent' , counted : false } ,
 * ] ) ; // 2
 * ```
 */
const countActiveFilters = filters => ( filters ?? [] )
    .filter( filter => filter && filter.counted !== false )
    .reduce( ( total , filter ) => total + countFilterChoices( filter ) , 0 ) ;

export default countActiveFilters ;
