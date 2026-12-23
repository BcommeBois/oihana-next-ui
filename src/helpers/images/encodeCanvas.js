/**
 * What a canvas shows, encoded. ⚠️ A browser that cannot write `type` gives a PNG :
 * look at the `type` of the result.
 *
 * @module helpers/images/encodeCanvas
 *
 * @param {HTMLCanvasElement} canvas
 * @param {string} type
 * @param {number} quality - From `0` to `1`, for JPEG and WebP.
 * @returns {Promise<?Blob>} `null` when the canvas gives nothing.
 *
 * @example
 * ```js
 * const blob = await encodeCanvas( canvas , 'image/webp' , 0.9 ) ;
 * ```
 */
const encodeCanvas = ( canvas , type , quality ) => new Promise( resolve => canvas.toBlob( resolve , type , quality ) ) ;

export default encodeCanvas ;
