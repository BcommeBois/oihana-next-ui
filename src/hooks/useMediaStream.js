'use client' ;

/**
 * The camera or the microphone of the device, open while it is needed and closed after.
 *
 * It opens when `active` and the page is shown ; every track is stopped when either
 * stops, and on unmount : the light of the camera does not stay on in a tab nobody
 * looks at. A recording of a voice goes on in another tab : that is `background`.
 * `status` says where it stands, each failure being one the reader can do
 * something about — or not.
 *
 * 🚨 HTTPS only, `localhost` aside. A site that sends `Permissions-Policy: camera=()`
 * is told `denied`, whatever the reader answers.
 *
 * @module hooks/useMediaStream
 *
 * @param {Object} [options]
 * @param {boolean} [options.active=true] - Open it.
 * @param {boolean|MediaTrackConstraints} [options.audio=false]
 * @param {boolean} [options.background=false] - Stay open while the page is hidden.
 * @param {boolean|MediaTrackConstraints} [options.video=false]
 * @returns {{ error : ?Error , retry : Function , status : string , stream : ?MediaStream }}
 *
 * @example
 * ```jsx
 * const { retry , status , stream } = useMediaStream( { active : open , video : { facingMode : 'user' } } ) ;
 * ```
 */

import { useEffect , useState } from 'react' ;

/**
 * `denied` : refused by the reader, the system or the site. `busy` : another application
 * holds it. `noDevice` : there is none, or it was unplugged. `insecure` : no HTTPS.
 *
 * @type {{ BUSY : string , DENIED : string , ERROR : string , IDLE : string , INSECURE : string , LIVE : string , NO_DEVICE : string , STARTING : string }}
 */
export const STREAM_STATUS = Object.freeze(
{
    BUSY      : 'busy' ,
    DENIED    : 'denied' ,
    ERROR     : 'error' ,
    IDLE      : 'idle' ,
    INSECURE  : 'insecure' ,
    LIVE      : 'live' ,
    NO_DEVICE : 'noDevice' ,
    STARTING  : 'starting' ,
} ) ;

const { BUSY , DENIED , ERROR , IDLE , INSECURE , LIVE , NO_DEVICE , STARTING } = STREAM_STATUS ;

const REASONS =
{
    AbortError           : BUSY ,
    NotAllowedError      : DENIED ,
    NotFoundError        : NO_DEVICE ,
    NotReadableError     : BUSY ,
    OverconstrainedError : NO_DEVICE ,
    SecurityError        : DENIED ,
} ;

const NOTHING = { error : null , status : IDLE , stream : null } ;

const close = stream =>
{
    for ( const track of stream.getTracks() )
    {
        track.stop() ;
    }
} ;

const useMediaStream = ( { active = true , audio = false , background = false , video = false } = {} ) =>
{
    const [ attempt , setAttempt ] = useState( 0 ) ;
    const [ state   , setState   ] = useState( NOTHING ) ;
    const [ visible , setVisible ] = useState( true ) ;

    const wanted = active && ( background || visible ) ;

    // The constraints are most often written in the render : their content says whether they changed.
    const asked = JSON.stringify( { audio , video } ) ;

    useEffect( () =>
    {
        const onChange = () => setVisible( document.visibilityState !== 'hidden' ) ;

        onChange() ;

        document.addEventListener( 'visibilitychange' , onChange ) ;
        return () => document.removeEventListener( 'visibilitychange' , onChange ) ;
    }
    , [] ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `attempt` is read by no line, it is what `retry` changes to open it again
    useEffect( () =>
    {
        if ( !wanted )
        {
            setState( NOTHING ) ;
            return ;
        }

        if ( !globalThis.isSecureContext )
        {
            setState( { ...NOTHING , status : INSECURE } ) ;
            return ;
        }

        if ( typeof navigator.mediaDevices?.getUserMedia !== 'function' )
        {
            setState( { ...NOTHING , status : NO_DEVICE } ) ;
            return ;
        }

        let left   = false ;
        let opened = null ;

        // Unplugged, or taken back by the system : stopping a track ourselves does not say it.
        const onEnded = () =>
        {
            if ( !left )
            {
                close( opened ) ;
                setState( { ...NOTHING , status : NO_DEVICE } ) ;
            }
        } ;

        setState( { ...NOTHING , status : STARTING } ) ;

        navigator.mediaDevices.getUserMedia( JSON.parse( asked ) ).then
        (
            stream =>
            {
                // It took longer to open than the reader to leave.
                if ( left )
                {
                    close( stream ) ;
                    return ;
                }

                opened = stream ;

                for ( const track of stream.getTracks() )
                {
                    track.addEventListener( 'ended' , onEnded ) ;
                }

                setState( { error : null , status : LIVE , stream } ) ;
            } ,
            error =>
            {
                if ( !left )
                {
                    setState( { error , status : REASONS[ error?.name ] ?? ERROR , stream : null } ) ;
                }
            }
        ) ;

        return () =>
        {
            left = true ;

            if ( opened )
            {
                close( opened ) ;
            }
        } ;
    }
    , [ asked , attempt , wanted ] ) ;

    return { ...state , retry : () => setAttempt( attempt + 1 ) } ;
} ;

export default useMediaStream ;
