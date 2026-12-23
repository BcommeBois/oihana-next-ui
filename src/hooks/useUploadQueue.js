'use client' ;

/**
 * A queue of files to send : each file with its state and its progress, the
 * whole with its own, and the gestures — start, cancel, retry, remove.
 *
 * The sending is the host's : `send( item , { onProgress , signal } )` sends
 * one file — through {@link module:helpers/net/uploadFile} most often — and
 * returns the answer. `settle( answer , item )` says what that answer is
 * worth : `done`, `refused`, `failed`, or `stop`, which fails the file AND
 * holds the whole queue — the server is full, the session has ended, sending
 * the next files would only fail again. `start()` resumes it.
 *
 * Three choices, left to each screen :
 * - **how many at once** — `concurrency` : `1` sends the files one after the
 *   other, in order ; `3` keeps three on the way ;
 * - **when they leave** — `autoStart` : off, a file added waits `ready`, to be
 *   looked at, removed, then sent by `start()` ; on, it leaves at once ;
 * - **how many files** — the host's : a zone that takes one file makes a queue
 *   of one.
 *
 * The defaults are the careful ones : one at a time, nothing sent before
 * `start()`.
 *
 * With `prepare`, each file is read before it is sent — its length, an image of
 * it — and what was found is in `item.info`, for `send` to join to the file.
 * One file at a time ; a failure leaves `info` empty and stops nothing.
 *
 * `replace( id , file )` puts another file in the place of one that has not left,
 * and answers `false` when it was too late.
 *
 * `start()` may come before the end : a file still being read is then `asked`,
 * and leaves as soon as it is ready.
 *
 * Each item is `{ id , file , name , size , type , info , preview , status ,
 * loaded , ratio , response , error , verdict }`. `preview` is an object URL of
 * an image, or of the `poster` that `prepare` found, released when the item
 * goes. `total` is the progress of the whole, counted in BYTES — a large file
 * weighs more than a small one — over the files that were started and not
 * cancelled : `{ files , settled , loaded , bytes , ratio }`. `counts` gives the
 * number of items in each state.
 *
 * @module hooks/useUploadQueue
 *
 * @param {Object} options
 * @param {Function} options.send - `( item , { onProgress , signal } ) => Promise<*>` : sends one file and returns the answer. A rejection fails the item ; an `AbortError` from `signal` cancels it.
 * @param {Function} [options.settle] - `( answer , item ) => 'done' | 'refused' | 'failed' | 'stop'`. By default, an answer's `status` : 2xx done, 4xx refused, anything else failed.
 * @param {number} [options.concurrency=1] - How many files are on the way at once.
 * @param {boolean} [options.autoStart=false] - Send a file as soon as it is added.
 * @param {Function} [options.onSettled] - `( item ) => void`, once a file is done, refused, failed or cancelled.
 * @param {Function} [options.prepare] - `( file , { signal } ) => Promise<Object>`, {@link module:helpers/media/readMediaInfo} most often : its result is `item.info`. Off by default.
 *
 * @returns {{ items : Array , total : Object , counts : Object , busy : boolean , stopped : boolean , add : Function , start : Function , cancel : Function , retry : Function , remove : Function , replace : Function , clear : Function , reset : Function }}
 *
 * @example
 * ```jsx
 * const queue = useUploadQueue
 * ({
 *     concurrency : 3 ,
 *     send        : ( item , { onProgress , signal } ) => uploadFile( '/api/files' , { file : item.file , onProgress , signal } ) ,
 *     settle      : ( { status } ) => status === 507 ? UPLOAD_VERDICTS.STOP : defaultUploadSettle( { status } ) ,
 * }) ;
 *
 * <FileDropzone onChange={ files => queue.add( files ) } showList={ false } value={ [] } />
 * <UploadQueue queue={ queue } />
 * <Button disabled={ queue.counts.ready === 0 } onClick={ queue.start }>Send</Button>
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

/**
 * The states of a file in the queue.
 *
 * `preparing` while `prepare` reads the file ; `ready` waits for `start()` ;
 * `waiting` for its turn ; `sending` while its bytes leave ; `processing` once they all left and the answer has not come.
 *
 * @type {{ CANCELLED : string , DONE : string , FAILED : string , PREPARING : string , PROCESSING : string , READY : string , REFUSED : string , SENDING : string , WAITING : string }}
 */
