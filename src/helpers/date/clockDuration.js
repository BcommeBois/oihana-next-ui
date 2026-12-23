const clock = date => Date.UTC
(
    date.getFullYear() , date.getMonth() , date.getDate() ,
    date.getHours() , date.getMinutes() , date.getSeconds() , date.getMilliseconds() ,
) ;

/**
 * What separates two dates on the clock, in milliseconds.
 *
 * From Friday 14:00 to Monday 14:00 there are three days, even when the clocks
 * change on Sunday. `to - from` would give an hour less, or more.
 *
 * @module helpers/date/clockDuration
 *
 * @param {Date} from
 * @param {Date} to
 * @returns {number} Negative when `to` comes first.
 *
 * @example
 * ```js
 * formatDuration( clockDuration( start , end ) , lang ) ; // '3 days'
 * ```
 */
const clockDuration = ( from , to ) => clock( to ) - clock( from ) ;

export default clockDuration ;
