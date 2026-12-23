/**
 * Whether the value of a criterion filters nothing : absent, `''`, `false`, an
 * empty list, or an object whose every part is empty (`{ from : null , to : null }`).
 *
 * `0` is a value : « up to 0 » is a real bound.
 *
 * @module helpers/filters/isEmptyFilterValue
 *
 * @param {*} value
 * @returns {boolean}
 *
 * @example
 * ```js
 * isEmptyFilterValue( [] ) ;                                 // true
 * isEmptyFilterValue( { from : null , to : null } ) ;        // true
 * isEmptyFilterValue( { price : { min : 0 , max : null } } ) ; // false
 * ```
 */
const isEmptyFilterValue = value =>
{
    if ( value === null || value === undefined || value === '' || value === false )
    {
        return true ;
    }

    if ( Array.isArray( value ) )
    {
        return value.length === 0 ;
    }

    return typeof value === 'object' && Object.values( value ).every( isEmptyFilterValue ) ;
} ;

export default isEmptyFilterValue ;
