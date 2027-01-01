/**
 * Turns a size in pixels into `rem`, so that it follows the size of the texts.
 *
 * @module themes/helpers/toRem
 */

/** What one `rem` is worth, in pixels, at the default size of a browser. */
export const ROOT_FONT_SIZE = 16 ;

/**
 * @param {number|string} value - A number of pixels. A string is a CSS length of its own, and stays as it is.
 * @returns {string} The size in `rem`.
 *
 * @example
 * ```js
 * toRem( 20 ) ;     // '1.25rem'
 * toRem( '2em' ) ;  // '2em'
 * ```
 */
const toRem = ( value ) => ( typeof value === 'number' ? `${ value / ROOT_FONT_SIZE }rem` : value ) ;

export default toRem ;
