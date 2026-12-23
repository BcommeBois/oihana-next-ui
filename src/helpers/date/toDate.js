import isDateOnly from './isDateOnly' ;

/**
 * Reads a date from what a value may be : a `Date`, milliseconds or an ISO text.
 *
 * A day alone — `'2026-12-25'` — is that day here, at midnight. `new Date()` reads
 * it in UTC, which is the day before west of Greenwich.
 *
 * @module helpers/date/toDate
 *
 * @param {?(Date|number|string)} value
 * @returns {?Date} `null` for nothing, or for what is not a date.
 *
 * @example
 * ```js
 * toDate( '2026-12-25T14:30' ) ; // Date
 * toDate( 'soon' ) ;             // null
 * ```
 */
const toDate = value =>
{
    if ( value === null || value === undefined || value === '' )
    {
        return null ;
    }

    const date = value instanceof Date ? value : new Date( isDateOnly( value ) ? `${ value.trim() }T00:00` : value ) ;

    return Number.isNaN( date.getTime() ) ? null : date ;
} ;

export default toDate ;
