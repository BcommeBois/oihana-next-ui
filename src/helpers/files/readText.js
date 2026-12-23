import decodeText from './decodeText' ;

/**
 * How much of a text is read : 1 MB.
 * @type {number}
 */
export const TEXT_MAX_BYTES = 1024 * 1024 ;

/**
 * The bytes of a stream, no more than asked : the rest is not downloaded.
 *
 * @param {ReadableStream} stream
 * @param {number} maxBytes
 * @returns {Promise<{ bytes : Uint8Array , truncated : boolean }>}
 */
const readStream = async ( stream , maxBytes ) =>
{
    const reader = stream.getReader() ;
    const chunks = [] ;

    let length = 0 ;

    while ( length <= maxBytes )
    {
        const { done , value } = await reader.read() ;

        if ( done )
        {
            break ;
        }

        chunks.push( value ) ;
        length += value.length ;
    }

    const truncated = length > maxBytes ;

    if ( truncated )
    {
        // What the server thinks of being left is not the reader's concern.
        reader.cancel().catch( () => {} ) ;
    }

    const bytes = new Uint8Array( length ) ;

    let offset = 0 ;

    for ( const chunk of chunks )
    {
        bytes.set( chunk , offset ) ;
        offset += chunk.length ;
    }

    return { bytes : truncated ? bytes.subarray( 0 , maxBytes ) : bytes , truncated } ;
} ;

/**
 * Reads the text of a file, wherever it is, up to a limit : past it, the rest is
 * not downloaded.
 *
 * @module helpers/files/readText
 *
 * @param {string|URL|Blob|{ url : string , credentials ?: string , headers ?: Object }} source - An address, an address and the headers it wants, a `File`.
 * @param {Object} [options]
 * @param {number} [options.maxBytes=1048576]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<{ text : string , truncated : boolean }>}
 * @throws {Error} When the file cannot be read ; `status` is the one of the server.
 *
 * @example
 * ```js
 * const { text , truncated } = await readText( '/notes.md' ) ;
 * ```
 */
const readText = async ( source , { maxBytes = TEXT_MAX_BYTES , signal } = {} ) =>
{
    let content ;

    if ( source instanceof Blob )
    {
        content = { bytes : new Uint8Array( await source.slice( 0 , maxBytes ).arrayBuffer() ) , truncated : source.size > maxBytes } ;
    }
    else
    {
        const { credentials , headers , url } = typeof source === 'string' || source instanceof URL ? { url : source } : source ;

        const response = await fetch( url , { credentials , headers , signal } ) ;

        if ( !response.ok )
        {
            throw Object.assign( new Error( `${ response.status } ${ response.statusText }`.trim() ) , { status : response.status } ) ;
        }

        content = response.body ? await readStream( response.body , maxBytes ) : { bytes : new Uint8Array() , truncated : false } ;
    }

    const { bytes , truncated } = content ;

    return { text : decodeText( bytes , { truncated } ) , truncated } ;
} ;

export default readText ;
