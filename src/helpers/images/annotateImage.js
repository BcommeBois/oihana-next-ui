import cropImage from './cropImage' ;

import drawAnnotations from './annotations/drawAnnotations' ;

/**
 * Draws annotations on an image, into a new file. The original is not touched.
 *
 * What is hidden is gone from the file : its pixels are written over. The rules are those
 * of {@link module:helpers/images/cropImage} : a PNG and a WebP stay what they are,
 * anything else is a JPEG, and the metadata goes.
 *
 * Browser only : it needs a canvas.
 *
 * @module helpers/images/annotateImage
 *
 * @param {File|Blob} file
 * @param {Object[]} annotations - What `ImageAnnotator` gave.
 * @param {Object} [options] - `maxSize`, `quality` and `type`, those of `cropImage`, and :
 * @param {string} [options.fontFamily='system-ui, sans-serif'] - The font of the texts, already loaded by the page.
 * @returns {Promise<{ file : File , width : number , height : number }>}
 * @throws {import('./cropImage').ImageCropError}
 *
 * @example
 * ```js
 * const { file } = await annotateImage( photo , annotations , { maxSize : 1600 } ) ;
 * ```
 */
const annotateImage = ( file , annotations , { fontFamily , ...options } = {} ) =>
    cropImage( file , { ...options , paint : context => drawAnnotations( context , annotations , { fontFamily } ) } ) ;

export default annotateImage ;
