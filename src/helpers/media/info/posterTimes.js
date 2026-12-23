/**
 * The first instant tried, in seconds : a video often starts on a black image.
 * @type {number}
 */
const FIRST = 1 ;

/**
 * Then these shares of its length.
 * @type {ReadonlyArray<number>}
 */
const SHARES = Object.freeze( [ 0.1 , 0.25 , 0.5 ] ) ;

/**
 * Where to look for the image of a video, in order, until one is not black.
 *
 * @module helpers/media/info/posterTimes
 *
 * @param {number} [duration] - In seconds.
 * @returns {number[]}
 *
 * @example
 * ```js
 * posterTimes( 60 ) ;  // [ 1 , 6 , 15 , 30 ]
 * posterTimes( 1.2 ) ; // [ 0.6 , 0.12 , 0.3 ]
 * ```
 */
const posterTimes = duration =>
{
    if ( !( duration > 0 ) )
    {
        return [ 0 ] ;
    }

    return [ ...new Set( [ Math.min( FIRST , duration / 2 ) , ...SHARES.map( share => share * duration ) ] ) ] ;
} ;

export default posterTimes ;
