'use client' ;

/**
 * ImageAnnotator — shows something on an image : an arrow, a text, a shape, or an area
 * to hide. It gives a new file. **The original is not touched.**
 *
 * It fills the box it is given ; the host sets the height, 28rem at least.
 * {@link module:components/media/ImageAnnotatorModal} is the same in a dialog, with its
 * buttons.
 *
 * What was drawn is taken with the first tool : moved, pulled by its points, given
 * another colour, removed. A second press on a text types in it again. Every step can be
 * undone.
 *
 * ### Zoom
 *
 * It opens on the whole image. ⌘ or Ctrl with the wheel, or a pinch, zooms where the
 * pointer is ; the wheel alone, two fingers, or the space bar with a drag, move inside
 * the image. A press on the percentage gives the real size : one pixel of the image for
 * one of the screen. One finger draws. The zoom changes nothing to the file.
 *
 * ### The keys
 *
 * `V` `A` `T` `M` for the tools, `R` `O` `L` for a rectangle, a circle or a line, ⌘Z and ⇧⌘Z (Ctrl+Z and Ctrl+Y elsewhere), `Delete`,
 * `+` `−` `0` `1` for the zoom. Without a pointer, `Enter` on the image puts the chosen
 * tool in the middle ; Tab goes from an annotation to its points, and the arrows move the
 * one that has the focus, faster with Shift.
 *
 * ### The file
 *
 * `ref.current.save()` gives it : `{ file , annotations , width , height }`. The rules are
 * those of {@link module:helpers/images/cropImage} : a PNG and a WebP stay what they are,
 * anything else is a JPEG, and the metadata goes. With nothing drawn, it is the original
 * as it was, with its metadata.
 *
 * 🚨 **What is hidden is gone from the file**, and the squares are drawn at random : they
 * say nothing of what was under them. But `annotations` with the original shows it again :
 * for something private, keep the file only.
 *
 * `annotations` is plain data, in pixels of the image. Keep it with the original to open
 * them again (`defaultValue`), or draw them without a screen with
 * {@link module:helpers/images/annotateImage}.
 *
 * An animated GIF and an SVG are refused with a sentence.
 *
 * @module components/media/ImageAnnotator
 *
 * @example
 * ```jsx
 * const annotator = useRef( null ) ;
 *
 * <ImageAnnotator className="h-128" file={ photo } ref={ annotator } />
 *
 * <Button onClick={ async () => send( ( await annotator.current.save() ).file ) }>Send</Button>
 * ```
 */

