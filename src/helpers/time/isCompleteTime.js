const COMPLETE = /^\d{1,2}:\d{2}(:\d{2})?$/ ;

/**
 * Whether the text of an hour is one, rather than one being typed.
 *
 * `'14:3'` is on its way to 14:30 : read at once, it would be 14:03.
 *
 * @module helpers/time/isCompleteTime
 *
 * @param {?string} text - `'14:30'`, `'14:30:15'`, without its `AM` / `PM`.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isCompleteTime( '14:30' ) ; // true
 * isCompleteTime( '14:3' ) ;  // false
 * ```
 */
const isCompleteTime = text => COMPLETE.test( text ?? '' ) ;

export default isCompleteTime ;
