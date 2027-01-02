'use client' ;

/**
 * CameraCapture — a photo taken with the camera of the device, in the page.
 *
 * The camera shows, a button takes the photo, which stays on the screen : take it again,
 * or keep it. `onCapture` gets the file once it is kept ; nothing is recorded nor sent
 * before.
 *
 * On a phone, the camera of the system takes much better photos : this one is for a
 * computer. {@link module:components/media/PhotoCapture} chooses between the two, with
 * its `webcam`.
 *
 * - **What faces the reader is shown as in a mirror, and the photo is not** : a text held
 *   to the camera can be read in it. `mirror={ false }` shows it as it is, for a document
 *   or an object.
 * - The camera films only while the component is there, `active`, and the page shown.
 * - With several cameras, a list chooses one. It is remembered as long as the page is there.
 * - It takes the shape of the image, or fills the height it is given : `className="h-96"`.
 *
 * 🚨 HTTPS only, `localhost` aside, and never on a site that sends `Permissions-Policy: camera=()`.
 *
 * @module components/media/CameraCapture
 *
 * @example
 * ```jsx
 * <CameraCapture className="rounded-box" onCapture={ ( { file } ) => setPhoto( file ) } />
 *
 * // Three seconds to get ready
 * <CameraCapture className="h-96" countdown={ 3 } onCapture={ keep } />
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import { MdClose , MdPhotoCamera } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { TOOLBAR_SELECT } from '../../themes/components/select' ;

import cn from '../../themes/helpers/cn' ;

import useI18n         from '../../contexts/locale/useI18n' ;
import NO_LOCALE       from '../../contexts/locale/noLocale' ;
import useMediaDevices from '../../hooks/useMediaDevices' ;
import useMediaStream  , { STREAM_STATUS } from '../../hooks/useMediaStream' ;

import fileStamp    from '../../helpers/files/fileStamp' ;
import captureFrame from '../../helpers/images/captureFrame' ;

import Button from '../Button' ;

import CameraStage from './camera/CameraStage' ;

const BACK = 'environment' ;

/**
 * The size asked for : a camera gives the closest one it has.
 */
const SIZE = { height : { ideal : 1080 } , width : { ideal : 1920 } } ;

/**
 * The shape of the image before the camera says its own.
 */
const RATIO = 16 / 9 ;

/**
 * The camera chosen in the list, as long as the page is there.
 */
const remembered = { camera : null } ;

/**
 * @param {Object} props
 * @param {boolean} [props.active=true] - Film. `false` stops the camera.
 * @param {boolean} [props.autoFocus=false] - Give the focus to the button once the camera shows, in a dialog most often.
 * @param {string} [props.className]
 * @param {number} [props.countdown=0] - The seconds between the press and the photo.
 * @param {'user'|'environment'} [props.facingMode='user'] - The side of the camera, where there are two.
 * @param {boolean} [props.mirror=true] - Show what faces the reader as in a mirror. The photo never is.
 * @param {Function} [props.onCapture] - `( { file , height , width } ) => void`, once the photo is kept.
 * @param {Function} [props.onChooseFile] - Shows a « Choose a file » button, and is called when it is pressed.
 * @param {string} [props.path='components.cameraCapture'] - i18n path of the labels.
 * @returns {React.JSX.Element}
 */
