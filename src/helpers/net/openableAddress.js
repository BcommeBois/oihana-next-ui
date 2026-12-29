/**
 * The web address a typed text leads to, or `null` : `https://` is put before a
 * text that names no protocol, and only `http` and `https` are kept.
 *
 * @module helpers/net/openableAddress
 *
 * @param {*} value - What was typed.
 * @param {'both'|'https'|'http'} [protocols='both'] - `http` puts `http://` before the text.
 * @returns {?string}
 *
 * @example
 * ```js
 * openableAddress( 'example.com' ) ;             // https://example.com/
 * openableAddress( 'javascript://%0aalert(1)' ) ; // null
 * ```
 */

import parseWebAddress from './parseWebAddress' ;

const openableAddress = ( value , protocols = 'both' ) =>
{
    const text = String( value ?? '' ).trim() ;

    if ( text === '' )
    {
        return null ;
    }

    const named = /^[a-z][a-z\d+.-]*:\/\//i.test( text ) ;

    return parseWebAddress( named ? text : `${ protocols === 'http' ? 'http' : 'https' }://${ text }` )?.href ?? null ;
} ;

export default openableAddress ;
