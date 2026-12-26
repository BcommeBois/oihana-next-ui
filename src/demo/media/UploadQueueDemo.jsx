'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Badge            from '@/components/Badge' ;
import Button           from '@/components/Button' ;
import FileDropzone     from '@/components/media/FileDropzone' ;
import UploadQueue      from '@/components/media/UploadQueue' ;
import filesViewer      from '@/components/media/preview/filesViewer' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import Toggle           from '@/components/checkboxes/Toggle' ;

import useFileDrop     from '@/hooks/useFileDrop' ;
import useLeaveWarning from '@/hooks/useLeaveWarning' ;

import useUploadQueue , { defaultUploadSettle , UPLOAD_STATUS , UPLOAD_VERDICTS } from '@/hooks/useUploadQueue' ;

import readMediaInfo from '@/helpers/media/readMediaInfo' ;
import readPdfInfo   from '@/helpers/pdf/readPdfInfo' ;

import useI18n from '@/contexts/locale/useI18n' ;

const NO_FILES = [] ;

/**
 * How fast the pretended server takes the bytes, and how long it works on a file once they all arrived.
 */
const BYTES_PER_SECOND = 1.5 * 1024 * 1024 ;
const MIN_DURATION     = 1200 ;
const PROCESSING_TIME  = 700 ;
const TICK             = 100 ;

/**
 * What the pretended server answers ; `mixed` goes through the others in turn.
 */
const ANSWERS = [ 'created' , 'duplicate' , 'full' , 'network' , 'mixed' ] ;

const MIXED = [ 'created' , 'created' , 'duplicate' , 'created' , 'network' ] ;

const STATUS_OF = { created : 201 , duplicate : 409 , full : 507 } ;

const REASON_OF = { duplicate : 'duplicate' , full : 'storageFull' } ;

/**
 * Reads a file before it leaves, the first page of a PDF included.
 */
const readFile = ( file , options ) => readMediaInfo( file , { ...options , pdf : readPdfInfo } ) ;

/**
 * A small text, taken from a folder deep in the others.
 *
 * @param {string} path - Where it was, its name included.
 * @returns {{ file : File , path : string }}
 */
const deepFile = path => ( { file : new File( [ 'Oihana' ] , path.split( '/' ).pop() , { type : 'text/plain' } ) , path } ) ;

let turn = 0 ;

/**
 * A pretended upload : the bytes leave at `BYTES_PER_SECOND`, then the server works, then it answers.
 *
 * @param {Object} item - The queue's item.
 * @param {Object} options
 * @param {Function} options.onProgress
 * @param {AbortSignal} options.signal
 * @param {string} answer - One of `ANSWERS`.
 * @returns {Promise<{ status : number , data : Object }>}
 */
const pretend = ( item , { onProgress , signal } , answer ) => new Promise( ( resolve , reject ) =>
{
    const kind     = answer === 'mixed' ? MIXED[ turn++ % MIXED.length ] : answer ;
    const duration = Math.max( MIN_DURATION , ( item.size / BYTES_PER_SECOND ) * 1000 ) ;
    const started  = Date.now() ;

    let timer ;

    const abort = () =>
    {
        clearInterval( timer ) ;
        clearTimeout( timer ) ;
        reject( new DOMException( 'Aborted' , 'AbortError' ) ) ;
    } ;

    signal.addEventListener( 'abort' , abort , { once : true } ) ;

    timer = setInterval( () =>
    {
        const ratio = Math.min( 1 , ( Date.now() - started ) / duration ) ;

        if ( kind === 'network' && ratio >= 0.4 )
        {
            clearInterval( timer ) ;
            signal.removeEventListener( 'abort' , abort ) ;
            reject( new TypeError( 'The upload failed : network error' ) ) ;
            return ;
        }

        onProgress( { loaded : Math.round( item.size * ratio ) , ratio , total : item.size } ) ;

        if ( ratio >= 1 )
        {
            clearInterval( timer ) ;
            timer = setTimeout( () =>
            {
                signal.removeEventListener( 'abort' , abort ) ;
                resolve( { data : { name : item.name , reason : REASON_OF[ kind ] } , status : STATUS_OF[ kind ] } ) ;
            }
            , PROCESSING_TIME ) ;
        }
    }
    , TICK ) ;
} ) ;

/**
 * UploadQueue demo.
 *
 * A queue fed by a drop zone, and by files dropped anywhere on the card
 * (`useFileDrop`). The three choices of a screen can be changed : one file or
 * several, one at a time or three, sent at once or after a look. The server
 * is pretended, slow enough to watch the bars, and answers what is chosen :
 * created, already there (refused), full (stops the queue), or a network
 * failure.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.dropzone.queue'] - Dot notation path to the demo locale.
 */
