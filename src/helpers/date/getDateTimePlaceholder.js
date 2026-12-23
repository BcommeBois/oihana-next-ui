import { DD_MM_YYYY } from './dateModes' ;

/**
 * The shape a date and hour field waits for — `DD/MM/YYYY HH:MM`.
 *
 * @module helpers/date/getDateTimePlaceholder
 *
 * @param {Object}  [options]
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
const getDateTimePlaceholder = ( { mode = DD_MM_YYYY , separator = '/' , useSeconds = false } = {} ) =>
    `${ mode.toUpperCase().replace( /[/.-]/g , separator ) } HH:MM${ useSeconds ? ':SS' : '' }` ;

export default getDateTimePlaceholder ;
