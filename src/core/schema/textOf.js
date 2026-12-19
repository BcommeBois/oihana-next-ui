/**
 * The text of a field, trimmed — `''` for anything that is not a string.
 * Shared by the functions of `core/schema`.
 *
 * @module core/schema/textOf
 *
 * @param {*} value
 * @returns {string}
 *
 * @example
 * ```js
 * textOf( '  Rue des Lilas ' ) ; // 'Rue des Lilas'
 * textOf( null ) ;               // ''
 * ```
 */
const textOf = value => ( typeof value === 'string' ? value.trim() : '' ) ;

export default textOf ;
