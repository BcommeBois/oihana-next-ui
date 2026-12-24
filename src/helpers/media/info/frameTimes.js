/**
 * The shortest time between two images, in seconds : closer, they are the same.
 * @type {number}
 */
const GAP = 0.25 ;

const round = seconds => Math.round( seconds * 1000 ) / 1000 ;

/**
 * Instants spread over a video : the middle of equal parts, so neither its first image nor
 * its last, which are often black.
 *
 * @module helpers/media/info/frameTimes
 *
 * @param {number} duration - In seconds.
 * @param {number} count - How many ; fewer in a very short video.
 * @returns {number[]}
 *
 * @example
 * ```js
 * frameTimes( 60 , 4 ) ; // [ 7.5 , 22.5 , 37.5 , 52.5 ]
 * frameTimes( 1 , 8 ) ;  // [ 0.125 , 0.375 , 0.625 , 0.875 ]
 * ```
 */
const frameTimes = ( duration , count ) =>
{
    if ( !( duration > 0 && count > 0 ) )
    {
        return [] ;
    }

    const length = Math.max( 1 , Math.min( Math.floor( count ) , Math.floor( duration / GAP ) ) ) ;

    return Array.from( { length } , ( _ , rank ) => round( ( rank + 0.5 ) * duration / length ) ) ;
} ;

export default frameTimes ;
