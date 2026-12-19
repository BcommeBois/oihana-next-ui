/**
 * The number of nodes of a nested tree, at every depth.
 *
 * @module core/trees/countTree
 *
 * @param {Object[]} nodes
 * @param {Object}   [options]
 * @param {string}   [options.children='children'] - The field of a node's children.
 *
 * @returns {number}
 *
 * @example
 * ```js
 * import countTree from 'oihana-next-ui/core/trees/countTree' ;
 *
 * countTree( [ { children : [ {} , { children : [ {} ] } ] } , {} ] ) ; // 5
 * ```
 */
const countTree = ( nodes , { children = 'children' } = {} ) =>
{
    if ( !Array.isArray( nodes ) )
    {
        return 0 ;
    }

    let total = 0 ;

    for ( const node of nodes )
    {
        if ( node !== null && typeof node === 'object' )
        {
            total += 1 + countTree( node[ children ] , { children } ) ;
        }
    }

    return total ;
} ;

export default countTree ;
