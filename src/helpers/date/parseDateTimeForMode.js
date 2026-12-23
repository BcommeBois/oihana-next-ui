import { maskitoParseDate } from '@maskito/kit' ;

import buildDateTime     from './buildDateTime' ;
import { DD_MM_YYYY }    from './dateModes' ;
import formatDateForMode from './formatDateForMode' ;
import splitDateTime     from './splitDateTime' ;

import { AM } from '../time/meridies' ;

const TIME              = /^([01]\d|2[0-3]):[0-5]\d$/ ;
const TIME_SECONDS      = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/ ;
const TIME_AMPM         = /^(0[1-9]|1[0-2]):[0-5]\d$/ ;
const TIME_AMPM_SECONDS = /^(0[1-9]|1[0-2]):[0-5]\d:[0-5]\d$/ ;

const timePattern = ( ampm , useSeconds ) =>
{
    if ( ampm )
    {
        return useSeconds ? TIME_AMPM_SECONDS : TIME_AMPM ;
    }

    return useSeconds ? TIME_SECONDS : TIME ;
} ;

/**
 * Reads the text {@link module:helpers/date/formatDateTimeForMode} writes, for the
 * same settings.
 *
 * Only a complete text is a date : `'25/12/2026 14:3'` gives `null`, not 14:03, and
 * so does a day its month does not have.
 *
 * @module helpers/date/parseDateTimeForMode
 *
 * @param {?string} text
 * @param {Object}  [options]
 * @param {boolean} [options.ampm=false]        - A 12-hour time. Without its `AM` / `PM`, it is `AM`.
 * @param {string}  [options.mode='dd/mm/yyyy'] - The date mode (see `dateModes`).
 * @param {string}  [options.separator='/']     - The date separator.
 * @param {boolean} [options.useSeconds=false]  - The seconds too.
 *
 * @returns {?Date}
 *
 * @example
 * ```js
 * parseDateTimeForMode( '25/12/2026 02:30 PM' , { ampm : true } ) ; // 25/12/2026 14:30
 * parseDateTimeForMode( '25/12/2026' ) ;                            // null
 * ```
 */
const parseDateTimeForMode = ( text , { ampm = false , mode = DD_MM_YYYY , separator = '/' , useSeconds = false } = {} ) =>
{
    const { datePart , meridiem = AM , timePart } = splitDateTime( text ) ;

    if ( !datePart || !timePattern( ampm , useSeconds ).test( timePart ) )
    {
        return null ;
    }

    const day = maskitoParseDate( datePart , { mode } ) ;

    if ( !day || Number.isNaN( day.getTime() ) || formatDateForMode( day , mode , separator ) !== datePart )
    {
        return null ;
    }

    return buildDateTime( day , timePart , { ampm , meridiem } ) ;
} ;

export default parseDateTimeForMode ;
