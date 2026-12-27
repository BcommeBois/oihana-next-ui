/**
 * The CSS variable that holds the duration of the fades : `200ms` when it is not set.
 * @type {string}
 */
export const IMAGE_FADE = '--image-fade' ;

/**
 * The style that sets how long an image takes to fade in (`fade` on `Picture`,
 * `IconDrawing`, `IconTile`…), for everything under the element that wears it.
 * `0`, the default, turns the fades off.
 *
 * On `<html>` it covers the application. The same in a stylesheet :
 * `:root { --image-fade : 0ms ; }`.
 *
 * @module themes/helpers/imageFade
 *
 * @param {number} [duration=0] - In milliseconds.
 * @returns {Object} An inline style.
 *
 * @example
 * ```jsx
 * <html style={ imageFade( 0 ) }>
 * ```
 *
 * @example
 * ```jsx
 * // A setting of the reader.
 * <main style={ animated ? undefined : imageFade( 0 ) }>
 * ```
 */
const imageFade = ( duration = 0 ) => ( { [ IMAGE_FADE ] : `${ duration }ms` } ) ;

export default imageFade ;
