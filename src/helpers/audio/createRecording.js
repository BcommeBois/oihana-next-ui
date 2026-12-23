import fileStamp from '../files/fileStamp' ;

import computePeaks    from './computePeaks' ;
import { PEAKS_COUNT } from './readPeaks' ;
import recordingType   from './recordingType' ;

/**
 * Why a recording is over : asked for, its longest length reached, or the microphone gone.
 * @type {Readonly<{ CUT : string , LIMIT : string , STOP : string }>}
 */
export const RECORDING_ENDS = Object.freeze( { CUT : 'cut' , LIMIT : 'limit' , STOP : 'stop' } ) ;

/**
 * How many levels are kept for one second.
 * @type {number}
 */
export const LEVELS_PER_SECOND = 10 ;

/**
 * The loudest level the live drawing expects : a voice fills it, a breath does not.
 * @type {number}
 */
const LOUD = 0.12 ;

/** Three decimals draw any bar. */
const PRECISION = 1000 ;

const round = value => Math.round( value * PRECISION ) / PRECISION ;

/**
 * Records a stream until it is stopped, and gives a file, its length and its waveform.
 *
 * 🔑 The length is measured here, without the pauses : a file written by a browser does
 * not always say its own. The waveform comes from the levels given on the way, so the
 * file is not read again.
 *
 * @module helpers/audio/createRecording
 *
 * @param {MediaStream} stream
 * @param {Object} [options]
 * @param {number} [options.bitrate] - In bits per second.
 * @param {string} [options.name='note'] - The start of the name of the file : the date and the time follow.
 * @param {function(): number} [options.now] - A clock, in milliseconds.
 * @returns {{ addLevel : Function , cancel : Function , elapsed : Function , ended : Promise<?Object> , pause : Function , resume : Function , stop : Function , window : Function }}
 * `ended` gives `{ duration , file , peaks , reason }`, or `null` once cancelled.
 *
 * @example
 * ```js
 * const recording = createRecording( stream , { bitrate : 64000 } ) ;
 *
 * recording.stop() ;
 *
 * const { duration , file } = await recording.ended ;
 * ```
 */
const createRecording = ( stream , { bitrate , name = 'note' , now = () => performance.now() } = {} ) =>
{
    const { extension , mimeType , type } = recordingType() ;

    const recorder = new MediaRecorder( stream , { audioBitsPerSecond : bitrate , mimeType } ) ;

    const chunks = [] ;
    const levels = [] ;

    let before    = 0 ;
    let cancelled = false ;
    let loudest   = LOUD ;
    let reason    = RECORDING_ENDS.CUT ;
    let since     = null ;

    const elapsed = () => ( before + ( since === null ? 0 : now() - since ) ) / 1000 ;

    const hold = () =>
    {
        before = elapsed() * 1000 ;
        since  = null ;
    } ;

    const end = why =>
    {
        if ( recorder.state !== 'inactive' )
        {
            hold() ;
            reason = why ;
            recorder.stop() ;
        }
    } ;

    const ended = new Promise( resolve =>
    {
        recorder.addEventListener( 'dataavailable' , ( { data } ) => chunks.push( data ) ) ;

        recorder.addEventListener( 'stop' , () =>
        {
            hold() ;

            const blob = new Blob( chunks , { type } ) ;

            resolve( cancelled || blob.size === 0 ? null :
            {
                duration : round( elapsed() ) ,
                file     : new File( [ blob ] , `${ name }-${ fileStamp() }.${ extension }` , { type } ) ,
                peaks    : levels.length > 0 ? computePeaks( [ levels ] , PEAKS_COUNT ).map( round ) : undefined ,
                reason ,
            } ) ;
        } ) ;
    } ) ;

    // Written in one piece at the end : in several, the file says neither its length nor where to go in it.
    recorder.start() ;
    since = now() ;

    return {

        /** The level of now. A tab in the background is late : the moments missed take the one that comes after. */
        addLevel : level =>
        {
            const rank = Math.floor( elapsed() * LEVELS_PER_SECOND ) ;

            while ( levels.length <= rank )
            {
                levels.push( level ) ;
            }

            loudest = Math.max( loudest , level ) ;
        } ,

        cancel : () =>
        {
            cancelled = true ;
            end( RECORDING_ENDS.STOP ) ;
        } ,

        elapsed ,
        ended ,

        pause : () =>
        {
            if ( recorder.state === 'recording' )
            {
                recorder.pause() ;
                hold() ;
            }
        } ,

        resume : () =>
        {
            if ( recorder.state === 'paused' )
            {
                recorder.resume() ;
                since = now() ;
            }
        } ,

        stop : ( why = RECORDING_ENDS.STOP ) => end( why ) ,

        /** The last levels, from `0` to `1`, to be drawn. */
        window : count => levels.slice( -count ).map( level => level / loudest ) ,
    } ;
} ;

export default createRecording ;
