/**
 * The year, month and day of an instant **in a named time zone**.
 *
 * `date.getFullYear()`, `getMonth()` and `getDate()` read the clock of the
 * machine. On a server running in UTC, between midnight and one or two in the
 * morning in Paris, they still give the day before — and on the last night of a
 * month, the month before. Naming the zone the readers live in gives their day,
 * wherever the code runs.
 *
 * @module core/date/zonedDateParts
 *
 * @param {Object}      [options]
 * @param {string}      [options.timeZone] - An IANA zone (`'Europe/Paris'`) ; the machine's own zone when left out.
 * @param {Date|number} [options.now=new Date()] - The instant to read.
 *
 * @returns {{ year : number , month : number , day : number }} The month counts from 1 (January) to 12.
 *
 * @throws {RangeError} When `timeZone` is not a known zone, or `now` not a valid instant.
 *
 * @example
 * ```js
 * import zonedDateParts from 'oihana-next-ui/core/date/zonedDateParts' ;
 *
 * const now = new Date( '2026-12-31T23:30:00Z' ) ;
 *
 * zonedDateParts( { timeZone : 'UTC'          , now } ) ; // { year : 2026 , month : 12 , day : 31 }
 * zonedDateParts( { timeZone : 'Europe/Paris' , now } ) ; // { year : 2027 , month : 1  , day : 1  }
 * ```
 */
const zonedDateParts = ( { timeZone , now = new Date() } = {} ) =>
{
    const parts = new Intl.DateTimeFormat( 'en-US' ,
    {
        timeZone ,
        year  : 'numeric' ,
        month : 'numeric' ,
        day   : 'numeric' ,
    } ).formatToParts( now ) ;

    const part = type => Number( parts.find( entry => entry.type === type )?.value ) ;

    return { year : part( 'year' ) , month : part( 'month' ) , day : part( 'day' ) } ;
} ;

export default zonedDateParts ;
