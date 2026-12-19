import { DD_MM_YYYY } from './dateModes' ;

import formatDateForMode from './formatDateForMode' ;

import convertTo12Hour from '../time/convertTo12Hour' ;
import formatTime      from '../time/formatTime' ;

/**
 * The field of {@link module:components/inputs/InputDateTimePicker} from its
 * parts : the date, the time, the meridiem — the empty ones left out, one
 * space between the others.
 *
 * @param {string} [datePart]
 * @param {string} [timePart]
 * @param {string} [meridiem] - `AM` / `PM`, given only for a 12-hour picker.
 * @returns {string}
 *
 * @example
 * ```js
 * joinDateTime( '25/12/2026' , '02:30' , 'PM' ) ; // '25/12/2026 02:30 PM'
 * joinDateTime( '' , '14:30' ) ;                  // '14:30'
 * ```
 */
export const joinDateTime = ( datePart , timePart , meridiem ) => [ datePart , timePart , meridiem ].filter( Boolean ).join( ' ' ) ;

/**
 * A date written as the text {@link module:components/inputs/InputDateTimePicker}
 * reads and writes for the same settings — to seed its `value` from a `Date`.
 *
 * `mode`, `separator`, `useSeconds` and `ampm` are the picker's own : given the
 * same, the text is the one the picker would write, and reads back to the same
 * minute (to the second with `useSeconds`).
 *
 * @module helpers/date/formatDateTimeForMode
 *
 * @param {?Date|string|number} date - The date ; nothing, or an invalid one, gives `''`.
 * @param {Object}  [options]
 * @param {boolean} [options.ampm=false]          - A 12-hour time, followed by `AM` / `PM`.
 * @param {string}  [options.mode='dd/mm/yyyy']   - The picker's date mode (see `dateModes`).
 * @param {string}  [options.separator='/']       - The picker's date separator.
 * @param {boolean} [options.useSeconds=false]    - The seconds too.
 *
 * @returns {string}
 *
 * @example
 * ```js
 * import formatDateTimeForMode from 'oihana-next-ui/helpers/date/formatDateTimeForMode' ;
 *
 * formatDateTimeForMode( new Date( 2026 , 11 , 25 , 14 , 30 ) ) ;                   // '25/12/2026 14:30'
 * formatDateTimeForMode( new Date( 2026 , 11 , 25 , 14 , 30 ) , { ampm : true } ) ; // '25/12/2026 02:30 PM'
 *
 * <InputDateTimePicker defaultValue={ formatDateTimeForMode( slot.start ) } … />
 * ```
 */
const formatDateTimeForMode = ( date , { ampm = false , mode = DD_MM_YYYY , separator = '/' , useSeconds = false } = {} ) =>
{
    if ( date === null || date === undefined || date === '' )
    {
        return '' ;
    }

    const value = date instanceof Date ? date : new Date( date ) ;

    if ( Number.isNaN( value.getTime() ) )
    {
        return '' ;
    }

    const [ hour , meridiem ] = ampm ? convertTo12Hour( value.getHours() ) : [ value.getHours() , undefined ] ;

    const time = formatTime( { hour , minute : value.getMinutes() , second : useSeconds ? value.getSeconds() : undefined } ) ;

    return joinDateTime( formatDateForMode( value , mode , separator ) , time , meridiem ) ;
} ;

export default formatDateTimeForMode ;
