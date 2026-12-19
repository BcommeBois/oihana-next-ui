/**
 * The value of a cookie, read in the browser and decoded — the pendant of
 * `setCookie`, which encodes it.
 *
 * @module helpers/storage/readCookie
 *
 * @param {string} name - The cookie's name.
 * @returns {?string} `null` without the cookie, on the server, or for a value that does not decode.
 *
 * @example
 * ```js
 * import readCookie from 'oihana-next-ui/helpers/storage/readCookie' ;
 *
 * setCookie( 'theme' , 'dark & calm' ) ;
 * readCookie( 'theme' ) ; // 'dark & calm'
 * ```
 */
const readCookie = name =>
{
    if ( typeof document === 'undefined' || !name )
    {
        return null ;
    }

    const prefix = `${ name }=` ;

    const entry = String( document.cookie ?? '' ).split( /;\s*/ ).find( part => part.startsWith( prefix ) ) ;

    if ( entry === undefined )
    {
        return null ;
    }

    try
    {
        return decodeURIComponent( entry.slice( prefix.length ) ) ;
    }
    catch
    {
        return null ;
    }
} ;

export default readCookie ;
