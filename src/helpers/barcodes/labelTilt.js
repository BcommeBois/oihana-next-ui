const HALF_TURN    = 180 ;
const QUARTER_TURN = 90 ;

/**
 * How far a label is from lying straight, read from the codes found on it : between
 * -45 and 45 degrees, clockwise. A label on its side or upside down is straight.
 *
 * ⚠️ The angle is the one of the **side** of a code, not of its top : on a linear code the
 * engine gives the line it read along, which is level whatever the tilt. The code with the
 * longest side is the surest.
 *
 * @module helpers/barcodes/labelTilt
 *
 * @param {Array<{ cornerPoints? : Array<{ x : number , y : number }> }>} [codes] - The corners go clockwise from the top left, as a reading gives them.
 * @returns {number} `0` without a code.
 *
 * @example
 * ```js
 * labelTilt( codes ) ; // 12.4 : turn the image by -12.4 degrees to straighten it
 * ```
 */
const labelTilt = ( codes ) =>
{
    let angle   = 0 ;
    let longest = 0 ;

    for ( const { cornerPoints } of codes ?? [] )
    {
        const top    = cornerPoints?.[ 0 ] ;
        const bottom = cornerPoints?.[ 3 ] ;

        if ( !top || !bottom )
        {
            continue ;
        }

        const length = Math.hypot( bottom.x - top.x , bottom.y - top.y ) ;

        if ( length > longest )
        {
            angle   = Math.atan2( bottom.y - top.y , bottom.x - top.x ) * HALF_TURN / Math.PI ;
            longest = length ;
        }
    }

    return angle - Math.round( angle / QUARTER_TURN ) * QUARTER_TURN ;
} ;

export default labelTilt ;
