/**
 * Tells whether a link leads to the very address on screen : the same path
 * AND the same query.
 *
 * {@link module:helpers/routes/isPathActive} judges a path alone, which is right
 * to light a link but wrong to swallow its click : on `/library?folder=12`, a
 * link to `/library` leads somewhere else — the root of the list — though its
 * path is the page's. {@link module:hooks/useActiveLink} asks this one, at the
 * moment of the click, before it blocks anything.
 *
 * - The order of the query's parameters does not count : `?a=1&b=2` is `?b=2&a=1`.
 * - A final slash does not count either : `/library/` is `/library` with the `trailingSlash` of Next.
 * - A link that carries a hash is never the same address : it leads to a place
 *   inside the page, and the browser has to go there.
 * - A route object is read as Next reads it : `pathname`, then `query` (an
 *   object, a value being a string or a list) or `search`.
 *
 * @module helpers/routes/isSameAddress
 *
 * @param {string|{pathname?: string, query?: Object, search?: string, hash?: string}} href - The link's destination.
 * @param {?{pathname: string, search?: string}} location - The address on screen, its path as a link writes it.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isSameAddress( '/library'          , { pathname : '/library' , search : '?folder=12' } ) ; // false
 * isSameAddress( '/library?folder=12' , { pathname : '/library' , search : '?folder=12' } ) ; // true
 * isSameAddress( '/library'          , { pathname : '/library' , search : '' } ) ;           // true
 * isSameAddress( '/library#top'      , { pathname : '/library' , search : '' } ) ;           // false
 * ```
 */
import isPathActive from './isPathActive' ;

const isSameAddress = ( href , location ) =>
{
    if ( !location?.pathname || href === null || href === undefined )
    {
        return false ;
    }

    let pathname ;
    let params ;

    if ( typeof href === 'object' )
    {
        if ( href.hash )
        {
            return false ;
        }

        pathname = href.pathname ?? location.pathname ;
        params   = queryOf( href.query , href.search ) ;
    }
    else
    {
        const text = String( href ) ;

        if ( text.includes( '#' ) )
        {
            return false ;
        }

        const mark = text.indexOf( '?' ) ;

        pathname = mark === -1 ? text : text.slice( 0 , mark ) ;
        params   = new URLSearchParams( mark === -1 ? '' : text.slice( mark + 1 ) ) ;
    }

    if ( !isPathActive( location.pathname , pathname ) )
    {
        return false ;
    }

    return sorted( params ) === sorted( new URLSearchParams( location.search ?? '' ) ) ;
} ;

/**
 * The parameters of a route object : its `query` object, else its `search` string.
 * @param {?Object} query
 * @param {?string} search
 * @returns {URLSearchParams}
 */
const queryOf = ( query , search ) =>
{
    if ( query && typeof query === 'object' )
    {
        const params = new URLSearchParams() ;

        for ( const [ key , value ] of Object.entries( query ) )
        {
            const values = Array.isArray( value ) ? value : [ value ] ;

            for ( const item of values )
            {
                if ( item !== undefined && item !== null )
                {
                    params.append( key , String( item ) ) ;
                }
            }
        }

        return params ;
    }

    return new URLSearchParams( search ?? '' ) ;
} ;

/**
 * The parameters as a string, in the order of their names.
 * @param {URLSearchParams} params
 * @returns {string}
 */
const sorted = params =>
{
    params.sort() ;
    return params.toString() ;
} ;

export default isSameAddress ;
