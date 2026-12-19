/**
 * The number of bytes in each binary unit — 1 KB is 1 024 bytes, as file
 * managers and quotas count them.
 *
 * @module core/numbers/byteUnits
 *
 * @example
 * ```js
 * import { BYTE_UNITS } from 'oihana-next-ui/core/numbers/byteUnits' ;
 *
 * toByteUnit( 5_242_880 , BYTE_UNITS.MB ) ; // 5
 * ```
 */
export const BYTE_UNITS = Object.freeze(
{
    KB : 1024 ,
    MB : 1024 ** 2 ,
    GB : 1024 ** 3 ,
    TB : 1024 ** 4 ,
} ) ;
