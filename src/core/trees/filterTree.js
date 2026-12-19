/**
 * A nested tree narrowed to the nodes that `match`, and the branches that
 * lead to them — what a search box in a tree shows.
 *
 * A node that matches is kept whole, with all its children. A node that does
 * not is kept only when one of its descendants matches, as a copy that holds
 * those branches alone. The tree given is not changed.
 *
 * @module core/trees/filterTree
 *
 * @param {Object[]} nodes
 * @param {function(Object):boolean} match
 * @param {Object}   [options]
 * @param {string}   [options.children='children'] - The field of a node's children.
 *
 * @returns {Object[]}
 *
 * @example
 * ```js
 * import filterTree from 'oihana-next-ui/core/trees/filterTree' ;
 *
 * const tree = [ { name : 'Wood' , children : [ { name : 'Oak' } , { name : 'Pine' } ] } , { name : 'Metal' } ] ;
 *
 * filterTree( tree , node => node.name.includes( 'Oak' ) ) ;
 * // [ { name : 'Wood' , children : [ { name : 'Oak' } ] } ]
 * ```
 */
const filterTree = ( nodes , match , { children = 'children' } = {} ) =>
{
    if ( !Array.isArray( nodes ) || typeof match !== 'function' )
    {
        return [] ;
    }

    const kept = [] ;

    for ( const node of nodes )
    {
        if ( node === null || typeof node !== 'object' )
        {
            continue ;
        }

        if ( match( node ) )
        {
            kept.push( node ) ;
            continue ;
        }

        const below = filterTree( node[ children ] , match , { children } ) ;

        if ( below.length > 0 )
        {
            kept.push( { ...node , [ children ] : below } ) ;
        }
    }

    return kept ;
} ;

export default filterTree ;