const CameraCapture =
({
    active     = true ,
    autoFocus  = false ,
    className ,
    countdown  = 0 ,
    facingMode = 'user' ,
    mirror     = true ,
    onCapture ,
    onChooseFile ,
    path       = 'components.cameraCapture' ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const videoRef   = useRef( null ) ;
    const shutterRef = useRef( null ) ;
    const keepRef    = useRef( null ) ;

    // The buttons take the place of one another : the focus goes to the next one, once for each press.
    const follows = useRef( autoFocus ) ;

    const [ camera , setCamera ] = useState( remembered.camera ) ;
    const [ failed , setFailed ] = useState( false ) ;
    const [ left   , setLeft   ] = useState( 0 ) ;
    const [ ratio  , setRatio  ] = useState( RATIO ) ;
    const [ shot   , setShot   ] = useState( null ) ;
    const [ shown  , setShown  ] = useState( null ) ;

    const { retry , status , stream } = useMediaStream
    ({
        active ,
        video : { ...SIZE , ...camera ? { deviceId : { exact : camera } } : { facingMode : { ideal : facingMode } } } ,
    }) ;

    const cameras = useMediaDevices( 'videoinput' , stream ) ;

    const settings = stream?.getVideoTracks()[ 0 ]?.getSettings?.() ;

    // The first image of this stream is there, not of the one before.
    const ready = status === STREAM_STATUS.LIVE && shown === stream ;

    useEffect( () =>
    {
        const video = videoRef.current ;

        video.srcObject = stream ;

        if ( stream )
        {
            // Refused in a page nobody touched yet : `autoPlay` tries again.
            video.play().catch( () => null ) ;
        }

        return () =>
        {
            video.srcObject = null ;
        } ;
    }
    , [ stream ] ) ;

    useEffect( () => () =>
    {
        if ( shot )
        {
            URL.revokeObjectURL( shot.url ) ;
        }
    }
    , [ shot ] ) ;

    useEffect( () =>
    {
        if ( follows.current && ( ready || shot ) )
        {
            follows.current = false ;
            ( shot ? keepRef : shutterRef ).current?.focus() ;
        }
    }
    , [ ready , shot ] ) ;

    const shoot = async () =>
    {
        setFailed( false ) ;

        try
        {
            const taken = await captureFrame( videoRef.current , `photo-${ fileStamp() }` ) ;
            setShot( { ...taken , url : URL.createObjectURL( taken.file ) } ) ;
        }
        catch
        {
            setFailed( true ) ;
        }
    } ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: one second of the countdown at a time, `shoot` is the one of this render
    useEffect( () =>
    {
        if ( left === 0 )
        {
            return ;
        }

        // The camera stopped, or the page was hidden.
        if ( !ready )
        {
            setLeft( 0 ) ;
            return ;
        }

        const timer = setTimeout( () =>
        {
            setLeft( left - 1 ) ;

            if ( left === 1 )
            {
                shoot() ;
            }
        }
        , 1000 ) ;

        return () => clearTimeout( timer ) ;
    }
    , [ left , ready ] ) ;

    const onShutter = () =>
    {
        follows.current = true ;

        if ( left > 0 )
        {
            setLeft( 0 ) ;
        }
        else if ( countdown > 0 )
        {
            setFailed( false ) ;
            setLeft( countdown ) ;
        }
        else
        {
            shoot() ;
        }
    } ;

    const onRelease = () =>
    {
        follows.current = true ;
        setShot( null ) ;
    } ;

    const onKeep = () =>
    {
        const { file , height , width } = shot ;

        onRelease() ;
        onCapture?.( { file , height , width } ) ;
    } ;

    const onReady = event =>
    {
        const { videoHeight , videoWidth } = event.currentTarget ;

        setRatio( videoWidth / videoHeight || RATIO ) ;
        setShown( stream ) ;
    } ;

    const choose = id =>
    {
        remembered.camera = id ;
        setCamera( id ) ;
    } ;

    const onRetry = () =>
    {
        // The camera chosen may be the one that is not there any more.
        choose( null ) ;
        retry() ;
    } ;

    return (
        <section aria-label={ labels.region ?? 'Take a photo' } className={ cn( 'flex min-h-0 flex-col overflow-hidden bg-base-200' , className ) } data-status={ status }>

            <CameraStage
                labels   = { labels }
                left     = { left }
                mirrored = { mirror && settings?.facingMode !== BACK }
                onReady  = { onReady }
                onRetry  = { onRetry }
                ratio    = { ratio }
                shot     = { shot }
                status   = { status }
                videoRef = { videoRef }
            />

            { failed && <p className="px-4 pt-3 text-center text-sm text-error" role="alert">{ labels.failed ?? 'The photo could not be taken. Try again.' }</p> }

            { shot ? (
                <div className="flex items-center justify-center gap-3 p-3">
                    <Button onClick={ onRelease } style="ghost">{ labels.retake ?? 'Take it again' }</Button>
                    <Button color="primary" onClick={ onKeep } ref={ keepRef }>{ labels.keep ?? 'Keep' }</Button>
                </div>
            ) : (
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 p-3">
                    <div className="min-w-0">
                        { cameras.length > 1 && (
                            <select
                                aria-label = { labels.camera ?? 'Camera' }
                                className  = { cn( TOOLBAR_SELECT , 'w-full max-w-56' ) }
                                onChange   = { event => choose( event.target.value ) }
                                value      = { camera ?? settings?.deviceId ?? '' }
                            >
                                { cameras.map( ( { id , label } , index ) => <option key={ id } value={ id }>{ label || format( labels.cameraName ?? 'Camera {0}' , index + 1 ) }</option> ) }
                            </select>
                        ) }
                    </div>
                    <Button
                        color    = "primary"
                        disabled = { !ready }
                        icon     = { left > 0 ? MdClose : MdPhotoCamera }
                        onClick  = { onShutter }
                        ref      = { shutterRef }
                        shape    = "circle"
                        size     = "lg"
                        title    = { left > 0 ? labels.stop ?? 'Stop the countdown' : labels.take ?? 'Take the photo' }
                    />
                    <div className="flex min-w-0 justify-end">
                        { onChooseFile && <Button onClick={ onChooseFile } size="sm" style="ghost">{ labels.file ?? 'Choose a file' }</Button> }
                    </div>
                </div>
            ) }

            <span aria-live="assertive" className="sr-only">{ left > 0 ? left : shot ? labels.taken ?? 'The photo is taken.' : '' }</span>

        </section>
    ) ;
} ;

CameraCapture.displayName = 'CameraCapture' ;

export default CameraCapture ;
