/**
 * Whether a value can identify an item of a tree : a non-empty string or a
 * finite number. Shared by the functions of `core/trees`.
 *
 * @module core/trees/isTreeId
 *
 * @param {*} value
 * @returns {boolean}
 */
const isTreeId = value => ( typeof value === 'string' && value !== '' ) || Number.isFinite( value ) ;

export default isTreeId ;
