/**
 * Whether a value is a usable entry of a « recently viewed » list : a non-empty
 * `key` (its identity) and a non-empty `name` (what is shown).
 *
 * @module core/recent/isRecentEntry
 *
 * @param {*} entry
 * @returns {boolean}
 *
 * @example
 * ```js
 * isRecentEntry( { key : 'lyon' , name : 'Lyon' } ) ; // true
 * isRecentEntry( { key : 'lyon' } ) ;                 // false
 * ```
 */
const isRecentEntry = entry =>
       typeof entry?.key  === 'string' && entry.key.length  > 0
    && typeof entry?.name === 'string' && entry.name.length > 0 ;

export default isRecentEntry ;
