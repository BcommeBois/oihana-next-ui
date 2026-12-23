/** `AM` or `PM`, at the end of the text. */
const MERIDIEM = /\s*(AM|PM)\s*$/i ;

/**
 * Splits the text of a date and hour field — the reverse of `joinDateTime`.
 *
 * The parts are told apart by what they hold : the one with a `:` is the hour.
 * Nothing is checked, so a text half typed can be split too.
 *
 * @module helpers/date/splitDateTime
 *
 * @param {?string} text - `'25/12/2026 02:30 PM'`.
 * @returns {{ datePart : string , field : string , meridiem : string|undefined , timePart : string }}
 *          `field` is the text without its `AM` / `PM`.
 *
 * @example
 * ```js
 * splitDateTime( '25/12/2026 02:30 PM' ) ;
 * // { datePart : '25/12/2026' , field : '25/12/2026 02:30' , meridiem : 'PM' , timePart : '02:30' }
 * ```
 */
const splitDateTime = text =>
{
    const whole = text ?? '' ;
    const field = whole.replace( MERIDIEM , '' ) ;
    const parts = field.trim().split( /\s+/ ).filter( Boolean ) ;

    return {
        datePart : parts.findLast( part => !part.includes( ':' ) ) ?? '' ,
        field ,
        meridiem : whole.match( MERIDIEM )?.[ 1 ].toUpperCase() ,
        timePart : parts.findLast( part => part.includes( ':' ) ) ?? '' ,
    } ;
} ;

export default splitDateTime ;
