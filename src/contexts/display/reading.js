/**
 * What makes a text easier to read : more space in it, and another font.
 *
 * @module contexts/display/reading
 */

/**
 * What is kept, and written on the page, for more space in the texts.
 * @type {string}
 */
export const WIDE_SPACING = 'wide' ;

/**
 * Where the page says it.
 * @type {string}
 */
export const SPACING_ATTRIBUTE = 'data-display-spacing' ;

/**
 * What is kept, and written on the page, for the font of the application made to be read.
 * @type {string}
 */
export const READABLE_FONT = 'readable' ;

/**
 * Where the page says it.
 * @type {string}
 */
export const FONT_ATTRIBUTE = 'data-display-font' ;

/**
 * The variable that holds this font.
 * @type {string}
 */
export const FONT_VARIABLE = '--display-font' ;

/**
 * Whether what the device keeps asks for more space.
 *
 * @param {*} stored
 * @returns {boolean}
 */
export const isWideSpacing = stored => stored?.spacing === WIDE_SPACING ;

/**
 * Whether what the device keeps asks for the other font.
 *
 * @param {*} stored
 * @returns {boolean}
 */
export const isReadableFont = stored => stored?.font === READABLE_FONT ;
