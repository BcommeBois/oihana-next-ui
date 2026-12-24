const HALF_TURN = 180 ;

/**
 * The canvas that holds an image turned around its centre, no larger than
 * `maxSize` on either side, and the way back from it to the image.
 *
 * Draw the image with `translate( width / 2 , height / 2 )`, `rotate( radians )`,
 * `scale( scale , scale )`, its own centre at the origin.
 *
 * @module helpers/images/turnWithin
 *
 * @param {number} width - Of the image.
 * @param {number} height
 * @param {number} [angle=0] - In degrees, clockwise.
 * @param {number} [maxSize=Infinity] - The largest width and height of the canvas. The image is never enlarged.
 * @returns {{ width : number , height : number , radians : number , scale : number , restore : Function }} `restore( { x , y } )` gives a point of the canvas its place in the image.
 *
 * @example
 * ```js
 * const { height , restore , width } = turnWithin( 4000 , 3000 , 90 , 2000 ) ; // 1500 × 2000
 *
 * restore( { x : 750 , y : 1000 } ) ; // { x : 2000 , y : 1500 } : the centre
 * ```
 */
const turnWithin = ( width , height , angle = 0 , maxSize = Infinity ) =>
{
    const radians = angle * Math.PI / HALF_TURN ;

    const cos = Math.cos( radians ) ;
    const sin = Math.sin( radians ) ;

    const across = width * Math.abs( cos ) + height * Math.abs( sin ) ;
    const down   = width * Math.abs( sin ) + height * Math.abs( cos ) ;

    const scale = Math.min( 1 , maxSize / Math.max( across , down ) ) ;

    const size =
    {
        height : Math.max( 1 , Math.round( down * scale ) ) ,
        width  : Math.max( 1 , Math.round( across * scale ) ) ,
    } ;

    const restore = ( { x , y } ) =>
    {
        const dx = ( x - size.width / 2 ) / scale ;
        const dy = ( y - size.height / 2 ) / scale ;

        return { x : dx * cos + dy * sin + width / 2 , y : dy * cos - dx * sin + height / 2 } ;
    } ;

    return { ...size , radians , restore , scale } ;
} ;

export default turnWithin ;
