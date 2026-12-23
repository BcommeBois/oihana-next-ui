import clamp from './clamp' ;

/**
 * A crop in whole pixels, still in the image.
 *
 * @module helpers/images/crop/roundCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {{ width : number , height : number }} bounds - The image.
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * roundCrop( { x : 10.4 , y : 0 , width : 50.6 , height : 50 } , { width : 100 , height : 100 } ) ;
 * // { x : 10 , y : 0 , width : 51 , height : 50 }
 * ```
 */
const roundCrop = ( crop , bounds ) =>
{
    const height = clamp( Math.round( crop.height ) , 1 , bounds.height ) ;
    const width  = clamp( Math.round( crop.width )  , 1 , bounds.width ) ;

    return {
        height ,
        width ,
        x : clamp( Math.round( crop.x ) , 0 , bounds.width  - width ) ,
        y : clamp( Math.round( crop.y ) , 0 , bounds.height - height ) ,
    } ;
} ;

export default roundCrop ;
