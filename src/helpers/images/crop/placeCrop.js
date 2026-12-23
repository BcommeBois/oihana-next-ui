import clamp    from './clamp' ;
import moveCrop from './moveCrop' ;

/**
 * Gives a crop an exact place or size : what is typed rather than dragged. The top left
 * corner stays, unless the image is too small for it.
 *
 * @module helpers/images/crop/placeCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {{ x? : number , y? : number , width? : number , height? : number }} asked
 * @param {Object} options
 * @param {?number} [options.aspect] - The height then follows the width, or the width the height.
 * @param {{ width : number , height : number }} options.bounds - The image.
 * @param {{ width? : number , height? : number }} [options.min]
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * placeCrop( { x : 40 , y : 0 , width : 50 , height : 50 } , { width : 80 } , { bounds : { width : 100 , height : 100 } } ) ;
 * // { x : 20 , y : 0 , width : 80 , height : 50 }
 * ```
 */
const placeCrop = ( crop , asked , { aspect , bounds , min : { height : minHeight = 1 , width : minWidth = 1 } = {} } ) =>
{
    const next = { ...crop , ...asked } ;

    if ( aspect )
    {
        const wide = asked.width === undefined && asked.height !== undefined ? asked.height * aspect : next.width ;

        next.width  = clamp( wide , Math.max( minWidth , minHeight * aspect ) , Math.min( bounds.width , bounds.height * aspect ) ) ;
        next.height = next.width / aspect ;
    }
    else
    {
        next.width  = clamp( next.width  , minWidth  , bounds.width ) ;
        next.height = clamp( next.height , minHeight , bounds.height ) ;
    }

    return moveCrop( next , {} , bounds ) ;
} ;

export default placeCrop ;
