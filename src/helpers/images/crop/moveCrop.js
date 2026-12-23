import clamp from './clamp' ;

/**
 * A rectangle of an image, in its pixels.
 *
 * @typedef {{ x : number , y : number , width : number , height : number }} Crop
 */

/**
 * Moves a crop, which stays in the image.
 *
 * @module helpers/images/crop/moveCrop
 *
 * @param {Crop} crop
 * @param {{ dx? : number , dy? : number }} by
 * @param {{ width : number , height : number }} bounds - The image.
 * @returns {Crop}
 *
 * @example
 * ```js
 * moveCrop( { x : 10 , y : 10 , width : 50 , height : 50 } , { dx : 100 } , { width : 100 , height : 100 } ) ;
 * // { x : 50 , y : 10 , width : 50 , height : 50 }
 * ```
 */
const moveCrop = ( crop , { dx = 0 , dy = 0 } , bounds ) => (
{
    ...crop ,
    x : clamp( crop.x + dx , 0 , bounds.width  - crop.width ) ,
    y : clamp( crop.y + dy , 0 , bounds.height - crop.height ) ,
} ) ;

export default moveCrop ;
