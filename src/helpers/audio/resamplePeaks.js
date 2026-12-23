/**
 * The same waveform in another number of bars. With fewer, each one keeps the
 * highest of those it stands for : a short loud passage does not disappear.
 *
 * @module helpers/audio/resamplePeaks
 *
 * @param {number[]} peaks - From `0` to `1` ; what is out of it is brought back.
 * @param {number} count
 * @returns {number[]}
 *
 * @example
 * ```js
 * resamplePeaks( [ 0.1 , 0.9 , 0.2 , 0.3 ] , 2 ) ; // [ 0.9 , 0.3 ]
 * ```
 */
const resamplePeaks = ( peaks , count ) =>
{
    const { length } = peaks ;

    if ( length === 0 || count < 1 )
    {
        return [] ;
    }

    return Array.from( { length : count } , ( _ , rank ) =>
    {
        const start = Math.floor( rank * length / count ) ;
        const end   = Math.max( start + 1 , Math.floor( ( rank + 1 ) * length / count ) ) ;

        return peaks.slice( start , end ).reduce( ( highest , peak ) => Math.max( highest , Math.min( 1 , Number( peak ) || 0 ) ) , 0 ) ;
    } ) ;
} ;

export default resamplePeaks ;
