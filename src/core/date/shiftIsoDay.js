/**
 * The shape of a day written `YYYY-MM-DD`.
 *
 * @type {RegExp}
 */
const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/ ;

/**
 * A day written `YYYY-MM-DD`, moved by a number of days and / or months.
 *
 * The count runs in UTC, on the day alone : no hour, so no daylight-saving
 * change can turn « the next day » into the same day or the day after next.
 *
 * Months are added before days. A day beyond the end of the month reached rolls
 * over, as `Date` does : `2026-01-31` plus one month gives `2026-03-03` — to
 * walk from month to month, start from the 1ˢᵗ.
 *
 * @module core/date/shiftIsoDay
 *
 * @param {string} day - A real day, `YYYY-MM-DD`.
 * @param {Object} [shift]
 * @param {number} [shift.days=0]   - Whole days, negative to go back.
 * @param {number} [shift.months=0] - Whole months, negative to go back.
 *
 * @returns {string} The day reached, `YYYY-MM-DD` ; `''` when `day` is not a real day or a shift is not a whole number.
 *
 * @example
 * ```js
 * import shiftIsoDay from 'oihana-next-ui/core/date/shiftIsoDay' ;
 *
 * shiftIsoDay( '2026-12-31' , { days : 1 } ) ;    // '2027-01-01'
 * shiftIsoDay( '2026-03-01' , { days : -1 } ) ;   // '2026-02-28'
 * shiftIsoDay( '2026-12-01' , { months : -11 } ) ; // '2026-01-01'
 * shiftIsoDay( '2026-02-30' , { days : 1 } ) ;    // '' — no such day
 * ```
 */
const shiftIsoDay = ( day , { days = 0 , months = 0 } = {} ) =>
{
    const match = typeof day === 'string' ? ISO_DAY.exec( day ) : null ;

    if ( !match || !Number.isInteger( days ) || !Number.isInteger( months ) )
    {
        return '' ;
    }

    const year  = Number( match[ 1 ] ) ;
    const month = Number( match[ 2 ] ) - 1 ;
    const date  = Number( match[ 3 ] ) ;

    const start = new Date( Date.UTC( year , month , date ) ) ;

    if ( start.getUTCFullYear() !== year || start.getUTCMonth() !== month || start.getUTCDate() !== date )
    {
        return '' ;
    }

    return new Date( Date.UTC( year , month + months , date + days ) ).toISOString().slice( 0 , 10 ) ;
} ;

export default shiftIsoDay ;
