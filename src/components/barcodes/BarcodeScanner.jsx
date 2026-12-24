'use client' ;

import { useEffect , useRef } from 'react' ;

import { MdErrorOutline , MdFlashOff , MdFlashOn , MdLockOutline , MdNoPhotography , MdPhotoLibrary , MdVideocamOff } from 'react-icons/md' ;

import cn from '../../themes/helpers/cn' ;

import Button            from '../Button' ;
import Loading           from '../Loading' ;
import PhotoReadingPanel from './PhotoReadingPanel' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useBarcodeScanner from './hooks/useBarcodeScanner' ;
import usePhotoReading   from './hooks/usePhotoReading' ;


import { DENIED , ERROR , IDLE , INSECURE , NO_CAMERA , NO_ENGINE , PHOTO_READING , SCANNING , STARTING } from './scannerStatus' ;

export { DENIED , ERROR , IDLE , INSECURE , NO_CAMERA , NO_ENGINE , SCANNING , STARTING } from './scannerStatus' ;

const ICONS =
{
    [ DENIED    ] : MdNoPhotography ,
    [ ERROR     ] : MdVideocamOff ,
    [ INSECURE  ] : MdLockOutline ,
    [ NO_CAMERA ] : MdVideocamOff ,
    [ NO_ENGINE ] : MdErrorOutline ,
} ;

/**
 * BarcodeScanner — the camera, reading codes.
 *
 * Films with the back camera and reports every code it reads through
 * `onDetect( reading )`. It reads
 * QR codes and the linear formats the library draws by default ; `formats`
 * narrows or widens that, under the names of the Barcode Detection API.
 *
 * 🔑 **Two engines, one API.** Where the browser has its own `BarcodeDetector`
 * reading every requested format — Chrome on Android — it is used ; everywhere
 * else — every iPhone, Firefox, Chrome on Windows, and on macOS as soon as `upc_a`
 * is asked for, which the default formats do — ZXing compiled to
 * WebAssembly, through the optional peer `zxing-wasm`, loaded only then.
 * Its binary is served by the application (`oihana-copy-zxing-wasm`) and kept by
 * the offline service worker ; `preloadScanner()` fetches it ahead of need.
 * `onReady( { engine } )` says which one runs.
 *
 * 🔑 **The same reading from either engine.** The two disagree on GS1 — a native
 * detector may put the symbology identifier in the text (`]C1…` on Android),
 * ZXing keeps it apart — so every reading goes through
 * {@link module:helpers/barcodes/normalizeScan} :
 *
 * - `value` : the data alone, the field to use ;
 * - `rawValue` : the text as the engine gave it, untouched ;
 * - `format` : under the names of the Barcode Detection API (a GS1-128 is a `code_128`) ;
 * - `symbology` : the AIM identifier (`]C1`, `]E0`…) when known ;
 * - `gs1` and `elements` : whether the code carries GS1 data, and its elements `[ { ai , data } ]` ;
 * - `cornerPoints` and `boundingBox` : where it was, in the video's pixels.
 *
 * 🔑 **The camera is held only while it films.** It opens when `active` and the
 * page is shown, and every track is stopped when either stops, and on unmount :
 * a hidden tab does not keep the camera light on, nor drain the battery. It is
 * the camera of {@link module:hooks/useMediaStream}, as for a photo.
 *
 * 🔑 **One code, one call.** A code held in view is read many times a second ;
 * it is reported once, then again only after it has left the view for
 * `dedupeDelay` milliseconds. The same code read by both engines is the same
 * `value`, so it counts once.
 *
 * 🔑 **`photo` offers a photo instead of the camera** : a label received by mail, a computer
 * without a camera, a camera refused. Its button is on the video, and on the screens that say
 * why there is none. One code goes to `onDetect`, with `source` at `'photo'` ; several are listed, and the
 * user chooses. The photo stays on the device.
 *
 * It draws its own states — opening, refused, no camera, no engine, no HTTPS — with a
 * retry where one can help. It makes no sound : pair it with
 * `useFeedbackSignal` if the screen wants one.
 *
 * ⚠️ **HTTPS only**, as every camera on the web : `localhost` counts as secure,
 * a phone reaching a computer by its address over plain HTTP does not.
 *
 * @module components/barcodes/BarcodeScanner
 *
 * @example
 * ```jsx
 * <BarcodeScanner onDetect={ ( { rawValue , format } ) => open( rawValue , format ) } />
 *
 * // Only product codes, paused while a sheet is open
 * <BarcodeScanner active={ !sheetOpen } formats={ [ 'ean_13' , 'ean_8' ] } onDetect={ addToCart } />
 * ```
 *
 * @param {Object} props
 * @param {boolean} [props.active=true] - Film and read. `false` stops the camera.
 * @param {string} [props.ariaLabel] - The name of the region. Defaults to the i18n `label` key read at `path`.
 * @param {React.ReactNode} [props.children] - Drawn over the video, under the states : a hint, a counter.
 * @param {string} [props.className] - Additional classes on the frame. It is `aspect-[3/4]` on a phone and `aspect-video` from `sm`.
 * @param {number} [props.dedupeDelay=1500] - How long a code must stay out of view before it is reported again, in milliseconds.
 * @param {'auto'|'native'|'zxing'} [props.engine='auto'] - The engine. `zxing` forces the WebAssembly one, the path of every iPhone.
 * @param {'environment'|'user'} [props.facingMode='environment'] - The back or the front camera.
 * @param {string[]} [props.formats] - The formats to read, by the camera and in a photo. Defaults to `SCANNER_FORMATS`, and to `PHOTO_FORMATS` for a photo.
 * @param {number} [props.interval=100] - The pause between two readings, in milliseconds : ten a second is plenty, and spares the battery.
 * @param {Function} [props.onDetect] - `( { value , rawValue , format , symbology , gs1 , elements , cornerPoints , boundingBox } ) => void`.
 * @param {Function} [props.onError] - `( error , status ) => void`, when the camera or the engine fails.
 * @param {Function} [props.onReady] - `( { engine , formats } ) => void`, once the camera films and the engine reads.
 * @param {string} [props.path='components.barcode.scanner'] - i18n path of the labels.
 * @param {boolean} [props.photo=false] - Offer to read a photo, by {@link module:components/barcodes/engine/detectInImage}.
 * @param {boolean} [props.showTorch=true] - Offer the torch where the camera has one (Chrome on Android).
 * @param {boolean} [props.showViewfinder=true] - Draw the frame to aim with.
 */
