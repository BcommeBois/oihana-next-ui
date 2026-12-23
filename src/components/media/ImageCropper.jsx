'use client' ;

/**
 * ImageCropper — a part of an image, turned and mirrored if needed, as a new file. **The
 * original is not touched.**
 *
 * The whole image is shown, with a frame over it and the rest darkened : the frame moves,
 * the image does not, so what is taken away is always seen. It is dragged, and pulled by
 * its corners and its sides. It fills the box it is given ; the host sets the height.
 * {@link module:components/media/ImageCropperModal} is the same in a dialog, with its
 * buttons.
 *
 * ### Without dragging
 *
 * The arrows move the frame, or the corner that has the focus, faster with Shift. And a
 * button of the bar opens four fields, the place and the size in pixels : a press is
 * enough, and the size is exact.
 *
 * ### The file
 *
 * `ref.current.crop()` gives it, with what was done : `{ file , crop , rotation , flip ,
 * width , height }`. The rules are those of {@link module:helpers/images/cropImage} : a
 * PNG and a WebP stay what they are, anything else is a JPEG, and the metadata goes. When
 * nothing was changed, it is the original as it was, with its metadata.
 *
 * Keep `crop`, `rotation` and `flip` with the original to open the same frame again
 * (`defaultValue`), or for a server to crop by itself. `crop` is in the pixels of the
 * image once turned.
 *
 * An animated GIF and an SVG are refused with a sentence.
 *
 * @module components/media/ImageCropper
 *
 * @example
 * ```jsx
 * const cropper = useRef( null ) ;
 *
 * <ImageCropper aspect={ 4 / 3 } className="h-96" file={ photo } ref={ cropper } />
 *
 * <Button onClick={ async () => send( ( await cropper.current.crop() ).file ) }>Crop</Button>
 * ```
 */

import { useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

import CropStage     from './cropper/CropStage' ;
import useCropSource from './cropper/useCropSource' ;

/**
 * Why an image cannot be cropped, for a bundle that does not say it.
 */
const ERRORS =
{
    address : 'This image could not be fetched, or its server does not allow this page to use it.' ,
    decode  : 'This browser cannot read the image.' ,
    type    : 'Only a still image can be cropped : not a GIF, not an SVG.' ,
} ;

/**
 * @param {Object} props
 * @param {string} [props.alt=''] - The text alternative of the image.
 * @param {?number} [props.aspect] - The proportions of the frame, the width over the height : `1`, `16 / 9`. Free without it.
 * @param {Array<{ label? : string , value? : ?number }>} [props.aspects] - Proportions to choose from in the bar ; without a `value`, the frame is free. The first shown is `aspect`.
 * @param {string} [props.className] - Classes on the root. Set the height here.
 * @param {{ crop? : Object , rotation? : number , flip? : boolean }} [props.defaultValue] - The frame at first : what `crop()` or `onChange` gave.
 * @param {File|Blob} [props.file] - The image.
 * @param {number} [props.minHeight=1] - The least height of the result, in pixels of the image.
 * @param {number} [props.minWidth=1] - The least width.
 * @param {Function} [props.onChange] - `( { crop , rotation , flip } ) => void`, on every move and once at first.
 * @param {string} [props.path='components.imageCropper'] - i18n path of the labels.
 * @param {React.Ref} [props.ref] - `crop()`, a promise of the file, rejected with an `ImageCropError` ; `turn( clockwise )`, `mirror()`, `reset()`. `null` until the image is read.
 * @param {boolean|{ maxSize? : number , quality? : number , type? : string }} [props.resize=false] - Shrink the result ; `true` for the size and the quality of `resizeImage`. Never enlarged.
 * @param {boolean} [props.round=false] - Show the frame round, for an avatar : square unless `aspect` says otherwise. **The file stays square**, the screen rounds it.
 * @param {string} [props.src] - Its address, in place of `file`. The server of another site has to allow this page (CORS).
 * @param {Object|false} [props.toolbarProps] - `showAspects`, `showFields`, `showMirror`, `showReset`, `showSize`, `showTurn` : each control can be taken away ; `false` takes the whole bar.
 * @returns {React.JSX.Element}
 */
const ImageCropper =
({
    alt ,
    aspect ,
    aspects ,
    className ,
    defaultValue ,
    file ,
    minHeight = 1 ,
    minWidth  = 1 ,
    onChange ,
    path      = 'components.imageCropper' ,
    ref ,
    resize    = false ,
    round     = false ,
    src ,
    toolbarProps ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const source = useCropSource( file , src ) ;

    // The size of the image of an address, not of the one before.
    const [ read , setRead ] = useState( null ) ;

    const { failed , size } = read?.url === source.url ? read : {} ;

    const reason = source.reason ?? ( failed ? 'decode' : null ) ;

    return (
        <section
            aria-busy  = { ( Boolean( file ?? src ) && !reason && !size ) || undefined }
            aria-label = { labels.region ?? 'Crop the image' }
            className  = { cn( 'relative flex min-h-0 flex-col overflow-hidden bg-base-200' , className ) }
        >
            { reason && <p className="m-auto max-w-prose p-6 text-center text-sm text-base-content/70" role="alert">{ labels.errors?.[ reason ] ?? ERRORS[ reason ] }</p> }

            { source.url && !size && !failed && (
                <>
                    <span aria-hidden="true" className="loading loading-spinner loading-lg m-auto text-primary" />
                    { /* biome-ignore lint/performance/noImgElement: read for its size, then shown by the stage. */ }
                    <img
                        alt       = ""
                        className = "sr-only"
                        onError   = { () => setRead( { failed : true , url : source.url } ) }
                        onLoad    = { ( { currentTarget : { naturalHeight : height , naturalWidth : width } } ) => setRead( { failed : !width , size : width ? { height , width } : undefined , url : source.url } ) }
                        src       = { source.url }
                    />
                </>
            ) }

            { size && (
                <CropStage
                    alt          = { alt }
                    aspect       = { aspect ?? ( round ? 1 : aspects?.[ 0 ]?.value ) }
                    aspects      = { aspects }
                    defaultValue = { defaultValue }
                    key          = { source.url }
                    labels       = { labels }
                    minHeight    = { minHeight }
                    minWidth     = { minWidth }
                    onChange     = { onChange }
                    ref          = { ref }
                    resize       = { resize }
                    round        = { round }
                    size         = { size }
                    source       = { source }
                    toolbarProps = { toolbarProps }
                />
            ) }
        </section>
    ) ;
} ;

ImageCropper.displayName = 'ImageCropper' ;

export default ImageCropper ;
