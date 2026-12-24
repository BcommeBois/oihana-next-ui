/**
 * Sends one file in a multipart form, and reports the bytes sent as they go.
 *
 * `fetch` cannot say how much of a body has left : the upload is measured by
 * `XMLHttpRequest.upload.onprogress`, and that is why this helper exists.
 *
 * - **An HTTP error is an answer, not an exception.** The promise resolves
 *   with `{ status , ok , data , text }` for every status : a `409` or a `507`
 *   is something the caller reads. `data` is the parsed JSON body, or `null`.
 * - **It rejects** with an `AbortError` (a `DOMException`) when `signal`
 *   aborts, and with a `TypeError` when the network fails or times out.
 * - **The fields go before the file.** A server that reads the form as a
 *   stream sees them first.
 * - **`Content-Type` is never set** : the browser writes the form's boundary.
 *
 * `onProgress( { loaded , total , ratio } )` is called while the body leaves ;
 * `ratio` reaches `1` when the last byte is sent — the server may still be
 * working on it, and the answer comes later.
 *
 * @module helpers/net/uploadFile
 *
 * @param {string} url - The address the form is sent to.
 * @param {Object} options
 * @param {Blob|File} options.file - The file.
 * @param {string} [options.fileField='file'] - The name of the file's field.
 * @param {string} [options.fileName] - The name the file is sent under ; the file's own by default.
 * @param {Object} [options.fields] - The other fields : a string, a number, a `Blob` or a `File`, or a list of them each ; `null` and `undefined` are left out. A `File` keeps its name, a `Blob` is sent under the name `blob`.
 * @param {Object} [options.headers] - Headers of the request.
 * @param {string} [options.method='POST'] - The method.
 * @param {Function} [options.onProgress] - `( { loaded , total , ratio } ) => void`.
 * @param {AbortSignal} [options.signal] - Aborts the upload.
 * @param {number} [options.timeout=0] - Milliseconds before giving up ; `0` waits forever.
 * @param {boolean} [options.withCredentials=false] - Send the cookies to another origin.
 *
 * @returns {Promise<{ status : number , ok : boolean , data : * , text : string }>}
 *
 * @example
 * ```js
 * const controller = new AbortController() ;
 *
 * const { status , data } = await uploadFile( '/api/files' ,
 * {
 *     file       ,
 *     fields     : { folder : '42' } ,
 *     onProgress : ( { ratio } ) => setPercent( Math.round( ratio * 100 ) ) ,
 *     signal     : controller.signal ,
 * }) ;
 *
 * if ( status === 409 )
 * {
 *     // The server already has this file : read data.reason.
 * }
 * ```
 *
 * @example
 * A second file, in the same form
 * ```js
 * await uploadFile( '/api/files' , { file : video , fields : { folder : '42' , thumbnail : image } } ) ;
 * ```
 */
const uploadFile = ( url ,
{
    fields ,
    file ,
    fileField       = 'file' ,
    fileName ,
    headers ,
    method          = 'POST' ,
    onProgress ,
    signal ,
    timeout         = 0 ,
    withCredentials = false ,
} = {} ) => new Promise( ( resolve , reject ) =>
{
    if ( signal?.aborted )
    {
        reject( abortError() ) ;
        return ;
    }

    const form = new FormData() ;

    for ( const [ name , value ] of Object.entries( fields ?? {} ) )
    {
        for ( const one of Array.isArray( value ) ? value : [ value ] )
        {
            if ( one !== null && one !== undefined )
            {
                form.append( name , one instanceof Blob ? one : String( one ) ) ;
            }
        }
    }

    if ( fileName )
    {
        form.append( fileField , file , fileName ) ;
    }
    else
    {
        form.append( fileField , file ) ;
    }

    const xhr = new XMLHttpRequest() ;

    const onAbort = () => xhr.abort() ;

    const done = () => signal?.removeEventListener( 'abort' , onAbort ) ;

    xhr.open( method , url ) ;

    xhr.timeout         = timeout ;
    xhr.withCredentials = withCredentials ;

    for ( const [ name , value ] of Object.entries( headers ?? {} ) )
    {
        xhr.setRequestHeader( name , value ) ;
    }

    if ( onProgress )
    {
        xhr.upload.onprogress = event =>
        {
            const total = event.lengthComputable ? event.total : file.size ;
            onProgress( { loaded : event.loaded , ratio : total > 0 ? Math.min( 1 , event.loaded / total ) : 0 , total } ) ;
        } ;
    }

    xhr.onload = () =>
    {
        done() ;

        const text = typeof xhr.responseText === 'string' ? xhr.responseText : '' ;

        resolve( { data : parseJson( text ) , ok : xhr.status >= 200 && xhr.status < 300 , status : xhr.status , text } ) ;
    } ;

    xhr.onerror = () =>
    {
        done() ;
        reject( new TypeError( 'The upload failed : network error' ) ) ;
    } ;

    xhr.ontimeout = () =>
    {
        done() ;
        reject( new TypeError( 'The upload failed : timeout' ) ) ;
    } ;

    xhr.onabort = () =>
    {
        done() ;
        reject( abortError() ) ;
    } ;

    signal?.addEventListener( 'abort' , onAbort , { once : true } ) ;

    xhr.send( form ) ;
} ) ;

/**
 * The error of an aborted upload, named like the one `fetch` throws.
 * @returns {Error}
 */
const abortError = () =>
    typeof DOMException === 'function'
        ? new DOMException( 'The upload was aborted' , 'AbortError' )
        : Object.assign( new Error( 'The upload was aborted' ) , { name : 'AbortError' } ) ;

/**
 * The JSON of a body, or `null` when it is empty or not JSON.
 * @param {string} text
 * @returns {*}
 */
const parseJson = text =>
{
    if ( text.length === 0 )
    {
        return null ;
    }

    try
    {
        return JSON.parse( text ) ;
    }
    catch
    {
        return null ;
    }
} ;

export default uploadFile ;
