'use client' ;

/**
 * The camera of {@link module:hooks/useMediaStream}, read by the engine of the
 * scanner : what {@link module:components/barcodes/BarcodeScanner} draws, without
 * the drawing.
 *
 * The camera and the engine start together. If the engine cannot start, the camera
 * is closed, and the status is `noEngine`. Changing `formats` or `engine` changes the engine alone : the camera
 * stays open.
 *
 * @module components/barcodes/hooks/useBarcodeScanner
 *
 * @param {Object} options
 * @param {boolean} [options.active=true] - Film and read.
 * @param {number} [options.dedupeDelay=1500] - How long a code stays out of view before it is reported again, in milliseconds.
 * @param {'auto'|'native'|'zxing'} [options.engine='auto']
 * @param {'environment'|'user'} [options.facingMode='environment']
 * @param {string[]} [options.formats] - Defaults to `SCANNER_FORMATS`.
 * @param {number} [options.interval=100] - The pause between two readings, in milliseconds.
 * @param {Function} [options.onDetect] - `( reading ) => void`.
 * @param {Function} [options.onError] - `( error , status ) => void`.
 * @param {Function} [options.onReady] - `( { engine , formats } ) => void`.
 * @param {React.RefObject} options.videoRef - The `<video>` that shows the camera.
 * @returns {{ retry : Function , status : string , toggleTorch : Function , torch : { available : boolean , on : boolean } }}
 *
 * @example
 * ```jsx
 * const videoRef = useRef( null ) ;
 *
 * const { status } = useBarcodeScanner( { onDetect : ( { value } ) => open( value ) , videoRef } ) ;
 *
 * return <video autoPlay muted playsInline ref={ videoRef } /> ;
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import normalizeScan from '../../../helpers/barcodes/normalizeScan' ;

import useMediaStream , { STREAM_STATUS } from '../../../hooks/useMediaStream' ;

import { SCANNER_FORMATS , createDetector } from '../engine' ;

import { DENIED , ERROR , IDLE , INSECURE , NO_CAMERA , NO_ENGINE , SCANNING , STARTING } from '../scannerStatus' ;

/** `HAVE_CURRENT_DATA` : there is a frame to read. */
const HAS_FRAME = 2 ;

const NO_TORCH = { available : false , on : false } ;

const STATUSES =
{
    [ STREAM_STATUS.BUSY      ] : NO_CAMERA ,
    [ STREAM_STATUS.DENIED    ] : DENIED ,
    [ STREAM_STATUS.ERROR     ] : ERROR ,
    [ STREAM_STATUS.IDLE      ] : IDLE ,
    [ STREAM_STATUS.INSECURE  ] : INSECURE ,
    [ STREAM_STATUS.LIVE      ] : STARTING ,
    [ STREAM_STATUS.NO_DEVICE ] : NO_CAMERA ,
    [ STREAM_STATUS.STARTING  ] : STARTING ,
} ;

