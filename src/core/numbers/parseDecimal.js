/**
 * A decimal written by a person : digits, a sign, one dot or one comma.
 *
 * @type {RegExp}
 */
const DECIMAL = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/ ;

/**
 * A number typed by a person : a finite number as it is, or a string written
 * with a dot or a comma — `'1,5'` and `' 1.5 '` both give `1.5`.
 *
 * The whole string must be the number, written in plain digits : `'12 MB'`,
 * `'1,5,0'`, `'1e3'` or `'0x10'` give `null`.
 *
 * @module core/numbers/parseDecimal
 *
 * @param {*} value
 * @returns {?number} `null` for an empty string or anything that is not a number.
 *
 * @example
 * ```js
 * import parseDecimal from 'oihana-next-ui/core/numbers/parseDecimal' ;
 *
 * parseDecimal( '2,5' ) ; // 2.5
 * parseDecimal( 3 ) ;     // 3
 * parseDecimal( '' ) ;    // null
 * parseDecimal( '2 Go' ) ; // null
 * ```
 */
const parseDecimal = value =>
{
    if ( typeof value === 'number' )
    {
        return Number.isFinite( value ) ? value : null ;
    }

    if ( typeof value !== 'string' )
    {
        return null ;
    }

    const text = value.trim() ;

    if ( !DECIMAL.test( text ) )
    {
        return null ;
    }

    return Number( text.replace( ',' , '.' ) ) ;
} ;

export default parseDecimal ;
