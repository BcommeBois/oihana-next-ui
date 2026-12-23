import isEmptyFilterValue from './isEmptyFilterValue' ;
import isSameFilterValue  from './isSameFilterValue' ;

/**
 * The value a criterion emits : `null` when it filters nothing, or when it is
 * back on its default. A caller then has one way to read « cleared ».
 *
 * With a `defaultValue`, an empty value that differs from it is a choice, and
 * is kept : a toggle on by default, turned off, emits `false`.
 *
 * @module helpers/filters/normalizeFilterValue
 *
 * @param {Object} filter - The criterion : its `defaultValue` is read.
 * @param {*}      value  - What its panel gave.
 * @returns {*}
 *
 * @example
 * ```js
 * normalizeFilterValue( {} , { from : null , to : null } ) ;        // null
 * normalizeFilterValue( { defaultValue : 'recent' } , 'recent' ) ;  // null
 * normalizeFilterValue( { defaultValue : true } , false ) ;         // false
 * ```
 */
const normalizeFilterValue = ( { defaultValue } = {} , value ) =>
{
    if ( value === null || value === undefined )
    {
        return null ;
    }

    const cleared = defaultValue === undefined ? isEmptyFilterValue( value ) : isSameFilterValue( value , defaultValue ) ;

    return cleared ? null : value ;
} ;

export default normalizeFilterValue ;
