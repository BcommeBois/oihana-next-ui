const PROTOCOLS = Object.freeze( [ 'http:' , 'https:' ] ) ;

/**
 * Reads a full address of the web. A relative one, `javascript:`, `data:` or an
 * address with a password in it are not.
 *
 * @module helpers/net/parseWebAddress
 *
 * @param {*} value
 * @returns {?URL}
 *
 * @example
 * ```js
 * parseWebAddress( 'https://example.com/a' )?.hostname ; // 'example.com'
 * parseWebAddress( 'javascript:alert(1)' ) ;             // null
 * ```
 */
const parseWebAddress = value =>
{
    if ( typeof value !== 'string' )
    {
        return null ;
    }

    try
    {
        const url = new URL( value.trim() ) ;

        return PROTOCOLS.includes( url.protocol ) && !url.username && !url.password ? url : null ;
    }
    catch
    {
        return null ;
    }
} ;

export default parseWebAddress ;
