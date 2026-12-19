/**
 * Whether a value leaves a parameter out of the address : nothing, or an empty
 * string.
 *
 * @param {*} value
 * @returns {boolean}
 */
const isBlank = value => value === null || value === undefined || value === '' || value === false ;

/**
 * An address with some query parameters changed — for a `<Link href>` as for a
 * navigation.
 *
 * - Each parameter of `set` is written, or **removed** when its value is
 *   empty (`null`, `undefined`, `''`, `false`) or equal to its default in
 *   `defaults` : the default is what the page shows with no parameter, the
 *   address stays short and one page has one address.
 * - The parameters of `reset` are removed — the pagination (`offset`) when a
 *   criterion changes.
 * - The others are kept as they are, in their order.
 *
 * @module core/url/hrefWithParams
 *
 * @param {Object}  options
 * @param {string}  [options.pathname='']  - The path ; the address is `?…` alone without it.
 * @param {string|URLSearchParams} [options.search=''] - The current query, with or without its `?`.
 * @param {Object<string,*>} [options.set]      - The parameters to write ; a value is written as a string.
 * @param {Object<string,*>} [options.defaults] - The default value of a parameter, removed from the address.
 * @param {string[]}         [options.reset]    - The parameters to remove.
 *
 * @returns {string} The path, followed by `?query` when one is left ; `''` when neither is.
 *
 * @example
 * ```js
 * import hrefWithParams from 'oihana-next-ui/core/url/hrefWithParams' ;
 *
 * hrefWithParams( { pathname : '/books' , search : '?year=2025&offset=40' , set : { year : 2024 } , reset : [ 'offset' ] } ) ;
 * // '/books?year=2024'
 *
 * hrefWithParams( { pathname : '/books' , search : 'year=2025' , set : { year : 2026 } , defaults : { year : 2026 } } ) ;
 * // '/books'
 * ```
 */
const hrefWithParams = ( { pathname = '' , search = '' , set = {} , defaults = {} , reset = [] } = {} ) =>
{
    const params = new URLSearchParams( typeof search === 'string' ? search.replace( /^\?/ , '' ) : search ) ;

    for ( const [ name , value ] of Object.entries( set ?? {} ) )
    {
        const fallback = defaults?.[ name ] ;

        if ( isBlank( value ) || ( !isBlank( fallback ) && String( value ) === String( fallback ) ) )
        {
            params.delete( name ) ;
        }
        else
        {
            params.set( name , String( value ) ) ;
        }
    }

    for ( const name of Array.isArray( reset ) ? reset : [] )
    {
        params.delete( name ) ;
    }

    const query = params.toString() ;

    return query === '' ? pathname : `${ pathname }?${ query }` ;
} ;

export default hrefWithParams ;
