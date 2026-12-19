/**
 * A number of bytes in a larger unit, rounded — what a form shows in a field
 * « size in MB ».
 *
 * @module core/numbers/toByteUnit
 *
 * @param {number} bytes - A finite number, zero or more.
 * @param {number} unit  - The bytes of the unit, one of {@link module:core/numbers/byteUnits}.
 * @param {Object} [options]
 * @param {number} [options.decimals=1] - The decimals kept.
 *
 * @returns {?number} `null` when `bytes` is not a finite number at least `0`, or `unit` not a positive number.
 *
 * @example
 * ```js
 * import toByteUnit     from 'oihana-next-ui/core/numbers/toByteUnit' ;
 * import { BYTE_UNITS } from 'oihana-next-ui/core/numbers/byteUnits' ;
 *
 * toByteUnit( 1_572_864 , BYTE_UNITS.MB ) ;                    // 1.5
 * toByteUnit( 10_000_000_000 , BYTE_UNITS.GB , { decimals : 0 } ) ; // 9
 * ```
 */
const toByteUnit = ( bytes , unit , { decimals = 1 } = {} ) =>
{
    if ( !Number.isFinite( bytes ) || bytes < 0 || !Number.isFinite( unit ) || unit <= 0 )
    {
        return null ;
    }

    const scale = 10 ** ( Number.isInteger( decimals ) && decimals > 0 ? decimals : 0 ) ;

    return Math.round( ( bytes / unit ) * scale ) / scale ;
} ;

export default toByteUnit ;
