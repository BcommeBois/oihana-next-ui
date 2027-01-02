'use client' ;

import { useEffect , useId , useRef , useState } from 'react' ;

import { MdClose , MdPhotoCamera , MdPhotoLibrary } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import FieldTitle from '../labels/FieldTitle' ;

import cn from '../../themes/helpers/cn' ;

import getButtonClassNames , { CIRCLE , OUTLINE } from '../../themes/components/button' ;

import useI18n         from '../../contexts/locale/useI18n' ;
import NO_LOCALE       from '../../contexts/locale/noLocale' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;
import useValue        from '../../hooks/useValue' ;

import ErrorLine from './ErrorLine' ;

import usePhotoCamera from './camera/usePhotoCamera' ;

import CropButton  from './cropper/CropButton' ;
import useFileCrop from './cropper/useFileCrop' ;

import resizeImage , { ImageResizeError , RESIZE_DEFAULTS } from '../../helpers/images/resizeImage' ;
import { EXIF_READ_LENGTH , readGpsLocation } from '../../helpers/images/exif' ;

const NO_PHOTOS = [] ;

let lastId = 0 ;

/**
 * An id for a photo : `crypto.randomUUID` needs HTTPS, a lab on a local network has none.
 * @returns {string}
 */
const nextId = () => `photo-${ Date.now().toString( 36 ) }-${ ++lastId }` ;

/**
 * Prepares one file : shrunk, stripped, with a preview address — and its
 * position, read from the original, when asked.
 *
 * @param {File} file - The original.
 * @param {Object} resize
 * @param {boolean} readLocation
 * @param {File} [cropped=file] - What was kept of it.
 * @returns {Promise<Object>} The photo.
 */
const prepare = async ( file , resize , readLocation , cropped = file ) =>
{
    const location = readLocation
        ? readGpsLocation( await file.slice( 0 , EXIF_READ_LENGTH ).arrayBuffer() )
        : undefined ;

    const { file : resized , height , width } = await resizeImage( cropped , resize ) ;

    return {
        file : resized ,
        height ,
        id   : nextId() ,
        ...readLocation && { location } ,
        originalSize : file.size ,
        size : resized.size ,
        url  : URL.createObjectURL( resized ) ,
        width ,
    } ;
} ;

/**
 * PhotoCapture — a photo taken on the spot, shrunk and stripped before it leaves.
 *
 * A large button opens the back camera of a phone at once (`capture`) — the
 * file chooser on a desktop. Each photo goes through
 * {@link module:helpers/images/resizeImage} : no larger than `resize.maxSize`,
 * encoded again, so a 5 MB photo leaves as a few hundred KB. The photos show as
 * thumbnails, each with its weight and a button to remove it ; the buttons go
 * away once `max` is reached.
 *
 * 🔑 **Nothing of the original metadata leaves** : no EXIF, **no GPS**,
 * whatever the photo. `readLocation` (off by default) reads the position from
 * the original before it is shrunk and gives it apart, as data —
 * `location : { latitude , longitude , elevation? }`, schema.org's
 * `GeoCoordinates`, or `null` when the photo has none (most do not : iOS takes
 * it out before the page sees the file).
 *
 * With `webcam`, on a computer, the button opens the camera in a dialog instead of the
 * file chooser. A phone and a tablet keep the camera of their system, which is better ;
 * `webcam="always"` opens the dialog there too.
 *
 * With `crop`, each photo has a button to crop it, from the original as long as the page
 * is there. With `crop={ { required : true } }`, the dialog opens as soon as the photo is
 * taken, and a photo given up is not kept.
 *
 * `onChange( photos )` receives every photo, each
 * `{ id , file , url , width , height , size , originalSize , location? }` :
 * `file` is what to send ; `url` shows it, and lives as long as the component
 * — it is released when the photo is removed and on unmount. With `name`, the
 * shrunk files also go with a `<form>`, through a hidden file input.
 *
 * Keeping the photos until the network comes back is the application's
 * business, as is sending them.
 *
 * @module components/media/PhotoCapture
 *
 * @example
 * ```jsx
 * <PhotoCapture label="Damage" max={ 3 } onChange={ setPhotos } />
 *
 * // Smaller, in WebP, from the gallery too, the position kept apart
 * <PhotoCapture
 *     allowGallery
 *     readLocation
 *     onChange = { setPhotos }
 *     resize   = { { maxSize : 1200 , quality : 0.7 , type : 'image/webp' } }
 * />
 * ```
 *
 * @param {Object} props
 * @param {boolean} [props.allowGallery=false] - A second button, for a photo already taken.
 * @param {'environment'|'user'} [props.capture='environment'] - The camera a phone opens : the back one, or the front.
 * @param {string} [props.className] - Additional classes for the container.
 * @param {boolean|Object} [props.crop=false] - A button to crop each photo ; an object for the props of {@link module:components/media/ImageCropperModal}, and `required` to crop it as it is taken.
 * @param {Array} [props.defaultValue=[]] - The initial photos (uncontrolled).
 * @param {boolean} [props.disabled=false] - Disable the buttons and the remove buttons.
 * @param {string} [props.error] - An error of the host's, under the photos.
 * @param {string} [props.helper] - Helper text, under the photos.
 * @param {string} [props.label] - The visible name of the field.
 * @param {number} [props.max=1] - How many photos.
 * @param {string} [props.name] - Sends the shrunk files with a `<form>`, under this name.
 * @param {Function} [props.onChange] - `( photos ) => void`.
 * @param {Function} [props.onError] - `( error : ImageResizeError , file ) => void`, for a file refused.
 * @param {string} [props.path='components.media.photo'] - i18n path of the labels.
 * @param {boolean} [props.readLocation=false] - Read the position from the original into `location`.
 * @param {{ maxSize? : ?number , quality? : number , type? : string }} [props.resize] - The options of `resizeImage` : 1600 pixels, 0.8, JPEG by default.
 * @param {'sm'|'md'|'lg'|'xl'} [props.size='md'] - The size of the buttons.
 * @param {Array} [props.value] - The photos (controlled).
 * @param {boolean|'always'|Object} [props.webcam=false] - Take the photo with the camera of a computer ; an object for the props of {@link module:components/media/CameraCaptureModal}, and `always`.
 */
