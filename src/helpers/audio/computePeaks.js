/**
 * How many samples are read in one bar, at most : enough for its loudness, and
 * a long sound takes no longer than a short one.
 * @type {number}
 */
const MAX_READS = 2000 ;

/**
 * The loudness of a sound along its length, from `0` to `1` : each value is the
 * mean energy of its part, against the loudest one. A single click does not
 * make a silence look loud, as the highest sample would.
 *
 * @module helpers/audio/computePeaks
 *
 * @param {ArrayLike<number>[]} channels - The samples of each channel, all of the same length.
 * @param {number} count - How many values to give.
 * @returns {number[]} Zeros for a silent sound, and nothing for an empty one.
 *
 * @example
 * ```js
 * computePeaks( [ [ 0 , 0 , 1 , -1 , 0.5 , 0.5 ] ] , 3 ) ; // [ 0 , 1 , 0.5 ]
 * ```
 */
const computePeaks = ( channels , count ) =>
{
    const length = channels[ 0 ]?.length ?? 0 ;

    if ( length === 0 || count < 1 )
    {
        return [] ;
    }

    const levels = Array.from( { length : count } , ( _ , rank ) =>
    {
        const start = Math.min( length - 1 , Math.floor( rank * length / count ) ) ;
        const end   = Math.max( start + 1 , Math.floor( ( rank + 1 ) * length / count ) ) ;
        const step  = Math.max( 1 , Math.floor( ( end - start ) / MAX_READS ) ) ;

        let energy = 0 ;
        let reads  = 0 ;

        for ( const samples of channels )
        {
            for ( let index = start ; index < end ; index += step )
            {
                energy += samples[ index ] ** 2 ;
                reads  += 1 ;
            }
        }

        return Math.sqrt( energy / reads ) ;
    } ) ;

    const loudest = Math.max( ...levels ) ;

    return loudest > 0 ? levels.map( level => level / loudest ) : levels ;
} ;

export default computePeaks ;
