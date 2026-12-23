import computePeaks from './computePeaks' ;

/**
 * How many values are read by default : more bars than a player has room for.
 * @type {number}
 */
export const PEAKS_COUNT = 200 ;

/**
 * The rate the sound is decoded at, in hertz : the lowest every browser takes.
 * Its loudness needs no more, and a decoded sound is kept whole in memory.
 * @type {number}
 */
const SAMPLE_RATE = 8000 ;

/**
 * Reads a sound whole and gives its waveform.
 *
 * **It downloads the whole file**, and decodes it in memory : for a short sound,
 * or for a file the reader is about to send. For the others, have the server
 * work them out once.
 *
 * @module helpers/audio/readPeaks
 *
 * @param {string|Blob} source - An address — on another server, it has to allow this page (CORS) — or a file.
 * @param {Object} [options]
 * @param {number} [options.count=200] - How many values to give.
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<number[]>} From `0` to `1`, the loudest passage being `1`. Rejected when the file cannot be reached or decoded.
 *
 * @example
 * ```js
 * const peaks = await readPeaks( file ) ;
 * ```
 */
const readPeaks = async ( source , { count = PEAKS_COUNT , signal } = {} ) =>
{
    const Context = globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext ;

    if ( !Context )
    {
        throw new Error( 'This browser cannot decode a sound.' ) ;
    }

    let file = source ;

    if ( typeof source === 'string' )
    {
        file = await fetch( source , { signal } ) ;

        if ( !file.ok )
        {
            throw new Error( `The sound could not be read : ${ file.status }.` ) ;
        }
    }

    const bytes = await file.arrayBuffer() ;

    signal?.throwIfAborted() ;

    // Offline : it asks for no gesture of the reader, and holds no audio device.
    const sound = await new Context( 1 , 1 , SAMPLE_RATE ).decodeAudioData( bytes ) ;

    signal?.throwIfAborted() ;

    return computePeaks( Array.from( { length : sound.numberOfChannels } , ( _ , channel ) => sound.getChannelData( channel ) ) , count ) ;
} ;

export default readPeaks ;
