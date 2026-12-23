import { getAudioContext } from './sharedAudioContext' ;

/**
 * How many samples are looked at each time, a power of two : a little less than a
 * tenth of a second.
 * @type {number}
 */
const SAMPLES = 4096 ;

/**
 * Measures how loud a stream is, now. It only listens : nothing is heard, and the
 * stream is not changed.
 *
 * @module helpers/audio/createLevelMeter
 *
 * @param {MediaStream} stream
 * @returns {?{ close : Function , read : function(): number }} `read()` gives a level from `0` to `1`, a voice being most often under `0.3`. `null` when this browser cannot measure it.
 *
 * @example
 * ```js
 * const meter = createLevelMeter( stream ) ;
 *
 * meter?.read() ; // 0.08
 * meter?.close() ;
 * ```
 */
const createLevelMeter = stream =>
{
    try
    {
        const context  = getAudioContext() ;
        const analyser = context.createAnalyser() ;
        const source   = context.createMediaStreamSource( stream ) ;
        const samples  = new Float32Array( SAMPLES ) ;

        analyser.fftSize = SAMPLES ;
        source.connect( analyser ) ;

        return {
            close : () => source.disconnect() ,
            read  : () =>
            {
                analyser.getFloatTimeDomainData( samples ) ;

                return Math.sqrt( samples.reduce( ( energy , sample ) => energy + sample ** 2 , 0 ) / SAMPLES ) ;
            } ,
        } ;
    }
    catch
    {
        // No Web Audio, or a microphone whose rate it does not take : the sound is recorded all the same.
        return null ;
    }
} ;

export default createLevelMeter ;
