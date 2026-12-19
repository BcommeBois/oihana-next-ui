import zonedDateParts from './zonedDateParts' ;

/**
 * « Today » in a named time zone, written `YYYY-MM-DD`.
 *
 * The zone is required : this function exists for the code that runs on a
 * server, whose clock is often UTC, and a forgotten zone would bring back the
 * very error it is here to avoid — yesterday's date between midnight and one or
 * two in the morning.
 *
 * @module core/date/todayIsoDay
 *
 * @param {Object}      options
 * @param {string}      options.timeZone - An IANA zone (`'Europe/Paris'`).
 * @param {Date|number} [options.now=new Date()] - The instant to read.
 *
 * @returns {string} `YYYY-MM-DD`.
 *
 * @throws {TypeError}  When `timeZone` is missing or empty.
 * @throws {RangeError} When `timeZone` is not a known zone, or `now` not a valid instant.
 *
 * @example
 * ```js
 * import todayIsoDay from 'oihana-next-ui/core/date/todayIsoDay' ;
 *
 * todayIsoDay( { timeZone : 'Europe/Paris' } ) ; // '2026-12-19'
 *
 * todayIsoDay( { timeZone : 'Europe/Paris' , now : new Date( '2026-06-30T22:30:00Z' ) } ) ; // '2026-07-01'
 * ```
 */
const todayIsoDay = ( { timeZone , now = new Date() } = {} ) =>
{
    if ( typeof timeZone !== 'string' || timeZone === '' )
    {
        throw new TypeError( 'todayIsoDay : a time zone is required.' ) ;
    }

    const { year , month , day } = zonedDateParts( { timeZone , now } ) ;

    return `${ String( year ).padStart( 4 , '0' ) }-${ String( month ).padStart( 2 , '0' ) }-${ String( day ).padStart( 2 , '0' ) }` ;
} ;

export default todayIsoDay ;
