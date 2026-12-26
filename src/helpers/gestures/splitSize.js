/**
 * The size of the first of two zones, in percent, once both keep their least
 * size. When the room is too small for both, the first one is served.
 *
 * @module helpers/gestures/splitSize
 *
 * @param {number} pixels - The size asked for the first zone, in pixels.
 * @param {Object} room
 * @param {number} [room.bar=0] - The thickness of the separator, in pixels.
 * @param {number} [room.minEnd=0] - The least size of the second zone, in pixels.
 * @param {number} [room.minStart=0] - The least size of the first zone, in pixels.
 * @param {number} room.total - The two zones and the separator, in pixels.
 * @returns {number|null} Between 0 and 100, to the hundredth. `null` without any room, as in a hidden page.
 *
 * @example
 * ```js
 * splitSize( 300 , { total : 1000 } ) ;                 // 30
 * splitSize( 950 , { minEnd : 200 , total : 1000 } ) ;  // 80
 * ```
 */
const splitSize = ( pixels , { bar = 0 , minEnd = 0 , minStart = 0 , total } ) =>
{
    if ( !( total > 0 ) )
    {
        return null ;
    }

    const kept = Math.max( minStart , Math.min( pixels , total - bar - minEnd ) ) ;

    return Math.max( 0 , Math.min( 100 , Math.round( kept / total * 10000 ) / 100 ) ) ;
} ;

export default splitSize ;
