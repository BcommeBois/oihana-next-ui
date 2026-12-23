'use client' ;

/**
 * Records a voice : opens the microphone, listens to it, and gives a file. For a field
 * ready to use, {@link module:components/media/AudioRecorder}.
 *
 * The microphone is open while it records, a pause included, and closed after. It goes
 * on when the page is hidden ; the screen stays on, for a phone cuts the microphone when
 * it goes off. When it is cut all the same, what was said is given.
 *
 * 🚨 HTTPS only, `localhost` aside, and never on a site that sends `Permissions-Policy: microphone=()`.
 *
 * @module hooks/useAudioRecorder
 *
 * @param {Object} [options]
 * @param {number} [options.bitrate=64000] - In bits per second : half a megabyte for each minute.
 * @param {?number} [options.maxDuration=300] - In seconds. It stops there by itself, and the note is given. `null` for no end.
 * @param {string} [options.name='note'] - The start of the name of the file.
 * @param {Function} [options.onRecord] - `( { duration , file , peaks } , reason ) => void` ; the reason is one of `RECORDING_ENDS`.
 * @returns {{ cancel : Function , elapsed : number , levels : number[] , pause : Function , resume : Function , silent : boolean , start : Function , status : string , stop : Function }}
 * `levels` : the last ones, from `0` to `1`, to be drawn. `silent` : nothing was heard for three seconds.
 *
 * @example
 * ```jsx
 * const { elapsed , start , status , stop } = useAudioRecorder( { onRecord : ( { file } ) => send( file ) } ) ;
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import createLevelMeter from '../helpers/audio/createLevelMeter' ;
import createRecording  , { LEVELS_PER_SECOND , RECORDING_ENDS } from '../helpers/audio/createRecording' ;
import recordingType    from '../helpers/audio/recordingType' ;
import { resumeAudio }  from '../helpers/audio/sharedAudioContext' ;
import pagePlayback     from '../helpers/players/pagePlayback' ;

import useMediaStream , { STREAM_STATUS } from './useMediaStream' ;
import useWakeLock    from './useWakeLock' ;

/**
 * Where a recording stands : the states of the microphone, and three more.
 */
export const RECORDER_STATUS = Object.freeze(
{
    ...STREAM_STATUS ,
    PAUSED      : 'paused' ,
    RECORDING   : 'recording' ,
    UNSUPPORTED : 'unsupported' ,
} ) ;

const { ERROR , IDLE , LIVE , PAUSED , RECORDING , STARTING , UNSUPPORTED } = RECORDER_STATUS ;

/**
 * More levels than a drawing has room for.
 * @type {number}
 */
const WINDOW = 240 ;

/**
 * Under this level nobody speaks ; for this long, in seconds, the reader is told.
 */
const QUIET       = 0.01 ;
const QUIET_DELAY = 3 ;

const NOTHING = { elapsed : 0 , levels : [] , silent : false } ;

const useAudioRecorder = ( { bitrate = 64000 , maxDuration = 300 , name = 'note' , onRecord } = {} ) =>
{
    const [ asked , setAsked ] = useState( false ) ;
    const [ live  , setLive  ] = useState( NOTHING ) ;
    const [ phase , setPhase ] = useState( null ) ;

    const recording = useRef( null ) ;
    const options   = useRef( null ) ;

    useEffect( () =>
    {
        options.current = { bitrate , maxDuration , name , onRecord } ;
    } ) ;

    const { retry , status , stream } = useMediaStream( { active : asked , audio : true , background : true } ) ;

    useWakeLock( { enabled : phase === RECORDING || phase === PAUSED } ) ;

    // Left in the middle : the note is not wanted any more.
    useEffect( () => () =>
    {
        recording.current?.cancel() ;
        recording.current = null ;
    }
    , [] ) ;

    useEffect( () =>
    {
        if ( !stream )
        {
            return undefined ;
        }

        let current ;

        try
        {
            current = createRecording( stream , options.current ) ;
        }
        catch
        {
            setPhase( ERROR ) ;
            setAsked( false ) ;
            return undefined ;
        }

        const meter = createLevelMeter( stream ) ;

        let heardAt = 0 ;
        let paused  = false ;

        const timer = setInterval( () =>
        {
            const elapsed = current.elapsed() ;

            // Paused, the time does not move.
            if ( paused )
            {
                return ;
            }

            if ( meter )
            {
                const level = meter.read() ;

                current.addLevel( level ) ;

                if ( level >= QUIET )
                {
                    heardAt = elapsed ;
                }
            }

            setLive( { elapsed , levels : current.window( WINDOW ) , silent : meter !== null && elapsed - heardAt >= QUIET_DELAY } ) ;

            if ( options.current.maxDuration && elapsed >= options.current.maxDuration )
            {
                current.stop( RECORDING_ENDS.LIMIT ) ;
            }
        }
        , 1000 / LEVELS_PER_SECOND ) ;

        const close = () =>
        {
            clearInterval( timer ) ;
            meter?.close() ;
        } ;

        const mine =
        {
            ...current ,
            pause  : () =>
            {
                paused = true ;
                current.pause() ;
            } ,
            resume : () =>
            {
                paused  = false ;
                heardAt = current.elapsed() ;
                current.resume() ;
            } ,
        } ;

        recording.current = mine ;

        setLive( NOTHING ) ;
        setPhase( RECORDING ) ;

        current.ended.then( result =>
        {
            close() ;

            // The component is gone.
            if ( recording.current !== mine )
            {
                return ;
            }

            recording.current = null ;

            setAsked( false ) ;
            setPhase( null ) ;

            if ( result )
            {
                const { reason , ...note } = result ;
                options.current.onRecord?.( note , reason ) ;
            }
        } ) ;

        return () =>
        {
            close() ;

            // The microphone is gone : not every browser ends the recording with it. Already over, this does nothing.
            current.stop( RECORDING_ENDS.CUT ) ;
        } ;
    }
    , [ stream ] ) ;

    const start = () =>
    {
        // Without HTTPS, the microphone says why itself.
        if ( globalThis.isSecureContext && !recordingType() )
        {
            setPhase( UNSUPPORTED ) ;
            return ;
        }

        // Within the press : a browser lets the sound be measured from there only.
        resumeAudio() ;

        // What was playing would be in the note.
        const turn = { pause : () => {} } ;
        pagePlayback.claim( turn ) ;
        pagePlayback.release( turn ) ;

        setPhase( null ) ;
        setAsked( true ) ;

        if ( asked )
        {
            retry() ;
        }
    } ;

    const cancel = () =>
    {
        if ( recording.current )
        {
            recording.current.cancel() ;
            return ;
        }

        setPhase( null ) ;
        setAsked( false ) ;
    } ;

    const pause = () =>
    {
        recording.current?.pause() ;
        setPhase( PAUSED ) ;
    } ;

    const resume = () =>
    {
        recording.current?.resume() ;
        setPhase( RECORDING ) ;
    } ;

    return {
        ...live ,
        cancel ,
        pause ,
        resume ,
        start ,
        status : phase ?? ( !asked ? IDLE : status === LIVE || status === IDLE ? STARTING : status ) ,
        stop   : () => recording.current?.stop() ,
    } ;
} ;

export default useAudioRecorder ;