const UploadQueueDemo = ( { path = 'demo.media.dropzone.queue' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ answer      , setAnswer      ] = useState( 'mixed' ) ;
    const [ autoStart   , setAutoStart   ] = useState( false ) ;
    const [ concurrency , setConcurrency ] = useState( 3 ) ;
    const [ oneFile     , setOneFile     ] = useState( false ) ;
    const [ prepare     , setPrepare     ] = useState( true ) ;
    const [ refusals    , setRefusals    ] = useState( [] ) ;
    const [ settled     , setSettled     ] = useState( null ) ;

    const queue = useUploadQueue
    ({
        autoStart ,
        concurrency ,
        onSettled : ( { name , status , verdict } ) => setSettled( { name , status , verdict } ) ,
        prepare   : prepare ? readFile : undefined ,
        send      : ( item , options ) => pretend( item , options , answer ) ,
        settle    : response => response?.status === 507 ? UPLOAD_VERDICTS.STOP : defaultUploadSettle( response ) ,
    }) ;

    // Reloading the page would stop what is on its way.
    useLeaveWarning( queue.busy ) ;

    const full = oneFile && queue.items.length > 0 ;

    const { dragging , dropProps , fits , reading } = useFileDrop
    ({
        disabled : full ,
        folders  : !oneFile ,
        onDrop   : ( files , { paths } ) =>
        {
            setRefusals( [] ) ;
            queue.add( ( oneFile ? files.slice( 0 , 1 ) : files ).map( file => ( { file , path : paths.get( file ) } ) ) ) ;
        } ,
        onReject : setRefusals ,
    }) ;

    const describe = item =>
    {
        if ( item.status === UPLOAD_STATUS.REFUSED || item.verdict === UPLOAD_VERDICTS.STOP )
        {
            return t.reasons?.[ item.response?.data?.reason ] ?? null ;
        }
        return null ;
    } ;

    const action = item => item.response?.status && (
        <Badge color={ item.status === UPLOAD_STATUS.DONE ? 'success' : 'error' } size="sm" style="soft">{ item.response.status }</Badge>
    ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h4 className="font-semibold">{ t.title }</h4>

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <section className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <SegmentedControl
                    ariaLabel = { t.settings?.concurrency }
                    items     = { [ { key : 1 , label : t.settings?.oneByOne } , { key : 3 , label : t.settings?.threeAtOnce } ] }
                    onChange  = { setConcurrency }
                    value     = { concurrency }
                />
                <SegmentedControl
                    ariaLabel = { t.settings?.answer }
                    items     = { ANSWERS.map( key => ( { key , label : t.answers?.[ key ] ?? key } ) ) }
                    onChange  = { setAnswer }
                    value     = { answer }
                />
                <Toggle checked={ autoStart } color="primary" inline label={ t.settings?.autoStart } onChange={ event => setAutoStart( event.target.checked ) } />
                <Toggle checked={ oneFile } color="primary" inline label={ t.settings?.oneFile } onChange={ event => setOneFile( event.target.checked ) } />
                <Toggle checked={ prepare } color="primary" inline label={ t.settings?.prepare } onChange={ event => setPrepare( event.target.checked ) } />
            </section>

            <div className="relative flex flex-col gap-4 rounded-box" { ...dropProps }>

                { dragging && (
                    <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center rounded-box border-2 border-dashed border-primary bg-base-100/85 text-lg font-medium">
                        { fits ? t.veil : t.refused }
                    </div>
                ) }

                <FileDropzone
                    disabled = { full }
                    folders  = { !oneFile }
                    helper   = { oneFile ? t.helperOne : t.helper }
                    maxFiles = { oneFile ? 1 : undefined }
                    onChange = { files => queue.add( files ) }
                    showList = { false }
                    value    = { NO_FILES }
                />

                { reading && <p className="text-sm" role="status">{ t.reading }</p> }

                { refusals.length > 0 && <p className="text-xs text-error" role="alert">{ format( t.refusals ?? '{0}' , refusals.length , refusals.slice( 0 , 3 ).map( ( { file } ) => file.name ).join( ', ' ) ) }</p> }

                <UploadQueue action={ action } crop describe={ describe } preview={ filesViewer } queue={ queue } trim />

                { queue.stopped && <p className="text-sm text-error" role="alert">{ t.stopped }</p> }

                <div className="flex flex-wrap gap-2">
                    <Button color="primary" disabled={ queue.counts.ready + queue.counts.preparing === 0 && !queue.stopped } onClick={ queue.start }>
                        { queue.stopped ? t.resume : format( t.start ?? '{0}' , queue.counts.ready + queue.counts.preparing ) }
                    </Button>
                    <Button disabled={ full } onClick={ () => queue.add( [ deepFile( t.deepPath ) ] ) } style="outline">
                        { t.deep }
                    </Button>
                    <Button disabled={ queue.counts.done + queue.counts.refused + queue.counts.failed + queue.counts.cancelled === 0 } onClick={ queue.clear } style="outline">
                        { t.clear }
                    </Button>
                    <Button disabled={ queue.items.length === 0 } onClick={ queue.reset } style="ghost">
                        { t.reset }
                    </Button>
                </div>

            </div>

            <div className="flex flex-col gap-1">
                <span className="font-mono text-sm">{ t.settled }</span>
                <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ settled ? JSON.stringify( settled , null , 2 ) : t.empty }</pre>
            </div>

        </Container>
    ) ;
} ;

export default UploadQueueDemo ;