export const UPLOAD_STATUS = Object.freeze(
{
    CANCELLED  : 'cancelled' ,
    DONE       : 'done' ,
    FAILED     : 'failed' ,
    PREPARING  : 'preparing' ,
    PROCESSING : 'processing' ,
    READY      : 'ready' ,
    REFUSED    : 'refused' ,
    SENDING    : 'sending' ,
    WAITING    : 'waiting' ,
} ) ;

/**
 * What an answer is worth, as `settle` says it.
 *
 * `stop` fails the file and holds the queue until `start()`.
 *
 * @type {{ DONE : string , FAILED : string , REFUSED : string , STOP : string }}
 */
export const UPLOAD_VERDICTS = Object.freeze(
{
    DONE    : 'done' ,
    FAILED  : 'failed' ,
    REFUSED : 'refused' ,
    STOP    : 'stop' ,
} ) ;

const { CANCELLED , DONE , FAILED , PREPARING , PROCESSING , READY , REFUSED , SENDING , WAITING } = UPLOAD_STATUS ;

const IN_FLIGHT = new Set( [ SENDING , PROCESSING ] ) ;

// Not on its way yet.
const REPLACEABLE = new Set( [ PREPARING , READY , WAITING ] ) ;

const SETTLED   = new Set( [ CANCELLED , DONE , FAILED , REFUSED ] ) ;

const NO_ITEMS = [] ;

/**
 * The default `settle` : an answer's `status`, 2xx done, 4xx refused, anything else failed.
 *
 * @param {?{ status : number }} answer
 * @returns {string}
 */
export const defaultUploadSettle = answer =>
{
    const status = answer?.status ;

    if ( status >= 200 && status < 300 )
    {
        return UPLOAD_VERDICTS.DONE ;
    }

    if ( status >= 400 && status < 500 )
    {
        return UPLOAD_VERDICTS.REFUSED ;
    }

    return UPLOAD_VERDICTS.FAILED ;
} ;

let lastId = 0 ;

/**
 * An id for an item : `crypto.randomUUID` needs HTTPS, a lab on a local network has none.
 * @returns {string}
 */
const nextId = () => `upload-${ Date.now().toString( 36 ) }-${ ++lastId }` ;

/**
 * The address of an image, or none.
 *
 * @param {*} file
 * @returns {?string}
 */
const imageAddress = file => typeof Blob !== 'undefined' && file instanceof Blob && file.type.startsWith( 'image/' ) && typeof URL.createObjectURL === 'function' ? URL.createObjectURL( file ) : null ;

/**
 * An item made of a file, or of an entry that holds one (`{ file , info }`, as `FileDropzone` gives them).
 *
 * @param {File|Blob|{ file : File|Blob , info? : Object }} entry
 * @param {string} status
 * @returns {?Object}
 */
const toItem = ( entry , status ) =>
{
    const file = typeof Blob !== 'undefined' && entry instanceof Blob ? entry : entry?.file ;

    if ( !file || typeof file.size !== 'number' )
    {
        return null ;
    }

    const info = file === entry ? null : entry.info ?? null ;

    return {
        error    : null ,
        file     ,
        id       : nextId() ,
        info     ,
        loaded   : 0 ,
        name     : file.name ?? entry?.name ?? '' ,
        path     : file === entry ? null : entry.path ?? null ,
        preview  : imageAddress( file ) ?? imageAddress( info?.poster ) ,
        ratio    : 0 ,
        response : null ,
        size     : file.size ,
        status   ,
        type     : file.type ?? '' ,
        verdict  : null ,
    } ;
} ;

