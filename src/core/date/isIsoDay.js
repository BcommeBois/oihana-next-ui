const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/ ;

/**
 * Whether a value is a real day written `YYYY-MM-DD` : `'2026-02-30'` has the
 * shape but is no day.
 *
 * @module core/date/isIsoDay
 *
 * @param {*} value
 * @returns {boolean}
 *
 * @example
 * ```js
 * import isIsoDay from 'oihana-next-ui/core/date/isIsoDay' ;
 *
 * isIsoDay( '2028-02-29' ) ; // true
 * isIsoDay( '2026-02-29' ) ; // false
 * isIsoDay( '2026-2-1' ) ;   // false
 * ```
 */
const isIsoDay = value =>
{
    const match = typeof value === 'string' ? ISO_DAY.exec( value ) : null ;

    if ( !match )
    {
        return false ;
    }

    const year  = Number( match[ 1 ] ) ;
    const month = Number( match[ 2 ] ) - 1 ;
    const day   = Number( match[ 3 ] ) ;
    const date  = new Date( Date.UTC( year , month , day ) ) ;

    return date.getUTCFullYear() === year && date.getUTCMonth() === month && date.getUTCDate() === day ;
} ;

export default isIsoDay ;
