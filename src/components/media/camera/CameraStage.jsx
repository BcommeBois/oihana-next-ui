import { MdLockOutline , MdNoPhotography , MdVideocamOff } from 'react-icons/md' ;

import cn from '../../../themes/helpers/cn' ;

import { STREAM_STATUS } from '../../../hooks/useMediaStream' ;

import Button from '../../Button' ;

const { BUSY , DENIED , ERROR , INSECURE , LIVE , NO_DEVICE } = STREAM_STATUS ;

const ICONS =
{
    [ BUSY      ] : MdVideocamOff ,
    [ DENIED    ] : MdNoPhotography ,
    [ ERROR     ] : MdVideocamOff ,
    [ INSECURE  ] : MdLockOutline ,
    [ NO_DEVICE ] : MdVideocamOff ,
} ;

const SENTENCES =
{
    [ BUSY      ] : 'Another application is using the camera. Close it, then try again.' ,
    [ DENIED    ] : 'The camera is blocked. Allow it in the settings of the browser or of the computer, then try again.' ,
    [ ERROR     ] : 'The camera could not start.' ,
    [ INSECURE  ] : 'The camera needs a secure address (HTTPS).' ,
    [ NO_DEVICE ] : 'No camera was found.' ,
} ;

/**
 * What the camera shows, the photo once it is taken, or why there is nothing to see.
 *
 * @module components/media/camera/CameraStage
 *
 * @param {Object} props
 * @param {Object} props.labels
 * @param {number} props.left - The seconds before the photo, `0` when none is waited for.
 * @param {boolean} props.mirrored - Shown as a mirror would.
 * @param {Function} props.onReady - The first image is there.
 * @param {Function} props.onRetry
 * @param {number} props.ratio - The width of the image over its height : its shape, unless the box has a height.
 * @param {?{ url : string }} props.shot - The photo taken.
 * @param {string} props.status - One of `STREAM_STATUS`.
 * @param {React.Ref} props.videoRef
 * @returns {React.JSX.Element}
 */
const CameraStage = ( { labels , left , mirrored , onReady , onRetry , ratio , shot , status , videoRef } ) =>
{
    const Icon = shot ? undefined : ICONS[ status ] ;

    return (
        <div className="relative min-h-0 flex-auto overflow-hidden bg-neutral text-neutral-content" style={ { aspectRatio : ratio } }>

            <video
                autoPlay
                className    = { cn( 'absolute inset-0 size-full object-contain' , mirrored && '-scale-x-100' , ( status !== LIVE || shot ) && 'invisible' ) }
                muted
                onLoadedData = { onReady }
                playsInline
                ref          = { videoRef }
            />

            { shot && (
                // biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise.
                <img alt={ labels.photo ?? 'The photo taken' } className="absolute inset-0 size-full object-contain" src={ shot.url } />
            ) }

            { left > 0 && (
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-9xl font-bold tabular-nums text-white text-shadow-lg">{ left }</span>
            ) }

            { !shot && status === STREAM_STATUS.STARTING && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm">
                    <span aria-hidden="true" className="loading loading-spinner loading-lg" />
                    { labels.starting ?? 'Opening the camera…' }
                </div>
            ) }

            { Icon && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <Icon aria-hidden="true" className="size-10 opacity-80" />
                    <p className="max-w-sm text-sm" role="alert">{ labels.errors?.[ status ] ?? SENTENCES[ status ] }</p>
                    { status !== INSECURE && (
                        <Button className="text-neutral-content" onClick={ onRetry } size="sm" style="outline">{ labels.retry ?? 'Try again' }</Button>
                    ) }
                </div>
            ) }

        </div>
    ) ;
} ;

CameraStage.displayName = 'CameraStage' ;

export default CameraStage ;
