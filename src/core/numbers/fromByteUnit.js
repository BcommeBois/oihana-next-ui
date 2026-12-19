import parseDecimal from './parseDecimal' ;

/**
 * A size typed in a larger unit, as a whole number of bytes — what a form
 * sends from a field « size in MB ». A string may use a comma.
 *
 * @module core/numbers/fromByteUnit
 *
 * @param {number|string} value - Zero or more.
 * @param {number}        unit  - The bytes of the unit, one of {@link module:core/numbers/byteUnits}.
 *
 * @returns {?number} `null` when `value` is not a number at least `0` (see {@link module:core/numbers/parseDecimal}), or `unit` not a positive number.
 *
 * @example
 * ```js
 * import fromByteUnit   from 'oihana-next-ui/core/numbers/fromByteUnit' ;
 * import { BYTE_UNITS } from 'oihana-next-ui/core/numbers/byteUnits' ;
 *
 * fromByteUnit( '1,5' , BYTE_UNITS.MB ) ; // 1572864
 * fromByteUnit( 2 , BYTE_UNITS.GB ) ;     // 2147483648
 * fromByteUnit( '-1' , BYTE_UNITS.MB ) ;  // null
 * ```
 */
const fromByteUnit = ( value , unit ) =>
{
    const number = parseDecimal( value ) ;

    if ( number === null || number < 0 || !Number.isFinite( unit ) || unit <= 0 )
    {
        return null ;
    }

    return Math.round( number * unit ) ;
} ;

export default fromByteUnit ;
