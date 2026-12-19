/**
 * A criterion of a list, read on the server as `useFilterParams` writes it :
 * the query parameter when the address carries it, else the cookie that keeps
 * the last choice, else nothing.
 *
 * @module helpers/storage/readParamOrCookie
 *
 * @param {Object<string,string|string[]>} params - The awaited `searchParams` of the page.
 * @param {string} name      - The query parameter.
 * @param {{ get : ( name : string ) => ?{ value : string } }} [store] - The cookies of the request (`await cookies()`).
 * @param {string} [cookieKey] - The cookie that keeps the criterion ; without it, the address alone.
 *
 * @returns {string} `''` when neither carries a value.
 *
 * @example
 * ```js
 * import { cookies } from 'next/headers' ;
 *
 * import readParamOrCookie from 'oihana-next-ui/helpers/storage/readParamOrCookie' ;
 *
 * const store = await cookies() ;
 * const year  = readParamOrCookie( await searchParams , 'year' , store , 'filters__books__year' ) ;
 * ```
 */
const readParamOrCookie = ( params , name , store , cookieKey ) =>
{
    const fromAddress = params?.[ name ] ;

    if ( typeof fromAddress === 'string' && fromAddress !== '' )
    {
        return fromAddress ;
    }

    if ( !cookieKey )
    {
        return '' ;
    }

    const fromCookie = store?.get?.( cookieKey )?.value ;

    return typeof fromCookie === 'string' ? fromCookie : '' ;
} ;

export default readParamOrCookie ;
