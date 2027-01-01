/**
 * The contrasts of the page a reader may choose.
 *
 * @module contexts/display/contrasts
 */

/**
 * The one the device asks for.
 * @type {string}
 */
export const SYSTEM_CONTRAST = 'system' ;

/**
 * The colours of the theme, whatever the device asks for.
 * @type {string}
 */
export const NORMAL_CONTRAST = 'normal' ;

/**
 * Black on white or white on black, darker or lighter colours, and edges that are seen.
 * @type {string}
 */
export const MORE_CONTRAST = 'more' ;

/**
 * @type {ReadonlyArray<string>}
 */
export const CONTRASTS = Object.freeze( [ SYSTEM_CONTRAST , NORMAL_CONTRAST , MORE_CONTRAST ] ) ;

/**
 * The choice found in what the device keeps.
 *
 * @param {*} stored
 * @returns {string} `'system'` when there is none, or one nobody knows.
 */
export const contrastOf = stored => ( CONTRASTS.includes( stored?.contrast ) ? stored.contrast : SYSTEM_CONTRAST ) ;