const PhotoCapture =
({
    allowGallery = false ,
    capture      = 'environment' ,
    className ,
    crop         = false ,
    defaultValue = NO_PHOTOS ,
    disabled     = false ,
    error ,
    helper ,
    label ,
    max          = 1 ,
    name ,
    onChange ,
    onError ,
    path         = 'components.media.photo' ,
    readLocation = false ,
    resize       = RESIZE_DEFAULTS ,
    size         = 'md' ,
    value : valueFromProps ,
    webcam       = false ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const { formatNumber } = useNumberFormat() ;

    const labelId   = useId() ;
    const messageId = useId() ;

    const cameraRef  = useRef( null ) ;
    const galleryRef = useRef( null ) ;
    const formRef    = useRef( null ) ;

    const [ photos , setPhotos ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const [ pending , setPending ] = useState( 0 ) ;
    const [ refused , setRefused ] = useState( [] ) ;

    // The photos as they are now : a file is prepared across an await, the render it started from is gone by then.
    const photosRef = useRef( photos ) ;
    useEffect( () =>
    {
        photosRef.current = photos ;
    } ) ;

    // The preview addresses this component made, released on unmount.
    const urlsRef = useRef( new Set() ) ;
    useEffect( () =>
    {
        const urls = urlsRef.current ;
        return () =>
        {
            for ( const url of urls )
            {
                URL.revokeObjectURL( url ) ;
            }
            urls.clear() ;
        } ;
    }
    , [] ) ;

    // The shrunk files, in the hidden input a form sends.
    useEffect( () =>
    {
        if ( !name || !formRef.current || typeof DataTransfer !== 'function' )
        {
            return ;
        }

        try
        {
            const transfer = new DataTransfer() ;
            for ( const photo of photos ?? [] )
            {
                transfer.items.add( photo.file ) ;
            }
            formRef.current.files = transfer.files ;
        }
        catch
        {
            // A browser that cannot build a file list : the photos still reach onChange.
        }
    }
    , [ name , photos ] ) ;

    const cropping = useFileCrop( crop ) ;

    const list  = photos ?? NO_PHOTOS ;
    const room  = Math.max( 0 , max - list.length - pending ) ;
    const full  = room === 0 ;

    /**
     * Takes photos : cropped when it is asked for, shrunk, then in the list.
     */
    const take = async given =>
    {
        const files = given.slice( 0 , room ) ;

        if ( files.length === 0 )
        {
            return ;
        }

        setPending( count => count + files.length ) ;
        setRefused( [] ) ;

        // What each photo became, one dialog after the other.
        const cropped = new Map() ;

        for ( const file of files )
        {
            const result = cropping.mustAsk( file ) ? await cropping.ask( file ) : { file } ;

            if ( result )
            {
                cropped.set( file , result.file ) ;
            }
        }

        const kept = [ ...cropped.keys() ] ;

        const results = await Promise.allSettled( kept.map( file => prepare( file , resize , readLocation , cropped.get( file ) ) ) ) ;

        const added    = [] ;
        const failures = [] ;

        results.forEach( ( result , index ) =>
        {
            if ( result.status === 'fulfilled' )
            {
                urlsRef.current.add( result.value.url ) ;
                cropping.follow( cropped.get( kept[ index ] ) , result.value.file ) ;
                added.push( result.value ) ;
                return ;
            }

            const failure = result.reason instanceof ImageResizeError
                ? result.reason
                : new ImageResizeError( 'decode' , kept[ index ] , result.reason ) ;

            failures.push( { name : kept[ index ].name , reason : failure.reason } ) ;
            onError?.( failure , kept[ index ] ) ;
        } ) ;

        setPending( count => count - files.length ) ;
        setRefused( failures ) ;

        if ( added.length > 0 )
        {
            setPhotos( [ ...( photosRef.current ?? [] ) , ...added ] ) ;
        }
    } ;

    const onFiles = event =>
    {
        const files = Array.from( event.target.files ?? [] ) ;

        // Emptied, so the same photo can be picked again.
        event.target.value = '' ;

        take( files ) ;
    } ;

    const camera = usePhotoCamera( webcam ,
    {
        facingMode   : capture ,
        // Cropped as it is taken : one dialog after the other.
        max          : crop?.required ? 1 : room ,
        onCapture    : ( { file } ) => take( [ file ] ) ,
        onChooseFile : () => galleryRef.current?.click() ,
    } ) ;

    const releaseUrl = url =>
    {
        if ( urlsRef.current.has( url ) )
        {
            URL.revokeObjectURL( url ) ;
            urlsRef.current.delete( url ) ;
        }
    } ;

    const remove = photo =>
    {
        setPhotos( list.filter( item => item.id !== photo.id ) ) ;
        releaseUrl( photo.url ) ;
    } ;

    /**
     * Crops a photo of the list : the new file, shrunk as the others, takes its place.
     */
    const onCrop = async photo =>
    {
        const result = await cropping.ask( photo.file ) ;

        if ( !result )
        {
            return ;
        }

        setRefused( [] ) ;

        try
        {
            const { file , height , width } = await resizeImage( result.file , resize ) ;

            // Removed meanwhile.
            if ( !photosRef.current?.some( ( { id } ) => id === photo.id ) )
            {
                return ;
            }

            cropping.follow( result.file , file ) ;

            const url = URL.createObjectURL( file ) ;
            urlsRef.current.add( url ) ;

            setPhotos( photosRef.current.map( item => item.id === photo.id ? { ...item , file , height , size : file.size , url , width } : item ) ) ;
            releaseUrl( photo.url ) ;
        }
        catch ( error )
        {
            setRefused( [ { name : photo.file.name , reason : error.reason ?? 'decode' } ] ) ;
            onError?.( error , photo.file ) ;
        }
    } ;

    const kilobytes = bytes => formatNumber( bytes / 1024 , { maximumFractionDigits : 0 , style : 'unit' , unit : 'kilobyte' } ) ;

    const multiple = room > 1 ;

    return (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset draws a frame and a legend this field does not have.
        <div
            aria-describedby = { error || helper ? messageId : undefined }
            aria-labelledby  = { label ? labelId : undefined }
            className        = { cn( 'flex flex-col gap-3' , className ) }
            role             = "group"
        >
            { label && (
                <div className="flex items-baseline justify-between gap-2">
                    <FieldTitle as="span" className="min-w-0" id={ labelId }>{ label }</FieldTitle>
                    { max > 1 && (
                        <span className="shrink-0 text-xs whitespace-nowrap text-muted">{ format( labels.count ?? '{0} / {1}' , list.length , max ) }</span>
                    ) }
                </div>
            ) }

            { !full && (
                <div className="flex flex-wrap gap-2">
                    <button
                        className = { getButtonClassNames( { color : 'primary' , size } ) }
                        aria-busy = { camera.loading || undefined }
                        disabled  = { disabled }
                        onClick   = { () => camera.wanted() ? camera.open() : cameraRef.current?.click() }
                        type      = "button"
                    >
                        <MdPhotoCamera aria-hidden="true" className="size-5" />
                        { labels.take }
                    </button>

                    { allowGallery && (
                        <button
                            className = { getButtonClassNames( { color : 'primary' , size , style : OUTLINE } ) }
                            disabled  = { disabled }
                            onClick   = { () => galleryRef.current?.click() }
                            type      = "button"
                        >
                            <MdPhotoLibrary aria-hidden="true" className="size-5" />
                            { labels.gallery }
                        </button>
                    ) }
                </div>
            ) }

            <input
                accept    = "image/*"
                capture   = { capture }
                className = "hidden"
                multiple  = { multiple }
                onChange  = { onFiles }
                ref       = { cameraRef }
                tabIndex  = { -1 }
                type      = "file"
            />

            { ( allowGallery || webcam ) && (
                <input
                    accept    = "image/*"
                    className = "hidden"
                    multiple  = { multiple }
                    onChange  = { onFiles }
                    ref       = { galleryRef }
                    tabIndex  = { -1 }
                    type      = "file"
                />
            ) }

            { name && (
                <input className="hidden" multiple name={ name } ref={ formRef } tabIndex={ -1 } type="file" />
            ) }

            { ( list.length > 0 || pending > 0 ) && (
                <ul className="flex flex-wrap gap-3">
                    { list.map( ( photo , index ) => (
                        <li className="relative flex flex-col gap-1" key={ photo.id }>
                            {/* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */}
                            <img
                                alt       = { format( labels.alt ?? '{0}' , index + 1 ) }
                                className = "size-24 rounded-box bg-base-200 object-cover"
                                height    = { photo.height }
                                src       = { photo.url }
                                width     = { photo.width }
                            />
                            <span className="text-center text-xs text-muted tabular-nums">{ kilobytes( photo.size ) }</span>
                            { cropping.can( photo.file ) && (
                                <div className="absolute right-1 top-15">
                                    <CropButton className="shadow" disabled={ disabled } label={ format( labels.crop ?? 'Crop photo {0}' , index + 1 ) } onClick={ () => onCrop( photo ) } tip={ labels.cropTip } tooltipPosition="bottom" />
                                </div>
                            ) }
                            <button
                                aria-label = { format( labels.remove ?? '{0}' , index + 1 ) }
                                className  = { cn( getButtonClassNames( { shape : CIRCLE , size : 'sm' } ) , 'absolute -right-2 -top-2 shadow' ) }
                                disabled   = { disabled }
                                onClick    = { () => remove( photo ) }
                                title      = { format( labels.remove ?? '{0}' , index + 1 ) }
                                type       = "button"
                            >
                                <MdClose aria-hidden="true" className="size-4" />
                            </button>
                        </li>
                    ) ) }

                    { Array.from( { length : pending } , ( _ , index ) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: placeholders, identical and without identity.
                        <li className="flex size-24 items-center justify-center rounded-box bg-base-200" key={ `pending-${ index }` }>
                            <span aria-hidden="true" className="loading loading-spinner" />
                        </li>
                    ) ) }
                </ul>
            ) }

            <p aria-live="polite" className="sr-only">{ pending > 0 ? labels.processing : '' }</p>

            { refused.map( ( { name : file , reason } ) => (
                <ErrorLine key={ `${ file }-${ reason }` } role="alert">
                    { format( labels.errors?.[ reason ] ?? '{0}' , file ) }
                </ErrorLine>
            ) ) }

            { cropping.failed && <ErrorLine role="alert">{ labels.cropFailed ?? 'The crop could not open. Try again.' }</ErrorLine> }

            { cropping.modal }

            { camera.failed && <ErrorLine role="alert">{ labels.cameraFailed ?? 'The camera could not open. Try again.' }</ErrorLine> }

            { camera.modal }

            { error && <ErrorLine id={ messageId }>{ error }</ErrorLine> }

            { !error && helper && <p className="text-xs text-muted" id={ messageId }>{ helper }</p> }
        </div>
    ) ;
} ;

PhotoCapture.displayName = 'PhotoCapture' ;

export default PhotoCapture ;
