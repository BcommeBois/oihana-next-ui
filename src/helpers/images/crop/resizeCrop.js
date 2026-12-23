import clamp from './clamp' ;

/**
 * The corners and the sides a crop is pulled by : `x` and `y` say which edges follow.
 *
 * @type {Readonly<Object<string, { x : -1|0|1 , y : -1|0|1 }>>}
 */
export const CROP_HANDLES = Object.freeze(
{
    topLeft     : { x : -1 , y : -1 } ,
    top         : { x :  0 , y : -1 } ,
    topRight    : { x :  1 , y : -1 } ,
    right       : { x :  1 , y :  0 } ,
    bottomRight : { x :  1 , y :  1 } ,
    bottom      : { x :  0 , y :  1 } ,
    bottomLeft  : { x : -1 , y :  1 } ,
    left        : { x : -1 , y :  0 } ,
} ) ;

/**
 * One axis : its start and its length, once an edge has moved by `by`.
 */
const pullAxis = ( start , length , side , by , least , size ) =>
{
    if ( side === 0 )
    {
        return [ start , length ] ;
    }

    const end = start + length ;

    const next = clamp( length + side * by , least , side > 0 ? size - start : end ) ;

    return [ side > 0 ? start : end - next , next ] ;
} ;

/**
 * How long an axis may become from the point that does not move : the edge across, or
 * the middle when this axis is not the one pulled.
 */
const roomOf = ( start , length , side , size ) =>
{
    switch ( side )
    {
        case 1  : return size - start ;
        case -1 : return start + length ;
        default : return 2 * Math.min( start + length / 2 , size - start - length / 2 ) ;
    }
} ;

/**
 * Where an axis starts once its length has changed around the point that does not move.
 */
const startOf = ( start , length , side , next ) => start + ( length - next ) * ( 1 - side ) / 2 ;

/**
 * Pulls a crop by a corner or a side : the edge across does not move, and the crop
 * stays in the image. With `aspect`, it keeps its proportions.
 *
 * @module helpers/images/crop/resizeCrop
 *
 * @param {import('./moveCrop').Crop} crop
 * @param {{ x : -1|0|1 , y : -1|0|1 }} handle - One of `CROP_HANDLES`.
 * @param {{ dx? : number , dy? : number }} by
 * @param {Object} options
 * @param {?number} [options.aspect]
 * @param {{ width : number , height : number }} options.bounds - The image.
 * @param {{ width? : number , height? : number }} [options.min]
 * @returns {import('./moveCrop').Crop}
 *
 * @example
 * ```js
 * resizeCrop( { x : 10 , y : 10 , width : 50 , height : 50 } , CROP_HANDLES.right , { dx : 20 } , { bounds : { width : 100 , height : 100 } } ) ;
 * // { x : 10 , y : 10 , width : 70 , height : 50 }
 * ```
 */
const resizeCrop = ( crop , handle , { dx = 0 , dy = 0 } , { aspect , bounds , min : { height : minHeight = 1 , width : minWidth = 1 } = {} } ) =>
{
    const { height , width , x , y } = crop ;

    if ( !aspect )
    {
        const [ left , wide ] = pullAxis( x , width  , handle.x , dx , minWidth  , bounds.width ) ;
        const [ top  , high ] = pullAxis( y , height , handle.y , dy , minHeight , bounds.height ) ;

        return { height : high , width : wide , x : left , y : top } ;
    }

    const byWidth  = width + handle.x * dx ;
    const byHeight = ( height + handle.y * dy ) * aspect ;

    // A corner follows the pointer along the axis it went the farthest.
    const asked = handle.y === 0 || ( handle.x !== 0 && Math.abs( byWidth - width ) >= Math.abs( byHeight - width ) ) ? byWidth : byHeight ;

    const most = Math.min( roomOf( x , width , handle.x , bounds.width ) , roomOf( y , height , handle.y , bounds.height ) * aspect ) ;

    const wide = clamp( asked , Math.max( minWidth , minHeight * aspect ) , most ) ;
    const high = wide / aspect ;

    return { height : high , width : wide , x : startOf( x , width , handle.x , wide ) , y : startOf( y , height , handle.y , high ) } ;
} ;

export default resizeCrop ;
