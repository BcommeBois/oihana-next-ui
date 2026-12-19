/**
 * A cookie's text brought back to the value `writeStorage` wrote : an object
 * or an array was written as JSON, a boolean or a number as its text, a string
 * as itself.
 *
 * @param {string} raw
 * @returns {*}
 */
export const decodeStoredValue = raw =>
{
    try
    {
        const value = JSON.parse( raw ) ;

        return typeof value === 'string' ? raw : value ;
    }
    catch
    {
        return raw ;
    }
} ;

/**
 * A value kept by `writeStorage` or `useStoredValue`, read back on the server
 * from its cookie — so that the first render shows what the reader chose (a
 * folded section, a display, a tab) instead of the default, then a jump.
 *
 * - **The store is the caller's** : `await cookies()` in a Next.js server
 *   component, or anything with `get( name ) → { value }`. oihana does not
 *   import `next/headers` here.
 * - The text is decoded as it was encoded (`decodeStoredValue`) : JSON for an
 *   object, `true` / `false`, numbers, a string as itself. A string of digits
 *   reads as a number : `accept` says what is valid.
 * - `accept( value )` refuses a value that is no longer valid (an old choice) :
 *   the default comes back.
 *
 * @module helpers/storage/readStoredCookie
 *
 * @param {{ get : ( name : string ) => ?{ value : string } }} store - The cookies of the request.
 * @param {string}   key                  - The storage key, which is the cookie's name.
 * @param {Object}   [options]
 * @param {*}        [options.defaultValue=null] - Without a cookie, or for a value refused.
 * @param {Function} [options.accept]       - `( value ) => boolean`.
 *
 * @returns {*}
 *
 * @example
 * ```js
 * import { cookies } from 'next/headers' ;
 *
 * import readStoredCookie from 'oihana-next-ui/helpers/storage/readStoredCookie' ;
 *
 * const store = await cookies() ;
 *
 * const open    = readStoredCookie( store , 'collapse__details' , { defaultValue : true , accept : value => typeof value === 'boolean' } ) ;
 * const display = readStoredCookie( store , getDisplayStorageKey( 'books' ) , { defaultValue : 'grid' , accept : value => [ 'grid' , 'list' ].includes( value ) } ) ;
 * ```
 */
const readStoredCookie = ( store , key , { defaultValue = null , accept } = {} ) =>
{
    const raw = key ? store?.get?.( key )?.value : undefined ;

    if ( raw === undefined || raw === null || raw === '' )
    {
        return defaultValue ;
    }

    const value = decodeStoredValue( raw ) ;

    if ( typeof accept === 'function' && !accept( value ) )
    {
        return defaultValue ;
    }

    return value ;
} ;

export default readStoredCookie ;
