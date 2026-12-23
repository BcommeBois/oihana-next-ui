/**
 * The same crop once the image is mirrored, left to right.
 *
 * @module helpers/images/crop/mirrorCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {{ width : number , height : number }} bounds - The image.
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * mirrorCrop( { x : 0 , y : 0 , width : 30 , height : 10 } , { width : 100 , height : 50 } ) ;
 * // { x : 70 , y : 0 , width : 30 , height : 10 }
 * ```
 */
const mirrorCrop = ( crop , bounds ) => ( { ...crop , x : bounds.width - crop.x - crop.width } ) ;

export default mirrorCrop ;
