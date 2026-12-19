'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import dispositionFileName from '../helpers/net/dispositionFileName' ;
import fileShareErrors     from '../helpers/net/fileShareErrors' ;

/**
 * The error the browser raises when the reader closes the share sheet.
 * @type {string}
 */
const ABORT_ERROR = 'AbortError' ;

/**
 * The header naming the file of an answer.
 * @type {string}
 */
const CONTENT_DISPOSITION = 'Content-Disposition' ;

/**
 * Whether this browser shares files at all.
 * @returns {boolean}
 */
const sharesFiles = () =>
    typeof navigator !== 'undefined'
    && typeof navigator.share === 'function'
    && typeof navigator.canShare === 'function' ;

/**
 * What identifies a source between two renders : an address — with its
 * headers — is compared by value, so `{ url , headers }` written inline is the
 * same source ; a function by identity.
 *
 * @param {?(string|Object|Function)} source
 * @returns {*}
 */
const sourceKey = source =>
{
    if ( source !== null && typeof source === 'object' )
    {
        return `${ source.url }\n${ JSON.stringify( source.headers ?? {} ) }` ;
    }

    return source ?? null ;
} ;

/**
 * Reads the file of a source : fetched from an address, or given by a
 * function.
 *
 * @param {string|{ url : string , headers? : Object }|Function} source
 * @param {string} fallbackName - The name when the source names none.
 * @returns {Promise<File>}
 */
const readFile = async ( source , fallbackName ) =>
{
    if ( typeof source === 'string' || ( source !== null && typeof source === 'object' ) )
    {
        const url     = typeof source === 'string' ? source : source.url ;
        const headers = typeof source === 'string' ? undefined : source.headers ;

        const response = await fetch( url , { credentials : 'same-origin' , headers } ) ;

        if ( !response.ok )
        {
            throw new Error( `HTTP ${ response.status }` ) ;
        }

        const blob = await response.blob() ;
        const name = dispositionFileName( response.headers.get( CONTENT_DISPOSITION ) ) ?? fallbackName ;

        return new File( [ blob ] , name , { type : blob.type } ) ;
    }

    const given = await source() ;

    if ( given instanceof File )
    {
        return given ;
    }

    if ( given instanceof Blob )
    {
        return new File( [ given ] , fallbackName , { type : given.type } ) ;
    }

    throw new Error( 'The source gave no file.' ) ;
} ;

/**
 * Sends a FILE — not a link — through the system's share sheet (Mail,
 * Messages, AirDrop, a messaging app…), with the Web Share API.
 *
 * The browser opens the sheet only right after a gesture of the reader, and
 * a download spends that gesture : click, then fetch, then share is too late
 * on Safari, which refuses. So the file is read AHEAD — `prepare()`, called
 * when the menu holding the entry opens, or on hover — and the click only
 * hands it over — `share()`, called straight from the click handler.
 *
 * - `available` is `false` where the browser has no share sheet for files :
 *   many desktop browsers. Leave the entry out then. Read after mount — `false`
 *   on the server and at hydration.
 * - The file is named by the `Content-Disposition` of the answer, else
 *   `fileName`, else `title`.
 * - The file prepared is forgotten when `source` changes. An address, with
 *   or without headers, is compared by value ; a function by identity, so it
 *   must keep it between renders (`useCallback`) : a new function is a new
 *   file.
 * - The reader closing the sheet is not a failure.
 *
 * @module hooks/useFileShare
 *
 * @param {?(string|{ url : string , headers? : Object }|function(): Promise<(Blob|File)>)} source - An address,
 * read with the page's cookies ; `{ url , headers }` for an API guarded by a header (`Authorization`) ; or a
 * function giving the file — one made in the page. `null` shares nothing.
 * @param {Object}   [options]
 * @param {string}   [options.title='']  - The title handed to the sheet.
 * @param {string}   [options.fileName]  - The file's name when the answer names none, or for a `Blob`.
 * @param {Function} [options.onError]   - `( kind ) => void`, `kind` one of `fileShareErrors`.
 * @returns {{ available : boolean , ready : boolean , preparing : boolean , prepare : () => Promise<void> , share : () => Promise<void> }}
 *
 * @example
 * ```jsx
 * const { available , ready , prepare , share } = useFileShare( '/api/files/report' ,
 * {
 *     title   : 'Report' ,
 *     onError : kind => toast( messages[ kind ] ) ,
 * } ) ;
 *
 * return available && (
 *     <Button disabled={ !ready } onClick={ share } onPointerEnter={ prepare }>Send…</Button>
 * ) ;
 * ```
 */
const useFileShare = ( source , { title = '' , fileName , onError } = {} ) =>
{
    const [ available , setAvailable ] = useState( false ) ;
    const [ prepared  , setPrepared  ] = useState( null ) ;
    const [ reading   , setReading   ] = useState( null ) ;

    const busy = useRef( null ) ;

    const present = source !== null && source !== undefined ;

    const identity = sourceKey( source ) ;

    useEffect( () =>
    {
        setAvailable( sharesFiles() && present ) ;
    } ,
    [ present ] ) ;

    const file = prepared?.identity === identity ? prepared.file : null ;

    const preparing = present && reading === identity ;

    const prepare = async () =>
    {
        if ( !available || file || busy.current === identity )
        {
            return ;
        }

        const asked = identity ;

        busy.current = asked ;
        setReading( asked ) ;

        try
        {
            const read = await readFile( source , fileName || title || 'file' ) ;

            setPrepared( { file : read , identity : asked } ) ;
        }
        catch
        {
            onError?.( fileShareErrors.READ ) ;
        }
        finally
        {
            if ( busy.current === asked )
            {
                busy.current = null ;
            }

            setReading( current => ( current === asked ? null : current ) ) ;
        }
    } ;

    const share = async () =>
    {
        if ( !file )
        {
            return ;
        }

        const data = { files : [ file ] , title } ;

        if ( !navigator.canShare( data ) )
        {
            onError?.( fileShareErrors.REFUSED ) ;
            return ;
        }

        try
        {
            await navigator.share( data ) ;
        }
        catch ( error )
        {
            if ( error?.name !== ABORT_ERROR )
            {
                onError?.( fileShareErrors.FAILED ) ;
            }
        }
    } ;

    return { available , preparing , prepare , ready : file !== null , share } ;
} ;

export default useFileShare ;
