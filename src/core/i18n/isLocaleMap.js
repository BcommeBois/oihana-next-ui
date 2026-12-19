/**
 * Whether a value can be read as a table of translations — a plain object,
 * neither `null` nor an array.
 *
 * @module core/i18n/isLocaleMap
 *
 * @param {*} value
 * @returns {boolean}
 *
 * @example
 * ```js
 * isLocaleMap( { fr : 'Bois' , en : 'Wood' } ) ; // true
 * isLocaleMap( 'Bois' ) ;                        // false
 * isLocaleMap( [ 'Bois' ] ) ;                    // false
 * ```
 */
const isLocaleMap = value => value !== null && typeof value === 'object' && !Array.isArray( value ) ;

export default isLocaleMap ;
