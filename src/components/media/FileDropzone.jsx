'use client' ;

import { useEffect , useId , useRef , useState } from 'react' ;

import {
    MdClose ,
    MdCloudUpload ,
    MdFolderOpen ,
    MdOutlineScreenshotMonitor ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import FieldTitle from '../labels/FieldTitle' ;

import joinIds from '../helpers/joinIds' ;

import cn from '../../themes/helpers/cn' ;

import getButtonClassNames , { CIRCLE , GHOST } from '../../themes/components/button' ;

import useI18n          from '../../contexts/locale/useI18n' ;
import NO_LOCALE        from '../../contexts/locale/noLocale' ;
import useFilePaste     from '../../hooks/useFilePaste' ;
import useNumberFormat  from '../../hooks/useNumberFormat' ;
import useScreenCapture from '../../hooks/useScreenCapture' ;
import useValue         from '../../hooks/useValue' ;
import useFinePointer   from '../../themes/hooks/useFinePointer' ;

import pluralForm from '../../core/i18n/pluralForm' ;

import checkFiles , { FILE_REFUSALS , needsDimensions } from '../../helpers/files/checkFiles' ;
import droppedItems   from '../../helpers/files/droppedItems' ;
import folderOf       from '../../helpers/files/folderOf' ;
import formatFileSize from '../../helpers/files/formatFileSize' ;
import matchAccept , { acceptTokens } from '../../helpers/files/matchAccept' ;
import pickedFolder   from '../../helpers/files/pickedFolder' ;
import readFolders , { FOLDER_FILES } from '../../helpers/files/readFolders' ;
import refusedFolder  from '../../helpers/files/refusedFolder' ;
import readImageSize  from '../../helpers/images/readImageSize' ;
import resizeImage    from '../../helpers/images/resizeImage' ;
import mapPool        from '../../helpers/promises/mapPool' ;
import ErrorLine      from './ErrorLine' ;
import fileTypeIcon   from './fileTypeIcon' ;

import AnnotateButton  from './annotator/AnnotateButton' ;
import useFileAnnotate from './annotator/useFileAnnotate' ;

import CropButton  from './cropper/CropButton' ;
import useFileCrop from './cropper/useFileCrop' ;

import FileFacts       from './preview/FileFacts' ;
import FileName        from './preview/FileName' ;
import useFilesPreview from './preview/useFilesPreview' ;

import TrimButton  from './trimmer/TrimButton' ;
import useFileTrim from './trimmer/useFileTrim' ;

const NO_FILES = [] ;

/**
 * How many refusals are written : a folder may hold hundreds of files of another type.
 */
const REFUSALS_SHOWN = 5 ;

/**
 * The sentences of a folder, for a bundle that does not have them yet.
 */
const FOLDER_ERRORS =
{
    [ FILE_REFUSALS.EMPTY_FOLDER ] : '“{0}” : this folder holds no file.' ,
    [ FILE_REFUSALS.FOLDER ]       : '“{0}” is a folder : open it and choose its files.' ,
    [ FILE_REFUSALS.FOLDER_LIMIT ] : '“{0}” : only the first {1} files were read.' ,
    [ FILE_REFUSALS.UNREADABLE ]   : '“{0}” could not be read.' ,
} ;

/**
 * The images `resize` shrinks : an animated GIF would lose its animation, an SVG its vectors.
 */
const RESIZABLE = /^image\/(jpeg|png|webp|heic|heif)$/ ;

/**
 * What a picture of the page is, for `accept`.
 */
const PICTURE = { name : 'capture.jpg' , type : 'image/jpeg' } ;

let lastId = 0 ;

/**
 * An id for a file : `crypto.randomUUID` needs HTTPS, a lab on a local network has none.
 * @returns {string}
 */
const nextId = () => `file-${ Date.now().toString( 36 ) }-${ ++lastId }` ;

/**
 * Whether a drag carries files — not a link, not a selection of text.
 * @param {DragEvent} event
 * @returns {boolean}
 */
const carriesFiles = event => Array.from( event.dataTransfer?.types ?? [] ).includes( 'Files' ) ;

/**
 * Writes a limit of dimensions : `↔ 800 px  ↕ 600 px`, either one alone.
 */
const dimensionLimit = ( width , height ) =>
    [ width != null && `↔ ${ width } px` , height != null && `↕ ${ height } px` ].filter( Boolean ).join( '  ' ) ;

const zoneLooks =
{
    accept : 'border-primary bg-primary/10' ,
    idle   : 'border-base-content/25 contrasted:not-hover:border-base-content/60 hover:border-primary/60 hover:bg-base-200/60' ,
    reject : 'border-error bg-error/10' ,
} ;

/**
 * FileDropzone — files dropped from the desktop, or chosen, checked before they are taken.
 *
 * A zone files are dragged onto, which is also a button : a click, Enter or
 * Space opens the file chooser — and on a phone, where nothing can be dragged
 * onto a page, a tap does. Each file is checked against the rules — type,
 * weight, count and, for an image, dimensions — **before** it is taken : a file
 * refused never enters the list ; it shows under the zone with its reason, and
 * `onReject( rejections )` is called.
 *
 * While files hover the zone, the browser tells their types but not their
 * names nor their weight : the zone says « refused » only for a type it is
 * sure of. Everything else is checked on the drop.
 *
 * 🚨 **A file dropped beside the zone does nothing.** Left alone, the browser
 * opens it — the page and whatever was typed in it are gone. While a zone is
 * mounted, a file dropped anywhere it does not take is ignored — beside it,
 * or on the zone itself once it is full or disabled.
 *
 * `onChange( files )` receives every file taken, each
 * `{ id , file , info? , path? , url? , width? , height? , originalSize? }` : `file` is what
 * to send ; `url` previews an image and lives as long as the component.
 * `resize` (off) shrinks the images through
 * {@link module:helpers/images/resizeImage} — which also takes their metadata
 * out — and sets `originalSize`. With `name`, the files go with a `<form>`.
 * `showList={ false }` leaves the list to the host.
 *
 * With `prepare`, each file is read before `onChange` gives it — its length, an
 * image of it — and what was found is its `info`, the image its `url`. One
 * file at a time, and the zone takes no other meanwhile ; a failure stops
 * nothing. With `useUploadQueue`, give it to
 * the queue instead : the files show at once.
 *
 * With `paste`, a screenshot or a file copied from the desktop is taken when it is
 * pasted, by the rules of {@link module:hooks/useFilePaste} : a text pasted in a field
 * is left alone.
 *
 * **A folder is not a file** : it is refused with a sentence. With `folders`, its files
 * are taken instead, those of its own folders included, and a button chooses one. The
 * hidden files of the system are passed over ; each file says where it was in `path`.
 *
 * With `crop`, each image of the list has a button to crop it : the new file takes its
 * place, in the form too. With `crop={ { required : true } }`, for an avatar, the dialog
 * opens as soon as an image is chosen, one after the other, and an image given up is not
 * taken. The rules are checked on the file chosen, then on the file cropped.
 *
 * With `annotate`, each image of the list has a button to draw on it : an arrow, a text, a
 * shape, or an area to hide. The new file takes its place, and what was drawn can be changed
 * as long as the zone is there. A picture of the page can be annotated before it is taken.
 *
 * With `screenCapture`, a button takes a picture of the page, without the dialog the zone
 * may be in. It opens over the whole page (`crop.presentation` changes it) : the reader may
 * crop it, and keeps it or not. Nothing is taken without that. The button is not there when the browser cannot do it, when `accept`
 * refuses a JPEG, nor on a touch screen, unless `always`.
 *
 * With `trim`, each sound of the list has a button to cut its start and its end, in the
 * same way. It needs the optional `mediabunny`.
 *
 * With `preview`, a file of the list opens in the viewer when it is pressed,
 * the others beside it as an album. Nothing is sent for that.
 *
 * Sending the files, and their progress, are the application's.
 *
 * @module components/media/FileDropzone
 *
 * @example
 * ```jsx
 * <FileDropzone
 *     accept   = ".pdf"
 *     helper   = "PDF, 5 MB at most"
 *     maxFiles = { 3 }
 *     maxSize  = { 5 * 1024 * 1024 }
 *     onChange = { setDocuments }
 * />
 *
 * // Images of 800 × 600 at least, shrunk before they are taken
 * <FileDropzone accept="image/*" minHeight={ 600 } minWidth={ 800 } onChange={ setImages } resize />
 * ```
 *
 * @param {Object} props
 * @param {string|string[]} [props.accept] - The types taken : MIME types, wildcards (`image/*`), extensions (`.pdf`).
 * @param {boolean|Object} [props.annotate=false] - A button to annotate each image, and the picture of the page ; an object for the props of {@link module:components/media/ImageAnnotatorModal}.
 * @param {string} [props.className] - Additional classes for the container.
 * @param {boolean|Object} [props.crop=false] - A button to crop each image ; an object for the props of {@link module:components/media/ImageCropperModal}, and `required` to crop it as it is chosen.
 * @param {Array} [props.defaultValue=[]] - The initial files (uncontrolled).
 * @param {boolean} [props.disabled=false] - Disable the zone and the remove buttons.
 * @param {string} [props.error] - An error of the host's, under the zone.
 * @param {boolean} [props.folders=false] - Take the files of a folder : 1000 at most, or `maxFiles` when it is more.
 * @param {React.ReactNode} [props.helper] - Shown in the zone, under its sentence : say what it takes.
 * @param {string} [props.label] - The visible name of the field.
 * @param {number} [props.maxFiles] - How many files, those already there counted.
 * @param {number} [props.maxHeight] - In pixels, images only.
 * @param {number} [props.maxSize] - In bytes.
 * @param {number} [props.maxWidth] - In pixels, images only.
 * @param {number} [props.minHeight] - In pixels, images only.
 * @param {number} [props.minSize] - In bytes.
 * @param {number} [props.minWidth] - In pixels, images only.
 * @param {string} [props.name] - Sends the files with a `<form>`, under this name.
 * @param {Function} [props.onChange] - `( files ) => void`.
 * @param {Function} [props.onReject] - `( rejections ) => void`, each `{ file , reason , message }`.
 * @param {boolean} [props.paste=false] - Take the files pasted in the page.
 * @param {string} [props.path='components.media.dropzone'] - i18n path of the labels.
 * @param {Function} [props.prepare] - `( file , { signal } ) => Promise<Object>`, {@link module:helpers/media/readMediaInfo} most often.
 * @param {Function} [props.preview] - {@link module:components/media/preview/filesViewer}, for the files to be seen. It needs `react-pdf`, as `MediaViewer` does.
 * @param {React.ReactNode} [props.prompt] - The zone's sentence. Defaults to the i18n `prompt` (a mouse) and `touch` (a finger) keys.
 * @param {boolean|{ maxSize? : ?number , quality? : number , type? : string }} [props.resize=false] - Shrink the images ; `true` for the defaults of `resizeImage`.
 * @param {boolean|{ always? : boolean , fileName? : string , wholeScreen? : boolean }} [props.screenCapture=false] - A button that takes a picture of the page ; an object for the options of {@link module:hooks/useScreenCapture}, and `always` to show it on a touch screen too.
 * @param {boolean} [props.showList=true] - Show the files taken, under the zone.
 * @param {boolean|Object} [props.trim=false] - A button to cut each sound ; an object for the props of {@link module:components/media/AudioTrimmerModal}.
 * @param {Function} [props.validate] - `( file ) => true | string`, a rule of the host's.
 * @param {Array} [props.value] - The files (controlled).
 */
const FileDropzone =
({
    accept ,
    annotate      = false ,
    className ,
    crop          = false ,
    defaultValue  = NO_FILES ,
    disabled      = false ,
    error ,
    folders       = false ,
    helper ,
    label ,
    maxFiles ,
    maxHeight ,
    maxSize ,
    maxWidth ,
    minHeight ,
    minSize ,
    minWidth ,
    name ,
    onChange ,
    onReject ,
    paste         = false ,
    path          = 'components.media.dropzone' ,
    prepare ,
    preview ,
    prompt ,
    resize        = false ,
    screenCapture = false ,
    showList      = true ,
    trim          = false ,
    validate ,
    value         : valueFromProps ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const { locale } = useNumberFormat() ;

    const labelId  = useId() ;
    const errorId  = useId() ;
    const helperId = useId() ;

    const zoneRef   = useRef( null ) ;
    const inputRef  = useRef( null ) ;
    const folderRef = useRef( null ) ;
    const formRef   = useRef( null ) ;

    // Entered minus left : the children of the zone send their own enter and leave, which must not blink the zone.
    const depthRef = useRef( 0 ) ;

    const [ items , setItems ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const [ hover   , setHover   ] = useState( 'idle' ) ;
    const [ pending , setPending ] = useState( false ) ;
    const [ refused , setRefused ] = useState( [] ) ;

    // A picture of the page : `{ file , from }` until the zone is free, then looked at in large before it is taken.
    const [ captured , setCaptured ] = useState( null ) ;
    const [ checking , setChecking ] = useState( false ) ;

    // The failure of a picture is no longer said once something else was taken.
    const [ answered , setAnswered ] = useState( null ) ;

    // An image of the list is being cropped or annotated, or a sound cut.
    const [ changing , setChanging ] = useState( false ) ;

    // The files as they are now : a drop is checked across an await, the render it started from is gone by then.
    const itemsRef = useRef( items ) ;
    useEffect( () =>
    {
        itemsRef.current = items ;
    } ) ;

    // The preview addresses this component made, released on unmount.
    const urlsRef = useRef( new Set() ) ;

    // Aborted on unmount, for what is being read.
    const leaving = useRef( null ) ;

    useEffect( () =>
    {
        const urls = urlsRef.current ;

        const controller = new AbortController() ;
        leaving.current  = controller.signal ;

        return () =>
        {
            controller.abort() ;

            for ( const url of urls )
            {
                URL.revokeObjectURL( url ) ;
            }
            urls.clear() ;
        } ;
    }
    , [] ) ;

    // A file dropped beside the zone : without this, the browser would open it and the page would be lost.
    useEffect( () =>
    {
        // Runs after the zone's own handlers : a drop the zone took is already marked as handled.
        const guard = event =>
        {
            if ( carriesFiles( event ) && !event.defaultPrevented )
            {
                event.preventDefault() ;
                if ( event.dataTransfer )
                {
                    event.dataTransfer.dropEffect = 'none' ;
                }
            }
        } ;

        globalThis.addEventListener( 'dragover' , guard ) ;
        globalThis.addEventListener( 'drop' , guard ) ;

        return () =>
        {
            globalThis.removeEventListener( 'dragover' , guard ) ;
            globalThis.removeEventListener( 'drop' , guard ) ;
        } ;
    }
    , [] ) ;

    // The files, in the hidden input a form sends.
    useEffect( () =>
    {
        if ( !name || !formRef.current || typeof DataTransfer !== 'function' )
        {
            return ;
        }

        try
        {
            const transfer = new DataTransfer() ;
            for ( const item of items ?? [] )
            {
                transfer.items.add( item.file ) ;
            }
            formRef.current.files = transfer.files ;
        }
        catch
        {
            // A browser that cannot build a file list : the files still reach onChange.
        }
    }
    , [ items , name ] ) ;

    const list = items ?? NO_FILES ;
    const full = maxFiles != null && list.length >= maxFiles ;

    const files = useFilesPreview( list.map( ( { file , id , info , url } ) => ( { file , id , info , poster : url } ) ) , preview ) ;

    const annotating = useFileAnnotate( annotate ) ;

    const cropping = useFileCrop( crop , { minHeight , minWidth } ) ;
    const trimming = useFileTrim( trim ) ;

    const { always = false , ...captureOptions } = typeof screenCapture === 'object' && screenCapture ? screenCapture : {} ;

    const screen = useScreenCapture( captureOptions ) ;

    const finePointer = useFinePointer() ;

    // A phone takes a picture of its screen by itself.
    const offersCapture = Boolean( screenCapture ) && screen.supported && ( always || finePointer ) && matchAccept( PICTURE , accept ) ;

    const hasButtons = folders || offersCapture ;

    // `maxFiles` refuses the files in excess with its own sentence : fewer than it are never read.
    const folderFiles = Math.max( FOLDER_FILES , maxFiles ?? 0 ) ;

    const rules = { accept , maxFiles , maxHeight , maxSize , maxWidth , minHeight , minSize , minWidth , validate } ;

    // `file` describes the refused file : its name, its weight, its dimensions written out.
    const message = ( { file , message : own , reason } ) =>
    {
        const template = labels.errors?.[ reason ] ?? FOLDER_ERRORS[ reason ] ;

        if ( reason === FILE_REFUSALS.CUSTOM && own )
        {
            return own ;
        }

        switch ( reason )
        {
            case FILE_REFUSALS.MAX_SIZE :
                return format( template ?? '{0}' , file.name , formatFileSize( file.size , locale ) , formatFileSize( maxSize , locale ) ) ;
            case FILE_REFUSALS.MIN_SIZE :
                return format( template ?? '{0}' , file.name , formatFileSize( file.size , locale ) , formatFileSize( minSize , locale ) ) ;
            case FILE_REFUSALS.FOLDER_LIMIT :
                return format( template ?? '{0}' , file.name , folderFiles ) ;
            case FILE_REFUSALS.MAX_FILES :
                return format( pluralForm( template , maxFiles , { lang : locale , fallback : '{0}' } ) , file.name , maxFiles ) ;
            case FILE_REFUSALS.MIN_DIMENSIONS :
            case FILE_REFUSALS.MAX_DIMENSIONS :
            {
                const [ width , height ] = reason === FILE_REFUSALS.MIN_DIMENSIONS ? [ minWidth , minHeight ] : [ maxWidth , maxHeight ] ;
                return format( template ?? '{0}' , file.name , file.dimensions ?? '' , dimensionLimit( width , height ) ) ;
            }
            default :
                return format( template ?? '{0}' , file.name ) ;
        }
    } ;

    // Reading and cropping take a while : files taken meanwhile would not count those on their way.
    const reading = pending && Boolean( prepare || crop?.required || checking ) ;

    /**
     * Shrinks an image, when it is asked for.
     * @param {File} file
     * @returns {Promise<Object>}
     */
    const shrink = async file =>
    {
        if ( !resize || !RESIZABLE.test( file.type ) )
        {
            return { file } ;
        }

        const { file : shrunk , height , originalSize , width } = await resizeImage( file , resize === true ? undefined : resize ) ;

        annotating.follow( file , shrunk ) ;
        cropping.follow( file , shrunk ) ;

        return { file : shrunk , height , originalSize , width } ;
    } ;

    /**
     * Shows an image in large before it is taken : cropped, then annotated when it is asked for. An annotation given up goes back to the crop, as it was.
     * @param {File} file
     * @param {Object} review - The words and the look of the dialog that crops.
     * @returns {Promise<?{ file : File , height : number , width : number }>} `null` when the image was given up.
     */
    const look = async ( file , review ) =>
    {
        const cropped = await cropping.ask( file , undefined , review ) ;

        if ( !cropped?.next || leaving.current.aborted )
        {
            return cropped ;
        }

        return await annotating.ask( cropped.file ) ?? ( leaving.current.aborted ? null : look( cropped.file , review ) ) ;
    } ;

    /**
     * Checks a file that was cropped, annotated or cut : its weight as it will be sent, its dimensions as they were cropped. It may be lighter than what was chosen.
     * @param {File} file
     * @param {{ height? : number , width? : number }} size
     * @returns {?{ file : File , reason : string }}
     */
    const checkCropped = ( file , size ) =>
        checkFiles( [ file ] , { ...rules , maxFiles : undefined , minSize : undefined } , { dimensions : new Map( [ [ file , size ] ] ) } ).rejected[ 0 ] ;

    /**
     * The address of what shows a file, itself or the image found in it.
     * @param {File} file
     * @param {Object} [info]
     * @returns {string|undefined}
     */
    const pictureOf = ( file , info ) =>
    {
        const picture = file.type.startsWith( 'image/' ) ? file : info?.poster ;

        if ( !picture )
        {
            return undefined ;
        }

        const url = URL.createObjectURL( picture ) ;
        urlsRef.current.add( url ) ;

        return url ;
    } ;

    /**
     * Shows the files refused, each with its sentence.
     * @param {Array} rejected
     * @param {Map} dimensions
     */
    const refuse = ( rejected , dimensions ) =>
    {
        const rejections = rejected.map( rejection =>
        {
            const size = dimensions.get( rejection.file ) ;
            const file =
            {
                dimensions : size ? `${ size.width } × ${ size.height } px` : undefined ,
                name       : rejection.file.name ,
                size       : rejection.file.size ,
            } ;
            return { ...rejection , message : message( { ...rejection , file } ) } ;
        } ) ;

        setRefused( rejections ) ;

        if ( rejections.length > 0 )
        {
            onReject?.( rejections ) ;
        }
    } ;

    /**
     * @param {Array<{ file : File , path? : string }>} entries
     * @param {Array<{ file : Object , reason : string }>} [refusedBefore] - What the folders refused.
     * @param {Object} [review] - The dialog that shows each image in large before it is taken.
     */
    const take = async ( entries , refusedBefore = [] , review = null ) =>
    {
        if ( disabled || reading || entries.length + refusedBefore.length === 0 )
        {
            return ;
        }

        setPending( true ) ;
        setChecking( Boolean( review ) ) ;
        setAnswered( screen.error ) ;
        setRefused( [] ) ;

        const files = entries.map( ( { file } ) => file ) ;
        const paths = new Map( entries.map( ( { file , path : from } ) => [ file , from ] ) ) ;

        // Only an image that could be taken is decoded : refusing a PDF needs no pixel.
        const dimensions = new Map() ;

        if ( needsDimensions( rules ) )
        {
            await mapPool( files.filter( file => file.type.startsWith( 'image/' ) && matchAccept( file , accept ) ) , async file =>
            {
                try
                {
                    dimensions.set( file , await readImageSize( file ) ) ;
                }
                catch
                {
                    dimensions.set( file , false ) ;
                }
            } ) ;
        }

        const { accepted , rejected } = checkFiles( files , rules , { count : ( itemsRef.current ?? [] ).length , dimensions } ) ;

        rejected.unshift( ...refusedBefore ) ;

        // What each image became, one dialog after the other.
        const cropped = new Map() ;
        const chosen  = [] ;

        for ( const file of accepted )
        {
            const result = review ? await look( file , review ) : cropping.mustAsk( file ) ? await cropping.ask( file ) : undefined ;

            if ( leaving.current.aborted )
            {
                return ;
            }

            if ( result )
            {
                cropped.set( file , result ) ;
            }

            // `null` : given up.
            if ( result !== null )
            {
                chosen.push( file ) ;
            }
        }

        const results = await mapPool( chosen , async file =>
        {
            const from = paths.get( file ) ;
            const size = cropped.get( file ) ?? dimensions.get( file ) ;

            const shrunk = await shrink( cropped.get( file )?.file ?? file ) ;

            return {
                ...size && { height : size.height , width : size.width } ,
                ...shrunk ,
                ...from && { path : from } ,
                ...shrunk.originalSize && { originalSize : file.size } ,
            } ;
        } ) ;

        const taken = [] ;

        results.forEach( ( { status , value } , index ) =>
        {
            const file = chosen[ index ] ;

            if ( status === 'rejected' )
            {
                rejected.push( { file , reason : FILE_REFUSALS.DECODE } ) ;
                return ;
            }

            const size    = cropped.get( file ) ;
            const refusal = size && checkCropped( value.file , size ) ;

            if ( refusal )
            {
                dimensions.set( value.file , size ) ;
                rejected.push( refusal ) ;
                return ;
            }

            taken.push( value ) ;
        } ) ;

        // One after the other : a video is heavy to open.
        if ( prepare )
        {
            for ( const value of taken )
            {
                try
                {
                    value.info = await prepare( value.file , { signal : leaving.current } ) ;
                }
                catch
                {
                    if ( leaving.current.aborted )
                    {
                        return ;
                    }
                }
            }
        }

        const added = taken.map( value =>
        {
            const item = { id : nextId() , ...value } ;

            const picture = pictureOf( item.file , item.info ) ;

            return picture ? { ...item , url : picture } : item ;
        } ) ;

        setPending( false ) ;
        refuse( rejected , dimensions ) ;

        if ( added.length > 0 )
        {
            setItems( [ ...( itemsRef.current ?? [] ) , ...added ] ) ;
        }
    } ;

    /**
     * What was dropped or pasted : the folders are read first, or refused.
     */
    const takeAll = async ( { files , folders : given } ) =>
    {
        const entries = files.map( file => ( { file } ) ) ;

        if ( !folders || given.length === 0 )
        {
            take( entries , given.map( ( { name : folder } ) => refusedFolder( folder , FILE_REFUSALS.FOLDER ) ) ) ;
            return ;
        }

        if ( disabled || reading )
        {
            return ;
        }

        setPending( true ) ;

        const signal = leaving.current ;
        const found  = await readFolders( given , { limit : folderFiles , signal } ).catch( () => null ) ;

        if ( found && !signal.aborted )
        {
            take( [ ...entries , ...found.files ] , found.rejected ) ;
        }
    } ;

    const pasteRef = useFilePaste
    ({
        disabled : !paste || disabled || full ,
        onPaste  : ( files , given ) => takeAll( { files , folders : given } ) ,
    }) ;

    const releaseUrl = url =>
    {
        if ( url && urlsRef.current.has( url ) )
        {
            URL.revokeObjectURL( url ) ;
            urlsRef.current.delete( url ) ;
        }
    } ;

    const remove = item =>
    {
        setItems( list.filter( entry => entry.id !== item.id ) ) ;
        releaseUrl( item.url ) ;
    } ;

    /**
     * Crops or annotates an image of the list, or cuts a sound : the new file takes its place, unless a rule refuses it.
     */
    const change = async ( item , asked ) =>
    {
        setChanging( true ) ;

        const result = await asked ;

        setChanging( false ) ;

        if ( !result || result.file === item.file )
        {
            return ;
        }

        const shrunk  = await shrink( result.file ).catch( () => null ) ;
        const refusal = shrunk ? checkCropped( shrunk.file , result ) : { file : result.file , reason : FILE_REFUSALS.DECODE } ;

        if ( leaving.current.aborted )
        {
            return ;
        }

        refuse( refusal ? [ refusal ] : [] , new Map( refusal ? [ [ refusal.file , result ] ] : [] ) ) ;

        if ( refusal )
        {
            return ;
        }

        let info ;

        try
        {
            info = await prepare?.( shrunk.file , { signal : leaving.current } ) ;
        }
        catch
        {
            // Nothing is known of it : it is taken all the same.
        }

        // Removed meanwhile, or the page was left.
        if ( leaving.current.aborted || !itemsRef.current?.some( ( { id } ) => id === item.id ) )
        {
            return ;
        }

        const { height , width } = { ...result , ...shrunk } ;

        const picture = pictureOf( shrunk.file , info ) ;

        setItems( itemsRef.current.map( entry => entry.id === item.id ? { ...entry , file : shrunk.file , ...width && { height , width } , ...picture && { url : picture } , ...prepare && { info } } : entry ) ) ;

        if ( picture )
        {
            releaseUrl( item.url ) ;
        }
    } ;

    // --------- Dragging over the zone

    const onDragEnter = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        event.preventDefault() ;
        depthRef.current += 1 ;

        // Types only : the names and weights come with the drop. Safari may give none yet — taken as fine, as a folder is, which has none.
        const types = Array.from( event.dataTransfer.items ?? [] ).filter( item => item.kind === 'file' ).map( item => item.type ) ;
        const fits  = types.every( type => ( folders && !type ) || matchAccept( { type } , accept , { unknown : true } ) ) ;

        setHover( fits ? 'accept' : 'reject' ) ;
    } ;

    const onDragOver = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        event.preventDefault() ;
        event.dataTransfer.dropEffect = hover === 'reject' ? 'none' : 'copy' ;
    } ;

    const onDragLeave = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        depthRef.current = Math.max( 0 , depthRef.current - 1 ) ;

        if ( depthRef.current === 0 )
        {
            setHover( 'idle' ) ;
        }
    } ;

    const onDrop = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        event.preventDefault() ;
        depthRef.current = 0 ;
        setHover( 'idle' ) ;
        takeAll( droppedItems( event.dataTransfer ) ) ;
    } ;

    const onPick = event =>
    {
        const files = Array.from( event.target.files ?? [] ) ;

        // Emptied, so the same file can be chosen again.
        event.target.value = '' ;

        take( files.map( file => ( { file } ) ) ) ;
    } ;

    const onPickFolder = event =>
    {
        const { files , rejected } = pickedFolder( event.target.files , { limit : folderFiles } ) ;

        event.target.value = '' ;

        take( files , rejected ) ;
    } ;

    const onCapture = async event =>
    {
        // Full, the button is not `disabled` : it would lose the focus as the last image is taken.
        if ( full || reading || screen.capturing )
        {
            return ;
        }

        const from = event.currentTarget ;
        const file = await screen.capture( event ) ;

        if ( file )
        {
            setCaptured( { file , from } ) ;
        }
    } ;

    // The reader took their time to answer the browser : the picture is taken by the zone as it is now, once nothing else is on its way.
    useEffect( () =>
    {
        if ( !captured || pending || changing )
        {
            return ;
        }

        setCaptured( null ) ;

        // The dialog it was for was closed meanwhile, or its form sent.
        if ( disabled || captured.from?.checkVisibility?.( { visibilityProperty : true } ) === false )
        {
            return ;
        }

        take( [ { file : captured.file } ] , [] ,
        {
            agree        : labels.captureKeep ?? 'Keep this image' ,
            next         : annotate ? labels.annotateTip ?? 'Annotate' : undefined ,
            presentation : crop?.presentation ?? 'fullscreen' ,
            title        : labels.captureCheck ?? 'Check the capture' ,
            // The shape of an avatar is not the one of a page, unless it is imposed.
            ...!crop?.required && { aspect : undefined , aspects : undefined , round : false } ,
        } ) ;
    } ) ;

    const sentenceOfMouse = ( paste && labels.promptPaste ) || labels.prompt ;

    const sentence = hover === 'accept' ? labels.accept : hover === 'reject' ? labels.reject : null ;

    return (
        <div className={ cn( 'flex flex-col gap-3' , className ) } ref={ pasteRef }>

            { label && <FieldTitle as="span" id={ labelId }>{ label }</FieldTitle> }

            <button
                aria-busy        = { pending || undefined }
                aria-describedby = { joinIds( label && labelId , helper && helperId , error && errorId ) }
                className        = { cn(
                    'flex w-full flex-col items-center justify-center gap-2 rounded-box border-2 border-dashed p-8 text-center transition-colors' ,
                    'outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus' ,
                    zoneLooks[ hover ] ,
                    error && hover === 'idle' && 'border-error' ,
                    ( disabled || full ) && 'cursor-not-allowed opacity-50 hover:border-base-content/25 hover:bg-transparent' ,
                    reading && 'cursor-progress' ,
                ) }
                disabled         = { disabled || full }
                onClick          = { reading ? undefined : () => inputRef.current?.click() }
                onDragEnter      = { onDragEnter }
                onDragLeave      = { onDragLeave }
                onDragOver       = { onDragOver }
                onDrop           = { onDrop }
                ref              = { zoneRef }
                type             = "button"
            >
                { pending
                    ? <span aria-hidden="true" className="loading loading-spinner loading-lg text-primary" />
                    : <MdCloudUpload aria-hidden="true" className={ cn( 'size-10' , hover === 'reject' ? 'text-error' : hover === 'accept' ? 'text-primary' : 'text-base-content/50' ) } /> }

                <span className="font-medium">
                    { pending ? labels.processing : sentence ?? prompt ?? (
                        <>
                            <span className="pointer-coarse:hidden">{ sentenceOfMouse }</span>
                            <span className="hidden pointer-coarse:inline">{ labels.touch }</span>
                        </>
                    ) }
                </span>

                { helper && <span className="text-xs text-muted" id={ helperId }>{ helper }</span> }
            </button>

            <input
                accept    = { acceptTokens( accept ).join( ',' ) || undefined }
                className = "hidden"
                multiple  = { maxFiles !== 1 }
                onChange  = { onPick }
                ref       = { inputRef }
                tabIndex  = { -1 }
                type      = "file"
            />

            { hasButtons && (
                <div className="flex flex-wrap gap-2">
                    { offersCapture && (
                        <button
                            aria-busy     = { screen.capturing || undefined }
                            aria-disabled = { full || undefined }
                            className     = { getButtonClassNames( { size : 'sm' , style : GHOST } ) }
                            disabled      = { disabled }
                            onClick       = { onCapture }
                            type          = "button"
                        >
                            { screen.capturing
                                ? <span aria-hidden="true" className="loading loading-spinner loading-xs" />
                                : <MdOutlineScreenshotMonitor aria-hidden="true" className="size-4" /> }
                            { labels.capture ?? 'Capture the page' }
                        </button>
                    ) }
                    { folders && (
                        <button
                            className = { getButtonClassNames( { size : 'sm' , style : GHOST } ) }
                            disabled  = { disabled || full || pending }
                            onClick   = { () => folderRef.current?.click() }
                            type      = "button"
                        >
                            <MdFolderOpen aria-hidden="true" className="size-4" />
                            { labels.chooseFolder ?? 'Choose a folder' }
                        </button>
                    ) }
                </div>
            ) }

            { folders && (
                <input className="hidden" onChange={ onPickFolder } ref={ folderRef } tabIndex={ -1 } type="file" webkitdirectory="" />
            ) }

            { name && (
                <input className="hidden" multiple name={ name } ref={ formRef } tabIndex={ -1 } type="file" />
            ) }

            { refused.slice( 0 , REFUSALS_SHOWN ).map( ( { file , message : text } , index ) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: two refusals may share a file name.
                <ErrorLine key={ `${ file.name }-${ index }` } role="alert">{ text }</ErrorLine>
            ) ) }

            { refused.length > REFUSALS_SHOWN && (
                <ErrorLine icon={ false }>{ format( labels.moreRefused ?? 'And {0} more.' , refused.length - REFUSALS_SHOWN ) }</ErrorLine>
            ) }

            { showList && list.length > 0 && (
                <ul className="flex flex-col divide-y divide-base-content/10 rounded-box bg-base-100">
                    { list.map( item =>
                    {
                        const Icon = fileTypeIcon( item.info?.kind ? `${ item.info.kind }/*` : item.file.type ) ;
                        return (
                            <li className="relative flex items-center gap-3 p-2" key={ item.id }>
                                { item.url
                                    // biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise.
                                    ? <img alt="" className="size-10 shrink-0 rounded-field bg-base-200 object-cover" loading="lazy" src={ item.url } />
                                    : <Icon aria-hidden="true" className="size-10 shrink-0 p-1.5 text-base-content/50" /> }
                                <span className="flex min-w-0 flex-1 flex-col">
                                    <FileName busy={ files.loading } label={ labels.open } name={ item.file.name } onOpen={ files.open && ( () => files.open( item.id ) ) } />
                                    <span className="wrap-anywhere text-xs text-muted tabular-nums">
                                        { item.originalSize ? `${ formatFileSize( item.originalSize , locale ) } → ` : '' }
                                        { formatFileSize( item.file.size , locale ) }
                                        { item.width ? ` · ${ item.width } × ${ item.height } px` : '' }
                                        { folderOf( item.path ) && ` · ${ folderOf( item.path ) }` }
                                        <FileFacts info={ item.info } unplayable={ labels.unplayable } />
                                    </span>
                                </span>
                                { cropping.can( item.file ) && <CropButton disabled={ disabled } label={ format( labels.crop ?? 'Crop “{0}”' , item.file.name ) } onClick={ () => change( item , cropping.ask( item.file ) ) } style="ghost" tip={ labels.cropTip } /> }
                                { annotating.can( item.file ) && <AnnotateButton disabled={ disabled } label={ format( labels.annotate ?? 'Annotate “{0}”' , item.file.name ) } onClick={ () => change( item , annotating.ask( item.file ) ) } style="ghost" tip={ labels.annotateTip } /> }
                                { trimming.can( item.file , item.info ) && <TrimButton disabled={ disabled } label={ format( labels.trim ?? 'Cut “{0}”' , item.file.name ) } onClick={ () => change( item , trimming.ask( item.file , item.info ) ) } style="ghost" tip={ labels.trimTip } /> }
                                <button
                                    aria-label = { format( labels.remove ?? '{0}' , item.file.name ) }
                                    className  = { cn( 'relative' , getButtonClassNames( { shape : CIRCLE , size : 'sm' , style : GHOST } ) ) }
                                    disabled   = { disabled }
                                    onClick    = { () => remove( item ) }
                                    title      = { format( labels.remove ?? '{0}' , item.file.name ) }
                                    type       = "button"
                                >
                                    <MdClose aria-hidden="true" className="size-4" />
                                </button>
                            </li>
                        ) ;
                    } ) }
                </ul>
            ) }

            { files.failed && <ErrorLine role="alert">{ labels.previewFailed ?? 'The viewer could not open. Try again.' }</ErrorLine> }

            { error && <ErrorLine id={ errorId }>{ error }</ErrorLine> }

            { screen.error && screen.error !== answered && <ErrorLine role="alert">{ labels.captureFailed ?? 'The page could not be captured. Try again, or choose an image.' }</ErrorLine> }

            { cropping.failed && <ErrorLine role="alert">{ labels.cropFailed ?? 'The crop could not open. Try again.' }</ErrorLine> }

            { annotating.failed && <ErrorLine role="alert">{ labels.annotateFailed ?? 'The annotation could not open. Try again.' }</ErrorLine> }

            { trimming.failed && <ErrorLine role="alert">{ labels.trimFailed ?? 'The window that cuts could not open. Try again.' }</ErrorLine> }

            { showList && files.viewer }

            { cropping.modal }

            { annotating.modal }

            { trimming.modal }

        </div>
    ) ;
} ;

FileDropzone.displayName = 'FileDropzone' ;

export default FileDropzone ;
