/**
 * What an address holds, as a file : its name is the last part of the address. The
 * server of another site has to allow this page (CORS).
 *
 * @module helpers/files/fetchFile
 *
 * @param {string} address
 * @param {Object} [options]
 * @param {string} [options.name='file'] - For an address that ends with none.
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<File>} Rejects when nothing comes back.
 *
 * @example
 * ```js
 * const file = await fetchFile( '/sounds/harbour.mp3' ) ; // harbour.mp3
 * ```
 */
const fetchFile = async ( address , { name = 'file' , signal } = {} ) =>
{
    const response = await fetch( address , { signal } ) ;

    if ( !response.ok )
    {
        throw new Error( `${ response.status }` ) ;
    }

    const blob = await response.blob() ;

    return new File( [ blob ] , decodeURIComponent( new URL( address , location.href ).pathname.split( '/' ).at( -1 ) ) || name , { type : blob.type } ) ;
} ;

export default fetchFile ;
