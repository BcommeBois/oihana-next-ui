import toDate from './toDate' ;

const MINUTE = 60_000 ;
const SECOND = 1_000 ;

const isMidnight = date => date.getHours() === 0 && date.getMinutes() === 0 && date.getSeconds() === 0 && date.getMilliseconds() === 0 ;

/** The last moment of the day of a date. */
const endOf = date => new Date( date.getFullYear() , date.getMonth() , date.getDate() , 23 , 59 , 59 , 999 ) ;

/**
 * The first and the last moment a date and hour field can write between two bounds.
 *
 * A `max` at midnight is a day, not an hour : the whole day is allowed. The seconds
 * of a bound are rounded inside it when the field does not write them.
 *
 * @module helpers/date/dateTimeBounds
 *
 * @param {Object}  [options]
 * @param {?Date}   [options.max]
 * @param {?Date}   [options.min]
 * @param {boolean} [options.useSeconds=false] - The field writes the seconds.
 *
 * @returns {{ max : ?Date , min : ?Date }}
 *
 * @example
 * ```js
 * dateTimeBounds( { max : new Date( 2026 , 11 , 28 ) } ).max ;      // 28/12/2026 23:59
 * dateTimeBounds( { max : new Date( 2026 , 11 , 28 , 18 ) } ).max ; // 28/12/2026 18:00
 * ```
 */
const dateTimeBounds = ( { max , min , useSeconds = false } = {} ) =>
{
    const unit  = useSeconds ? SECOND : MINUTE ;
    const first = toDate( min ) ;
    const last  = toDate( max ) ;

    return {
        max : last ? new Date( Math.floor( ( isMidnight( last ) ? endOf( last ) : last ).getTime() / unit ) * unit ) : null ,
        min : first ? new Date( Math.ceil( first.getTime() / unit ) * unit ) : null ,
    } ;
} ;

export default dateTimeBounds ;
