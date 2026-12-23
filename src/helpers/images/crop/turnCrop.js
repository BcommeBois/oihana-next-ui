/**
 * The same crop once the image is turned a quarter clockwise, or the other way.
 *
 * @module helpers/images/crop/turnCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {{ width : number , height : number }} bounds - The image before it is turned.
 * @param {boolean} [clockwise=true]
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * turnCrop( { x : 0 , y : 0 , width : 30 , height : 10 } , { width : 100 , height : 50 } ) ;
 * // { x : 40 , y : 0 , width : 10 , height : 30 }
 * ```
 */
const turnCrop = ( { height , width , x , y } , bounds , clockwise = true ) => (
{
    height : width ,
    width  : height ,
    x      : clockwise ? bounds.height - y - height : y ,
    y      : clockwise ? x : bounds.width - x - width ,
} ) ;

export default turnCrop ;
