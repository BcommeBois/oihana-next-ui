/**
 * The start of the day that comes `count` days after another.
 *
 * Adding a day keeps the hour, and in some countries the clocks change at midnight : the day of
 * the change starts at 01:00, and so did every day counted from it.
 *
 * @module helpers/date/addDays
 *
 * @param {import('dayjs').ConfigType} day       - Any instant of the first day.
 * @param {number}                     [count=1] - How many days further, or before with a negative number.
 * @returns {import('dayjs').Dayjs}
 *
 * @example
 * ```js
 * addDays( '2026-03-28T10:00' ).format( 'YYYY-MM-DD HH:mm' ) ; // '2026-03-29 00:00'
 * ```
 */

import dayjs from './configureDayjs' ;

const addDays = ( day , count = 1 ) => dayjs( day ).add( count , 'day' ).startOf( 'day' ) ;

export default addDays ;
