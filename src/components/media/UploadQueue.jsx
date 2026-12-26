'use client' ;

import { useState } from 'react' ;

import {
    MdClose ,
    MdOutlineCancel ,
    MdRefresh ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import cn from '../../themes/helpers/cn' ;

import getButtonClassNames , { CIRCLE , GHOST } from '../../themes/components/button' ;

import useI18n         from '../../contexts/locale/useI18n' ;
import NO_LOCALE       from '../../contexts/locale/noLocale' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import { UPLOAD_STATUS } from '../../hooks/useUploadQueue' ;

import folderOf       from '../../helpers/files/folderOf' ;
import formatFileSize from '../../helpers/files/formatFileSize' ;

import Progress     from '../progress/Progress' ;
import fileTypeIcon from './fileTypeIcon' ;

import CropButton  from './cropper/CropButton' ;
import useFileCrop from './cropper/useFileCrop' ;

import FileFacts       from './preview/FileFacts' ;
import FileName        from './preview/FileName' ;
import useFilesPreview from './preview/useFilesPreview' ;

import TrimButton  from './trimmer/TrimButton' ;
import useFileTrim from './trimmer/useFileTrim' ;

const { CANCELLED , DONE , FAILED , PREPARING , PROCESSING , READY , REFUSED , SENDING , WAITING } = UPLOAD_STATUS ;

const NO_ITEMS = [] ;

/**
 * The colour of a state's words.
 */
const statusLooks =
{
    [ CANCELLED  ] : 'text-base-content/50' ,
    [ DONE       ] : 'text-success' ,
    [ FAILED     ] : 'text-error' ,
    [ PREPARING  ] : 'text-base-content/70' ,
    [ PROCESSING ] : 'text-base-content/70' ,
    [ READY      ] : 'text-base-content/70' ,
    [ REFUSED    ] : 'text-error' ,
    [ SENDING    ] : 'text-base-content/70' ,
    [ WAITING    ] : 'text-base-content/50' ,
} ;

const ACTION = getButtonClassNames( { shape : CIRCLE , size : 'sm' , style : GHOST } ) ;

/**
 * One file of the queue : its thumbnail or its icon, its name, its weight, its
 * state, its bar while it leaves, and its gestures.
 */
const UploadQueueItem = ( { action , busy , describe , disabled , item , labels , locale , onCancel , onCrop , onOpen , onRemove , onRetry , onTrim } ) =>
{
    const [ broken , setBroken ] = useState( null ) ;

    const { asked , info , name , path , preview , ratio , size , status , type } = item ;

    const Icon    = fileTypeIcon( info?.kind ? `${ info.kind }/*` : type ) ;
    const percent = Math.round( ratio * 100 ) ;
    const moving  = status === SENDING || status === PROCESSING ;
    const read    = status === PREPARING ;
    const here    = status === READY || ( read && !asked ) ;

    const words = describe?.( item ) ?? format( labels.status?.[ status ] ?? status , percent ) ;

    const button = ( label , onClick , Glyph ) => (
        <button
            aria-label = { format( label ?? '{0}' , name ) }
            className  = { ACTION }
            disabled   = { disabled }
            onClick    = { () => onClick?.( item.id ) }
            title      = { format( label ?? '{0}' , name ) }
            type       = "button"
        >
            <Glyph aria-hidden="true" className="size-4" />
        </button>
    ) ;

    return (
        <li className="relative flex items-center gap-3 p-2" data-status={ status }>

            { preview && broken !== preview
                // biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise.
                ? <img alt="" className="size-10 shrink-0 rounded-field bg-base-200 object-cover" onError={ () => setBroken( preview ) } src={ preview } />
                : <Icon aria-hidden="true" className="size-10 shrink-0 p-1.5 text-base-content/50" /> }

            <span className="flex min-w-0 flex-1 flex-col gap-1">
                <FileName busy={ busy } label={ labels.open } name={ name } onOpen={ onOpen } />
                <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 text-xs">
                    <span className="min-w-0 wrap-anywhere text-base-content/60 tabular-nums">
                        { formatFileSize( size , locale ) }
                        { folderOf( path ) && ` · ${ folderOf( path ) }` }
                        <FileFacts info={ info } unplayable={ labels.unplayable } />
                    </span>
                    <span className={ cn( 'min-w-0 wrap-anywhere tabular-nums' , statusLooks[ status ] ) }>{ words }</span>
                </span>
                { ( moving || read ) && (
                    <Progress
                        aria-label        = { format( ( read ? labels.preparation : labels.progress ) ?? '{0}' , name ) }
                        className         = "gap-0"
                        color             = "primary"
                        progressClassName = "h-1.5"
                        value             = { status === SENDING ? percent : undefined }
                    />
                ) }
            </span>

            <span className="relative flex shrink-0 items-center gap-1">
                { action?.( item ) }
                { here && onCrop && <CropButton disabled={ disabled } label={ format( labels.crop ?? 'Crop “{0}”' , name ) } onClick={ onCrop } style="ghost" tip={ labels.cropTip } /> }
                { here && onTrim && <TrimButton disabled={ disabled } label={ format( labels.trim ?? 'Cut “{0}”' , name ) } onClick={ onTrim } style="ghost" tip={ labels.trimTip } /> }
                { ( moving || status === WAITING || ( read && asked ) ) && onCancel && button( labels.cancel , onCancel , MdOutlineCancel ) }
                { ( status === FAILED || status === CANCELLED ) && onRetry && button( labels.retry , onRetry , MdRefresh ) }
                { ( here || status === REFUSED || status === FAILED || status === CANCELLED ) && onRemove && button( labels.remove , onRemove , MdClose ) }
            </span>

        </li>
    ) ;
} ;

/**
 * UploadQueue — the files of an upload, each with its state and its bar, and
 * the progress of the whole above them.
 *
 * It shows what {@link module:hooks/useUploadQueue} holds : pass the hook's
 * return as `queue`, and the gestures follow — cancel a file on its way or
 * waiting, retry one that failed or was cancelled, remove one that is ready,
 * refused, failed or cancelled. A refused file is not retried : sending it
 * again would be refused again. A file SENT has no remove button : beside a
 * file that is now on the server, a cross reads as « delete it » — the line
 * goes with `queue.clear()`, the host's « clear the list ».
 *
 * The bar of the whole counts BYTES, over the files started : « 3 / 5 files ·
 * 62 % · 18 MB of 29 MB ». It shows when more than one file is on the way
 * (`showTotal="auto"`) — one file has its own bar.
 *
 * `describe( item )` replaces the words of a state — to say why the server
 * refused a file, read from `item.response` ; `action( item )` adds a gesture
 * of the host's to a line, before the others.
 *
 * With `preview`, a file opens in the viewer when its line is pressed, the
 * others beside it as an album. Nothing is sent for that : the file is read on
 * the device.
 *
 * With `crop`, an image that has not been asked to leave has a button to crop it : the
 * new file takes its place, and is read again when the queue prepares its files. With
 * `trim`, a sound has one to cut its start and its end ; it needs the optional `mediabunny`.
 *
 * Starting the queue is the host's : a button calling `queue.start()`, the
 * queue showing the files `ready` until then.
 *
 * @module components/media/UploadQueue
 *
 * @example
 * ```jsx
 * const queue = useUploadQueue( { concurrency : 3 , send } ) ;
 *
 * <UploadQueue
 *     action   = { item => item.status === 'done' && <a href={ `/files/${ item.response.data.id }` }>Open</a> }
 *     describe = { item => item.status === 'refused' ? reasons[ item.response?.data?.reason ] : null }
 *     queue    = { queue }
 * />
 * ```
 *
 * @param {Object} props
 * @param {Object} props.queue - What `useUploadQueue` returns.
 * @param {Function} [props.action] - `( item ) => ReactNode`, a gesture of the host's on a line.
 * @param {string} [props.className] - Additional classes for the container.
 * @param {boolean|Object} [props.crop=false] - A button to crop each image ; an object for the props of {@link module:components/media/ImageCropperModal}.
 * @param {Function} [props.describe] - `( item ) => ?string`, the words of a state ; `null` keeps the default.
 * @param {boolean} [props.disabled=false] - Disable the gestures.
 * @param {string} [props.path='components.media.uploadQueue'] - i18n path of the labels.
 * @param {Function} [props.preview] - {@link module:components/media/preview/filesViewer}, for the files to be seen. It needs `react-pdf`, as `MediaViewer` does.
 * @param {boolean|'auto'} [props.showTotal='auto'] - Show the bar of the whole : `auto` when more than one file is on the way.
 * @param {boolean|Object} [props.trim=false] - A button to cut each sound ; an object for the props of {@link module:components/media/AudioTrimmerModal}.
 */
const UploadQueue =
({
    action ,
    className ,
    crop      = false ,
    describe ,
    disabled  = false ,
    path      = 'components.media.uploadQueue' ,
    preview ,
    queue ,
    showTotal = 'auto' ,
    trim      = false ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const { locale } = useNumberFormat() ;

    const items = queue?.items ?? NO_ITEMS ;
    const total = queue?.total ;

    const files = useFilesPreview( items.map( ( { file , id , info , preview : poster } ) => ( { file , id , info , poster } ) ) , preview ) ;

    const cropping = useFileCrop( crop ) ;
    const trimming = useFileTrim( trim ) ;

    const change = async ( { file , id } , asked ) =>
    {
        const result = await asked ;

        if ( result && result.file !== file )
        {
            queue.replace( id , result.file ) ;
        }
    } ;

    if ( items.length === 0 )
    {
        return null ;
    }

    const withTotal = total && ( showTotal === 'auto' ? total.files > 1 : Boolean( showTotal ) ) ;
    const percent   = Math.round( ( total?.ratio ?? 0 ) * 100 ) ;

    return (
        <div className={ cn( 'flex flex-col gap-3' , className ) }>

            { withTotal && (
                <Progress
                    aria-label = { labels.total?.label }
                    color      = { queue.stopped ? 'error' : total.settled === total.files ? 'success' : 'primary' }
                    label      = { format( labels.total?.text ?? '{0} / {1}' , total.settled , total.files , percent , formatFileSize( total.loaded , locale ) , formatFileSize( total.bytes , locale ) ) }
                    value      = { percent }
                />
            ) }

            <ul className="flex flex-col divide-y divide-base-content/10 rounded-box bg-base-100">
                { items.map( item => (
                    <UploadQueueItem
                        action   = { action }
                        busy     = { files.loading }
                        describe = { describe }
                        disabled = { disabled }
                        item     = { item }
                        key      = { item.id }
                        labels   = { labels }
                        locale   = { locale }
                        onCancel = { queue.cancel }
                        onCrop   = { cropping.can( item.file ) ? () => change( item , cropping.ask( item.file ) ) : undefined }
                        onOpen   = { files.open && ( () => files.open( item.id ) ) }
                        onRemove = { queue.remove }
                        onRetry  = { queue.retry }
                        onTrim   = { trimming.can( item.file , item.info ) ? () => change( item , trimming.ask( item.file , item.info ) ) : undefined }
                    />
                ) ) }
            </ul>

            { files.failed && <p className="text-xs text-error" role="alert">{ labels.previewFailed ?? 'The viewer could not open. Try again.' }</p> }

            { cropping.failed && <p className="text-xs text-error" role="alert">{ labels.cropFailed ?? 'The crop could not open. Try again.' }</p> }

            { trimming.failed && <p className="text-xs text-error" role="alert">{ labels.trimFailed ?? 'The window that cuts could not open. Try again.' }</p> }

            { files.viewer }

            { cropping.modal }

            { trimming.modal }

        </div>
    ) ;
} ;

UploadQueue.displayName = 'UploadQueue' ;

export default UploadQueue ;
