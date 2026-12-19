/**
 * A reader for one field of an item : the name of a field, or a function that
 * reads it. Shared by the functions of `core/trees`.
 *
 * @module core/trees/readField
 *
 * @param {string|function(Object):*} field
 * @returns {function(Object):*}
 *
 * @example
 * ```js
 * readField( '_key' )( { _key : 'a' } ) ;            // 'a'
 * readField( item => item.id )( { id : 3 } ) ;       // 3
 * ```
 */
const readField = field => ( typeof field === 'function' ? field : item => item?.[ field ] ) ;

export default readField ;
