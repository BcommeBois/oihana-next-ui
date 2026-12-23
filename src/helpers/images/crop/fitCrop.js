import clamp    from './clamp' ;
import moveCrop from './moveCrop' ;

/**
 * Gives a crop the proportions asked for : the same centre and about the same surface,
 * as far as the image allows. It comes back as it is when it already has them.
 *
 * @module helpers/images/crop/fitCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {Object} options
 * @param {?number} options.aspect - The width over the height ; none leaves the crop free.
 * @param {{ width : number , height : number }} options.bounds - The image.
 * @param {{ width? : number , height? : number }} [options.min]
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * fitCrop( { x : 0 , y : 0 , width : 1200 , height : 800 } , { aspect : 1 , bounds : { width : 1200 , height : 800 } } ) ;
 * // { x : 200 , y : 0 , width : 800 , height : 800 }
 * ```
 */
const fitCrop = ( crop , { aspect , bounds , min : { height : minHeight = 1 , width : minWidth = 1 } = {} } ) =>
{
    // A rounded crop is half a pixel away from its proportions.
    if ( !aspect || Math.abs( crop.width - crop.height * aspect ) <= Math.max( 1 , aspect ) )
    {
        return crop ;
    }

    const width = clamp
    (
        Math.sqrt( crop.width * crop.height * aspect ) ,
        Math.max( minWidth , minHeight * aspect ) ,
        Math.min( bounds.width , bounds.height * aspect ) ,
    ) ;

    const height = width / aspect ;

    const centred = { height , width , x : crop.x + ( crop.width - width ) / 2 , y : crop.y + ( crop.height - height ) / 2 } ;

    return moveCrop( centred , {} , bounds ) ;
} ;

export default fitCrop ;