const useBarcodeScanner =
({
    active      = true ,
    dedupeDelay = 1500 ,
    engine      = 'auto' ,
    facingMode  = 'environment' ,
    formats     = SCANNER_FORMATS ,
    interval    = 100 ,
    onDetect ,
    onError ,
    onReady ,
    videoRef ,
}) =>
{
    const [ attempt , setAttempt ] = useState( 0 ) ;
    const [ failure , setFailure ] = useState( null ) ;
    const [ filmed  , setFilmed  ] = useState( null ) ;
    const [ reader  , setReader  ] = useState( null ) ;
    const [ torch   , setTorch   ] = useState( NO_TORCH ) ;

    const { error , retry : reopen , status : camera , stream } = useMediaStream
    ({
        active : active && !failure ,
        video  : { facingMode : { ideal : facingMode } , height : { ideal : 720 } , width : { ideal : 1280 } } ,
    }) ;

    // Read by the loop, which none of them restarts.
    const latest = useRef( null ) ;

    useEffect( () =>
    {
        latest.current = { dedupeDelay , interval , onDetect , onError , onReady } ;
    }
    , [ dedupeDelay , interval , onDetect , onError , onReady ] ) ;

    const formatsKey = formats.join( ',' ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `attempt` is read by no line, it is what `retry` changes to load the engine again
    useEffect( () =>
    {
        setFailure( null ) ;
        setReader( null ) ;

        // Without HTTPS there is no camera, nor a native detector : the camera says so.
        if ( !active || !globalThis.isSecureContext )
        {
            return ;
        }

        let left = false ;

        const requested = formatsKey.split( ',' ) ;

        createDetector( requested , { engine } ).then
        (
            created =>
            {
                if ( !left )
                {
                    setReader( { ...created , formats : requested } ) ;
                }
            } ,
            reason =>
            {
                if ( !left )
                {
                    setFailure( reason ) ;
                }
            }
        ) ;

        return () =>
        {
            left = true ;
        } ;
    }
    , [ active , attempt , engine , formatsKey ] ) ;

    useEffect( () =>
    {
        const video = videoRef.current ;

        if ( !reader || !stream || !video )
        {
            return ;
        }

        const seen = new Map() ;

        let left  = false ;
        let timer = null ;

        const report = codes =>
        {
            const now = performance.now() ;

            for ( const code of codes )
            {
                const reading = normalizeScan( code ) ;
                const key     = `${ reading.format }:${ reading.value }` ;
                const before  = seen.get( key ) ;

                seen.set( key , now ) ;

                if ( before === undefined || now - before > latest.current.dedupeDelay )
                {
                    latest.current.onDetect?.( { ...reading , boundingBox : code.boundingBox , cornerPoints : code.cornerPoints } ) ;
                }
            }
        } ;

        const read = async () =>
        {
            let codes = [] ;

            if ( video.readyState >= HAS_FRAME )
            {
                try
                {
                    codes = await reader.detector.detect( video ) ;
                }
                catch
                {
                    // A frame that cannot be read is skipped : the next one may.
                }
            }

            // Closed, or paused by the screen, while this frame was being read.
            if ( left )
            {
                return ;
            }

            // Before the report : a handler that throws does not stop the reading.
            timer = setTimeout( read , latest.current.interval ) ;

            report( codes ) ;
        } ;

        const start = async () =>
        {
            video.srcObject = stream ;
            await video.play().catch( () => null ) ;

            if ( left )
            {
                return ;
            }

            const [ track ] = stream.getVideoTracks() ;

            setTorch( { available : Boolean( track?.getCapabilities?.().torch ) , on : false } ) ;
            setFilmed( stream ) ;

            latest.current.onReady?.( { engine : reader.engine , formats : reader.formats } ) ;

            read() ;
        } ;

        start() ;

        return () =>
        {
            left = true ;
            clearTimeout( timer ) ;
            video.srcObject = null ;
            setFilmed( null ) ;
        } ;
    }
    , [ reader , stream , videoRef ] ) ;

    let status = STATUSES[ camera ] ;

    if ( failure )
    {
        status = NO_ENGINE ;
    }
    else if ( stream && filmed === stream )
    {
        status = SCANNING ;
    }

    const reason = failure ?? error ;

    useEffect( () =>
    {
        if ( reason )
        {
            latest.current.onError?.( reason , status ) ;
        }
    }
    , [ reason , status ] ) ;

    const retry = () =>
    {
        if ( failure )
        {
            setAttempt( attempt + 1 ) ;
        }
        else
        {
            reopen() ;
        }
    } ;

    const toggleTorch = async () =>
    {
        const on = !torch.on ;

        try
        {
            await stream?.getVideoTracks()[ 0 ]?.applyConstraints( { advanced : [ { torch : on } ] } ) ;
            setTorch( { available : true , on } ) ;
        }
        catch
        {
            setTorch( NO_TORCH ) ;
        }
    } ;

    return { retry , status , toggleTorch , torch } ;
} ;

export default useBarcodeScanner ;
