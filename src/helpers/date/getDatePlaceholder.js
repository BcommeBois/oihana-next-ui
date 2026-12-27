import { DD_MM_YYYY } from './dateModes' ;

/**
 * The letter of each part of a date, in English.
 * @type {Readonly<{ day : string , month : string , year : string }>}
 */
export const DATE_LETTERS = Object.freeze( { day : 'D' , month : 'M' , year : 'Y' } ) ;

const PARTS = { d : 'day' , m : 'month' , y : 'year' } ;

/**
 * The shape a date field waits for — `DD/MM/YYYY`, or `JJ/MM/AAAA` with the
 * letters of another language.
 *
 * @module helpers/date/getDatePlaceholder
 *
 * @param {Object} [options]
 * @param {{ day? : string , month? : string , year? : string }} [options.letters] - The letter of each part. A part left out keeps the English one.
 * @param {string} [options.mode='dd/mm/yyyy'] - The date mode (see `dateModes`).
 * @param {string} [options.separator='/']     - The date separator.
 *
 * @returns {string}
 *
 * @example
 * ```js
 * getDatePlaceholder( { mode : 'yyyy/mm/dd' , separator : '-' } ) ; // 'YYYY-MM-DD'
 * getDatePlaceholder( { letters : { day : 'J' , month : 'M' , year : 'A' } } ) ; // 'JJ/MM/AAAA'
 * ```
 */
const getDatePlaceholder = ( { letters , mode = DD_MM_YYYY , separator = '/' } = {} ) =>
    mode.replace( /[dmy/.-]/gi , char =>
    {
        const part = PARTS[ char.toLowerCase() ] ;

        return part ? letters?.[ part ] ?? DATE_LETTERS[ part ] : separator ;
    } ) ;

export default getDatePlaceholder ;
