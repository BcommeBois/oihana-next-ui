const HOUR = 60 ;

/**
 * The next moment whose minutes are a multiple of `step`, the seconds dropped.
 * One that already is stays itself.
 *
 * @module helpers/date/ceilMinutes
 *
 * @param {Date}   date - It is not changed.
 * @param {number} [step=1] - Minutes. The hour starts again at 0 : with a step of 25, 55 past gives the next hour.
 * @returns {Date}
 *
 * @example
 * ```js
 * ceilMinutes( at( '14:07' ) , 15 ) ; // 14:15
 * ```
 */
const ceilMinutes = ( date , step = 1 ) =>
{
    const minutes = date.getMinutes() + ( date.getSeconds() > 0 || date.getMilliseconds() > 0 ? 1 : 0 ) ;
    const next    = Math.ceil( minutes / step ) * step ;

    const result = new Date( date ) ;

    result.setMinutes( Math.min( next , HOUR ) , 0 , 0 ) ;

    return result ;
} ;

export default ceilMinutes ;