const BarcodeScanner =
({
    active         = true ,
    ariaLabel ,
    children ,
    className ,
    dedupeDelay    = 1500 ,
    engine         = 'auto' ,
    facingMode     = 'environment' ,
    formats ,
    interval       = 100 ,
    onDetect ,
    onError ,
    onReady ,
    path           = 'components.barcode.scanner' ,
    photo          = false ,
    showTorch      = true ,
    showViewfinder = true ,

    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const videoRef = useRef( null ) ;

    const buttonRef = useRef( null ) ;
    const fileRef   = useRef( null ) ;

    const chosen = usePhotoReading( { active : active && photo , engine , formats , onDetect } ) ;

    const showsPhoto = chosen.status !== IDLE ;

    const { retry , status , toggleTorch , torch } = useBarcodeScanner
    ({
        // The camera waits while the codes of a photo are chosen from, not for the time of a reading.
        active : active && ( !showsPhoto || chosen.status === PHOTO_READING ) ,
        dedupeDelay ,
        engine ,
        facingMode ,
        formats ,
        interval ,
        onDetect : showsPhoto ? undefined : onDetect ,
        onError ,
        onReady ,
        videoRef ,
    }) ;

    // Back from a photo, the focus returns to the button it left.
    useEffect( () =>
    {
        if ( showsPhoto )
        {
            return () => buttonRef.current?.focus() ;
        }
    }
    , [ showsPhoto ] ) ;

    const pickPhoto = () => fileRef.current?.click() ;

    const onPick = event =>
    {
        const [ file ] = event.target.files ;

        chosen.read( file ) ;

        // The same photo can be chosen again.
        event.target.value = '' ;
    } ;

    const photoLabels = labels.photo ?? {} ;

    const Icon     = ICONS[ status ] ;
    const failed   = Boolean( Icon ) ;
    const message  = status === DENIED ? `${ labels.denied ?? '' } ${ labels.deniedHelp ?? '' }` : labels[ status ] ?? labels.error ;
    const scanning = status === SCANNING ;

    const photoButton = photo && active && !showsPhoto && status !== NO_ENGINE && (
        <Button
            className = { cn( 'text-neutral-content' , !failed && 'absolute bottom-3 left-3 bg-neutral/60' ) }
            icon      = { MdPhotoLibrary }
            onClick   = { pickPhoto }
            ref       = { buttonRef }
            size      = "sm"
            style     = "outline"
        >
            { photoLabels.read ?? 'Read a photo' }
        </Button>
    ) ;

    return (
        <section
            aria-label = { ariaLabel ?? labels.label ?? 'Code reader' }
            className  = { cn( 'relative aspect-[3/4] overflow-hidden rounded-box bg-neutral text-neutral-content sm:aspect-video' , className ) }
            data-status = { status }
            { ...rest }
        >
            <video
                autoPlay
                className   = { cn( 'absolute inset-0 h-full w-full object-cover' , !scanning && 'invisible' ) }
                muted
                playsInline
                ref         = { videoRef }
            />

            { scanning && showViewfinder && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="aspect-[4/3] w-3/4 max-w-md rounded-box border-2 border-white/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
                </div>
            ) }

            { scanning && children }

            { status === STARTING && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <Loading color="neutral-content" size="lg" />
                    <span className="text-sm">{ labels.starting }</span>
                </div>
            ) }

            { failed && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <Icon aria-hidden="true" className="h-10 w-10 opacity-80" />
                    <p className="max-w-sm text-sm">{ message }</p>
                    { status !== INSECURE && (
                        <Button onClick={ retry } size="sm" style="outline" className="text-neutral-content">
                            { labels.retry }
                        </Button>
                    ) }
                    { photoButton }
                </div>
            ) }

            { scanning && !showsPhoto && showTorch && torch.available && (
                <Button
                    className = "absolute right-3 bottom-3"
                    color     = { torch.on ? 'warning' : undefined }
                    icon      = { torch.on ? MdFlashOff : MdFlashOn }
                    onClick   = { toggleTorch }
                    shape     = "circle"
                    size      = "lg"
                    title     = { torch.on ? labels.torchOff : labels.torchOn }
                />
            ) }

            { !failed && photoButton }

            { photo && <input accept="image/*" className="hidden" onChange={ onPick } ref={ fileRef } tabIndex={ -1 } type="file" /> }

            { showsPhoto && (
                <PhotoReadingPanel
                    codes     = { chosen.codes }
                    labels    = { photoLabels }
                    noEngine  = { labels.noEngine }
                    onAnother = { pickPhoto }
                    onBack    = { chosen.reset }
                    onChoose  = { chosen.choose }
                    small     = { chosen.small }
                    status    = { chosen.status }
                />
            ) }

            <span aria-live="polite" className="sr-only">
                { showsPhoto ? '' : scanning ? labels.scanning : failed ? message : status === STARTING ? labels.starting : '' }
            </span>
        </section>
    ) ;
} ;

BarcodeScanner.displayName = 'BarcodeScanner' ;

export default BarcodeScanner ;
