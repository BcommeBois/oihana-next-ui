import getDatePlaceholder from './getDatePlaceholder' ;

/**
 * The shape a date and hour field waits for — `DD/MM/YYYY HH:MM`.
 *
 * @module helpers/date/getDateTimePlaceholder
 *
 * @param {Object}  [options]
 * @param {{ day? : string , month? : string , year? : string }} [options.letters] - The letter of each part of the date, in English by default.
 * @param {string}  [options.mode='dd/mm/yyyy'] - The date mode (see `dateModes`).
 * @param {string}  [options.separator='/']     - The date separator.
 * @param {boolean} [options.useSeconds=false]  - The seconds too.
 *
 * @returns {string}
 *
 * @example
 * ```js
 * getDateTimePlaceholder( { mode : 'yyyy/mm/dd' , separator : '-' } ) ; // 'YYYY-MM-DD HH:MM'
 * ```
 */
const getDateTimePlaceholder = ( { letters , mode , separator , useSeconds = false } = {} ) =>
    `${ getDatePlaceholder( { letters , mode , separator } ) } HH:MM${ useSeconds ? ':SS' : '' }` ;

export default getDateTimePlaceholder ;
