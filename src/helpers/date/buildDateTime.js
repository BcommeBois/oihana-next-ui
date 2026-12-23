import Time            from '../time/Time' ;
import convertTo24Hour from '../time/convertTo24Hour' ;

/**
 * Puts an hour on a day.
 *
 * @module helpers/date/buildDateTime
 *
 * @param {?Date}   date - The day. It is not changed.
 * @param {?string} time - `'14:30'`, `'14:30:15'` ; nothing gives midnight.
 * @param {Object}  [options]
 * @param {boolean} [options.ampm=false] - `time` is a 12-hour one.
 * @param {string}  [options.meridiem]   - `'AM'` or `'PM'`, read with `ampm` only.
 *
 * @returns {?Date} `null` without a day.
 *
 * @example
 * ```js
 * buildDateTime( new Date( 2026 , 11 , 25 ) , '02:30' , { ampm : true , meridiem : 'PM' } ) ; // 25/12/2026 14:30
 * ```
 */
const buildDateTime = ( date , time , { ampm = false , meridiem } = {} ) =>
{
    if ( !date )
    {
        return null ;
    }

    const result = new Date( date ) ;

    if ( !time )
    {
        result.setHours( 0 , 0 , 0 , 0 ) ;
        return result ;
    }

    const read = new Time( ampm && meridiem ? `${ time } ${ meridiem }` : time ) ;
    const hour = read.ampm ? convertTo24Hour( read.hour , read.meridiem ) : read.hour ;

    result.setHours( hour , read.minute , read.second , read.millisecond ) ;

    return result ;
} ;

export default buildDateTime ;