import { useEffect , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import { HIDE_LOOKS } from '../../helpers/images/annotations/annotationShapes' ;

import readImageSize  from '../../helpers/images/readImageSize' ;

import cn from '../../themes/helpers/cn' ;

import AnnotatorBoard from './annotator/AnnotatorBoard' ;
import useCropSource  from './cropper/useCropSource' ;

import { DEFAULT_COLORS , DEFAULT_SHAPES , DEFAULT_TOOLS , SELECT , SHAPE , SHAPES , TOOLS } from './annotator/tools' ;

/**
 * Why an image cannot be annotated, for a bundle that does not say it.
 */
const ERRORS =
{
    address : 'This image could not be fetched, or its server does not allow this page to use it.' ,
    decode  : 'This browser cannot read the image.' ,
    type    : 'Only a still image can be annotated : not a GIF, not an SVG.' ,
} ;

/**
 * @param {Object} props
 * @param {string} [props.alt=''] - The text alternative of the image.
 * @param {boolean} [props.autoFocus=false] - The image takes the focus once it is read, and the keys work at once.
 * @param {string} [props.className] - Classes on the root. Set the height here.
 * @param {Array<{ id? : string , label? : string , value : string }>} [props.colors] - The colours to choose from ; seven by default. `id` finds the name in the i18n `colors`.
 * @param {string} [props.defaultColor] - The `value` of one of them ; the first otherwise.
 * @param {'tiles'|'plain'} [props.defaultLook='tiles'] - How an area is hidden at first : large squares, or one plain colour.
 * @param {'thin'|'medium'|'thick'} [props.defaultSize='medium'] - The thickness at first.
 * @param {string} [props.defaultTool] - The tool at first : `'select'` or one of `tools`. The first of them otherwise.
 * @param {Object[]} [props.defaultValue] - Annotations to open again : what `save()` or `onChange` gave.
 * @param {File|Blob} [props.file] - The image.
 * @param {Function} [props.onChange] - `( annotations ) => void`, at each step and once at first.
 * @param {string} [props.path='components.imageAnnotator'] - i18n path of the labels.
 * @param {React.Ref} [props.ref] - `save()`, a promise of the file, rejected with an `ImageCropError` ; `undo()`, `redo()`, `clear()`. `null` until the image is read.
 * @param {boolean|{ maxSize? : number , quality? : number , type? : string }} [props.resize=false] - Shrink the result ; `true` for the size and the quality of `resizeImage`. Never enlarged.
 * @param {string} [props.src] - Its address, in place of `file`. The server of another site has to allow this page (CORS).
 * @param {Array<'rectangle'|'ellipse'|'line'>} [props.shapes] - The shapes to choose from ; all of them by default, and the first at first.
 * @param {Array<'arrow'|'text'|'shape'|'hide'>} [props.tools] - The tools and their order ; all of them by default. The one that selects is always there.
 * @returns {React.JSX.Element}
 */
const ImageAnnotator =
({
    alt ,
    autoFocus   = false ,
    className ,
    colors      = DEFAULT_COLORS ,
    defaultColor ,
    defaultLook = HIDE_LOOKS.TILES ,
    defaultSize = 'medium' ,
    defaultTool ,
    defaultValue ,
    file ,
    onChange ,
    path        = 'components.imageAnnotator' ,
    ref ,
    resize      = false ,
    shapes      = DEFAULT_SHAPES ,
    src ,
    tools       = DEFAULT_TOOLS ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const source = useCropSource( file , src ) ;

    // The size of the image of an address, not of the one before.
    const [ read , setRead ] = useState( null ) ;

    // 🔑 The size the file is written at. An `<img>` may give another one, from the density
    // the photo declares : what is hidden would be hidden elsewhere.
    useEffect( () =>
    {
        const { file : given , url } = source ;

        if ( !given )
        {
            return ;
        }

        let there = true ;

        const tell = next => there && setRead( { ...next , url } ) ;

        readImageSize( given ).then( size => tell( size.width > 0 ? { image : size } : { failed : true } ) , () => tell( { failed : true } ) ) ;

        return () =>
        {
            there = false ;
        } ;
    }
    , [ source ] ) ;

    const { failed , image } = read?.url === source.url ? read : {} ;

    const reason = source.reason ?? ( failed ? 'decode' : null ) ;

    const drawn = shapes.filter( name => SHAPES[ name ] ) ;
    const known = tools.filter( name => name !== SELECT && TOOLS[ name ] && ( name !== SHAPE || drawn.length > 0 ) ) ;

    return (
        <section
            aria-busy  = { ( Boolean( file ?? src ) && !reason && !image ) || undefined }
            aria-label = { labels.region ?? 'Annotate the image' }
            className  = { cn( '@container relative flex min-h-0 flex-col overflow-hidden bg-base-200' , className ) }
        >
            { reason && <p className="m-auto max-w-prose p-6 text-center text-sm text-base-content/70" role="alert">{ labels.errors?.[ reason ] ?? ERRORS[ reason ] }</p> }

            { source.url && !image && !failed && <span aria-hidden="true" className="loading loading-spinner loading-lg m-auto text-primary" /> }

            { image && (
                <AnnotatorBoard
                    alt          = { alt }
                    autoFocus    = { autoFocus }
                    colors       = { colors }
                    defaultColor = { defaultColor }
                    defaultLook  = { defaultLook }
                    defaultSize  = { defaultSize }
                    defaultTool  = { defaultTool ?? known[ 0 ] ?? SELECT }
                    defaultValue = { defaultValue }
                    image        = { image }
                    key          = { source.url }
                    labels       = { labels }
                    onChange     = { onChange }
                    ref          = { ref }
                    resize       = { resize }
                    shapes       = { drawn }
                    source       = { source }
                    tools        = { [ SELECT , ...known ] }
                />
            ) }
        </section>
    ) ;
} ;

ImageAnnotator.displayName = 'ImageAnnotator' ;

export default ImageAnnotator ;
