import { maskitoParseDate } from '@maskito/kit' ;

import buildDateTime         from './buildDateTime' ;
import { DD_MM_YYYY }        from './dateModes' ;
import formatDateForMode     from './formatDateForMode' ;
import formatDateTimeForMode from './formatDateTimeForMode' ;
import splitDateTime         from './splitDateTime' ;

import isCompleteTime from '../time/isCompleteTime' ;

/**
 * Brings the text of a date and hour field back between two moments, to the nearest one.
 *
 * A text half typed is returned as it is. A day without an hour is compared as a day.
 *
 * @module helpers/date/clampDateTimeText
 *
 * @param {?string} text - `'25/12/2026 02:30 PM'`.
 * @param {Object}  [options]
 * @param {boolean} [options.ampm=false]        - A 12-hour time.
 * @param {?Date}   [options.max]               - The last moment, hour included.
 * @param {?Date}   [options.min]               - The first moment, hour included.
 * @param {string}  [options.mode='dd/mm/yyyy'] - The date mode (see `dateModes`).
 * @param {string}  [options.separator='/']     - The date separator.
 * @param {boolean} [options.useSeconds=false]
 *
 * @returns {string}
 *
 * @example
 * ```js
 * const min = new Date( 2026 , 11 , 28 , 9 ) ;
 *
 * clampDateTimeText( '28/12/2026 08:00' , { min } ) ; // '28/12/2026 09:00'
 * clampDateTimeText( '28/12/2026 08:0' , { min } ) ;  // '28/12/2026 08:0'
 * ```
 */
const clampDateTimeText = ( text , { ampm = false , max , min , mode = DD_MM_YYYY , separator = '/' , useSeconds = false } = {} ) =>
{
    const { datePart , meridiem , timePart } = splitDateTime( text ) ;

    const day = datePart ? maskitoParseDate( datePart , { mode } ) : null ;

    if ( !day || Number.isNaN( day.getTime() ) || ( timePart && !isCompleteTime( timePart ) ) )
    {
        return text ?? '' ;
    }

    const from  = timePart ? min : buildDateTime( min ) ;
    const typed = buildDateTime( day , timePart , { ampm , meridiem } ) ;

    let bound = null ;

    if ( from && typed < from )
    {
        bound = from ;
    }
    else if ( max && typed > max )
    {
        bound = max ;
    }

    if ( !bound )
    {
        return text ;
    }

    return timePart ? formatDateTimeForMode( bound , { ampm , mode , separator , useSeconds } ) : formatDateForMode( bound , mode , separator ) ;
} ;

export default clampDateTimeText ;
