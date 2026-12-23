const DAY = 86_400_000 ;

/** The rank of the day of a date, whatever its hour and the clock change. */
const dayRank = date => Date.UTC( date.getFullYear() , date.getMonth() , date.getDate() ) / DAY ;

/**
 * Moves a date by what separates two others, in days and hours of the clock.
 *
 * Three days later at the same hour stays three days later at the same hour, even
 * when the clocks change in between. Called with `from` after `to`, it goes back.
 *
 * @module helpers/date/shiftLike
 *
 * @param {Date} date - The date to move. It is not changed.
 * @param {Date} from
 * @param {Date} to
 * @returns {Date}
 *
 * @example
 * ```js
 * shiftLike( nextStart , start , end ) ; // the end of a slot that keeps its length
 * shiftLike( nextEnd , end , start ) ;   // its start
 * ```
 */
const shiftLike = ( date , from , to ) => new Date
(
    date.getFullYear() ,
    date.getMonth() ,
    date.getDate()         + dayRank( to )        - dayRank( from ) ,
    date.getHours()        + to.getHours()        - from.getHours() ,
    date.getMinutes()      + to.getMinutes()      - from.getMinutes() ,
    date.getSeconds()      + to.getSeconds()      - from.getSeconds() ,
    date.getMilliseconds() + to.getMilliseconds() - from.getMilliseconds() ,
) ;

export default shiftLike ;