/**
 * Releases the preview of the items.
 * @param {Array} items
 */
const release = items =>
{
    for ( const item of items )
    {
        if ( item.preview )
        {
            URL.revokeObjectURL( item.preview ) ;
        }
    }
} ;

const useUploadQueue =
({
    autoStart   = false ,
    concurrency = 1 ,
    onSettled ,
    prepare ,
    send ,
    settle      = defaultUploadSettle ,
} = {} ) =>
{
    const [ items   , setItems   ] = useState( NO_ITEMS ) ;
    const [ stopped , setStopped ] = useState( false ) ;

    // The queue as it is now : the callbacks of an upload outlive the render that started it.
    const itemsRef    = useRef( NO_ITEMS ) ;
    const stoppedRef  = useRef( false ) ;
    const controllers = useRef( new Map() ) ;
    const mounted     = useRef( false ) ;

    // The one file being read.
    const preparing = useRef( null ) ;

    const latest = useRef( { autoStart , concurrency , onSettled , prepare , send , settle } ) ;
    useEffect( () =>
    {
        latest.current = { autoStart , concurrency , onSettled , prepare , send , settle } ;
    } ) ;

    useEffect( () =>
    {
        mounted.current = true ;
        const running = controllers.current ;
        return () =>
        {
            mounted.current = false ;
            for ( const controller of running.values() )
            {
                controller.abort() ;
            }
            running.clear() ;
            preparing.current?.controller.abort() ;
            preparing.current = null ;
            release( itemsRef.current ) ;
            itemsRef.current = NO_ITEMS ;
        } ;
    }
    , [] ) ;

    const commit = next =>
    {
        itemsRef.current = next ;
        if ( mounted.current )
        {
            setItems( next ) ;
        }
    } ;

    const patch = ( id , changes ) => commit( itemsRef.current.map( item => item.id === id ? { ...item , ...changes } : item ) ) ;

    const hold = value =>
    {
        stoppedRef.current = value ;
        if ( mounted.current )
        {
            setStopped( value ) ;
        }
    } ;

    const launch = item =>
    {
        const controller = new AbortController() ;
        controllers.current.set( item.id , controller ) ;

        patch( item.id , { error : null , loaded : 0 , ratio : 0 , response : null , status : SENDING , verdict : null } ) ;

        const onProgress = ( { loaded = 0 , ratio = 0 } = {} ) =>
        {
            if ( !controller.signal.aborted )
            {
                patch( item.id , { loaded , ratio , status : ratio >= 1 ? PROCESSING : SENDING } ) ;
            }
        } ;

        Promise.resolve()
            .then( () => latest.current.send( item , { onProgress , signal : controller.signal } ) )
            .then
            (
                response =>
                {
                    const verdict = latest.current.settle( response , item ) ?? UPLOAD_VERDICTS.FAILED ;
                    const status  = verdict === UPLOAD_VERDICTS.DONE ? DONE : verdict === UPLOAD_VERDICTS.REFUSED ? REFUSED : FAILED ;

                    if ( verdict === UPLOAD_VERDICTS.STOP )
                    {
                        hold( true ) ;
                    }

                    patch( item.id , { loaded : item.size , ratio : 1 , response , status , verdict } ) ;
                } ,
                error =>
                {
                    const cancelled = controller.signal.aborted || error?.name === 'AbortError' ;
                    patch( item.id , { error : cancelled ? null : error , status : cancelled ? CANCELLED : FAILED , verdict : cancelled ? null : UPLOAD_VERDICTS.FAILED } ) ;
                }
            )
            .finally( () =>
            {
                controllers.current.delete( item.id ) ;

                if ( !mounted.current )
                {
                    return ;
                }

                const settled = itemsRef.current.find( entry => entry.id === item.id ) ;

                if ( settled )
                {
                    latest.current.onSettled?.( settled ) ;
                }

                pump() ;
            } ) ;
    } ;

    const pump = () =>
    {
        if ( stoppedRef.current || !mounted.current )
        {
            return ;
        }

        const limit = Math.max( 1 , latest.current.concurrency ?? 1 ) ;
        const queue = itemsRef.current ;

        let running = queue.filter( item => IN_FLIGHT.has( item.status ) ).length ;

        for ( const item of queue )
        {
            if ( running >= limit )
            {
                break ;
            }

            if ( item.status === WAITING )
            {
                running += 1 ;
                launch( item ) ;
            }
        }
    } ;

    // Reads the next file : one at a time, a video is heavy to open.
    const prepareNext = () =>
    {
        if ( preparing.current || !mounted.current )
        {
            return ;
        }

        const item = itemsRef.current.find( entry => entry.status === PREPARING ) ;

        if ( !item )
        {
            return ;
        }

        const controller = new AbortController() ;

        preparing.current = { controller , id : item.id } ;

        const finish = ( info = null ) =>
        {
            // Cancelled, removed, or the queue was emptied : another file has its turn.
            if ( preparing.current?.controller !== controller )
            {
                return ;
            }

            preparing.current = null ;

            const { asked } = itemsRef.current.find( entry => entry.id === item.id ) ;

            patch( item.id , { info , preview : item.preview ?? imageAddress( info?.poster ) , status : asked ? WAITING : READY } ) ;

            pump() ;
            prepareNext() ;
        } ;

        Promise.resolve()
            .then( () => latest.current.prepare?.( item.file , { signal : controller.signal } ) )
            .then( finish , () => finish() ) ;
    } ;

    /**
     * Gives up reading a file.
     * @param {string} id
     */
    const stopPreparing = id =>
    {
        if ( preparing.current?.id === id )
        {
            preparing.current.controller.abort() ;
            preparing.current = null ;
        }
    } ;

    /**
     * Adds files — `File`s, or entries `{ file , info? , path? }` — at the end of the queue.
     * @param {Iterable} entries
     * @returns {string[]} The ids of the items added.
     */
    const add = entries =>
    {
        const status = latest.current.autoStart ? WAITING : READY ;

        const added = Array.from( entries ?? [] )
            .map( entry => toItem( entry , status ) )
            .filter( Boolean )
            .map( item => latest.current.prepare && !item.info ? { ...item , asked : status === WAITING , status : PREPARING } : item ) ;

        if ( added.length === 0 )
        {
            return [] ;
        }

        commit( [ ...itemsRef.current , ...added ] ) ;

        if ( status === WAITING )
        {
            pump() ;
        }

        prepareNext() ;

        return added.map( item => item.id ) ;
    } ;

    /**
     * Sends the items that are ready, and those being prepared as soon as they are ; resumes a queue that was stopped.
     */
    const start = () =>
    {
        hold( false ) ;
        commit( itemsRef.current.map( item =>
        {
            switch ( item.status )
            {
                case PREPARING : return { ...item , asked : true } ;
                case READY     : return { ...item , status : WAITING } ;
                default        : return item ;
            }
        } ) ) ;
        pump() ;
    } ;

    /**
     * Cancels an item on its way, being prepared, or waiting its turn.
     * @param {string} id
     */
    const cancel = id =>
    {
        const controller = controllers.current.get( id ) ;

        if ( controller )
        {
            controller.abort() ;
            return ;
        }

        const item = itemsRef.current.find( entry => entry.id === id ) ;

        if ( item?.status === WAITING || item?.status === PREPARING )
        {
            stopPreparing( id ) ;
            patch( id , { status : CANCELLED } ) ;
            prepareNext() ;
        }
    } ;

    /**
     * Sends again an item that failed, was refused or was cancelled, without preparing it again ; resumes a stopped queue.
     * @param {string} id
     */
    const retry = id =>
    {
        const item = itemsRef.current.find( entry => entry.id === id ) ;

        if ( !item || !SETTLED.has( item.status ) || item.status === DONE )
        {
            return ;
        }

        hold( false ) ;
        patch( id , { error : null , loaded : 0 , ratio : 0 , response : null , status : WAITING , verdict : null } ) ;
        pump() ;
    } ;

    /**
     * Puts another file in the place of one that has not left : an image that was cropped, most often. It is read
     * again when `prepare` is on.
     * @param {string} id
     * @param {File|Blob} file
     * @returns {boolean} `false` when it was too late.
     */
    const replace = ( id , file ) =>
    {
        const item = itemsRef.current.find( entry => entry.id === id ) ;
        const next = REPLACEABLE.has( item?.status ) ? toItem( { file , path : item.path } , READY ) : null ;

        if ( !next )
        {
            return false ;
        }

        const asked = item.status === WAITING || Boolean( item.asked ) ;

        stopPreparing( id ) ;
        release( [ item ] ) ;
        patch( id , { ...next , asked , id , status : latest.current.prepare ? PREPARING : asked ? WAITING : READY } ) ;

        pump() ;
        prepareNext() ;

        return true ;
    } ;

    /**
     * Takes an item out of the queue — never one on its way : cancel it first.
     * @param {string} id
     */
    const remove = id =>
    {
        const item = itemsRef.current.find( entry => entry.id === id ) ;

        if ( !item || IN_FLIGHT.has( item.status ) )
        {
            return ;
        }

        stopPreparing( id ) ;
        release( [ item ] ) ;
        commit( itemsRef.current.filter( entry => entry.id !== id ) ) ;
        prepareNext() ;
    } ;

    /**
     * Takes out every item that is over : done, refused, failed, cancelled.
     */
    const clear = () =>
    {
        release( itemsRef.current.filter( item => SETTLED.has( item.status ) ) ) ;
        commit( itemsRef.current.filter( item => !SETTLED.has( item.status ) ) ) ;
    } ;

    /**
     * Cancels everything on its way and empties the queue.
     */
    const reset = () =>
    {
        for ( const controller of controllers.current.values() )
        {
            controller.abort() ;
        }
        controllers.current.clear() ;
        preparing.current?.controller.abort() ;
        preparing.current = null ;
        release( itemsRef.current ) ;
        hold( false ) ;
        commit( NO_ITEMS ) ;
    } ;

    const counts = { cancelled : 0 , done : 0 , failed : 0 , preparing : 0 , processing : 0 , ready : 0 , refused : 0 , sending : 0 , waiting : 0 } ;

    let bytes  = 0 ;
    let loaded = 0 ;
    let files  = 0 ;

    // A file to send as soon as it is read.
    let expected = false ;

    for ( const item of items )
    {
        counts[ item.status ] += 1 ;

        if ( item.status === READY || item.status === CANCELLED || ( item.status === PREPARING && !item.asked ) )
        {
            continue ;
        }

        expected ||= item.status === PREPARING ;

        files += 1 ;
        bytes += item.size ;

        if ( SETTLED.has( item.status ) )
        {
            loaded += item.size ;
        }
        else if ( IN_FLIGHT.has( item.status ) )
        {
            loaded += Math.min( item.loaded , item.size ) ;
        }
    }

    const total =
    {
        bytes  ,
        files  ,
        loaded ,
        ratio   : bytes > 0 ? loaded / bytes : 0 ,
        settled : counts.done + counts.refused + counts.failed ,
    } ;

    const busy = counts.sending + counts.processing > 0 || ( !stopped && ( expected || counts.waiting > 0 ) ) ;

    return { add , busy , cancel , clear , counts , items , remove , replace , reset , retry , start , stopped , total } ;
} ;

export default useUploadQueue ;
