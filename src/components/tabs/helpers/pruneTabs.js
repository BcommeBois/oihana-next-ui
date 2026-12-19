/**
 * The tabs a reader may see : each tab kept when `allow` says so, then the
 * groups tidied.
 *
 * - A tab refused is left out, with all it holds.
 * - A group left empty is left out.
 * - A group left with one tab that is a page becomes that page : a menu of
 *   one entry is a detour.
 * - A group left with one group keeps its own name and takes the inner group's
 *   children : promoted with its own name, the inner group would put a section
 *   heading where a tab belongs.
 *
 * The tabs given are not changed.
 *
 * @module components/tabs/helpers/pruneTabs
 *
 * @param {Array<Object>} tabs - The tabs of a {@link module:components/tabs/LinkTabs}, a group holding `children`.
 * @param {Function}      [allow] - `( tab ) => boolean` ; every tab is kept when left out.
 *
 * @returns {Array<Object>}
 *
 * @example
 * ```js
 * import pruneTabs from 'oihana-next-ui/components/tabs/helpers/pruneTabs' ;
 *
 * const tabs =
 * [
 *     { id : 'info'    , href : '/books/42' } ,
 *     { id : 'reports' , children : [ { id : 'sales' , href : '/books/42/sales' , right : 'sales' } , { id : 'stock' , href : '/books/42/stock' , right : 'stock' } ] } ,
 * ] ;
 *
 * pruneTabs( tabs , tab => !tab.right || rights.has( tab.right ) ) ;
 * // with the right 'sales' alone : [ { id : 'info' , … } , { id : 'sales' , … } ]
 * ```
 */
const pruneTabs = ( tabs , allow ) =>
{
    if ( !Array.isArray( tabs ) )
    {
        return [] ;
    }

    const kept = [] ;

    for ( const tab of tabs )
    {
        if ( !tab || ( typeof allow === 'function' && !allow( tab ) ) )
        {
            continue ;
        }

        if ( !Array.isArray( tab.children ) )
        {
            kept.push( tab ) ;
            continue ;
        }

        const children = pruneTabs( tab.children , allow ) ;

        if ( children.length === 0 )
        {
            continue ;
        }

        if ( children.length === 1 )
        {
            const [ only ] = children ;

            kept.push( Array.isArray( only.children ) ? { ...tab , children : only.children } : only ) ;
            continue ;
        }

        kept.push( { ...tab , children } ) ;
    }

    return kept ;
} ;

export default pruneTabs ;
