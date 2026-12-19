import isTreeId  from './isTreeId' ;
import readField from './readField' ;

/**
 * The ids of the nodes of a nested tree that have children, at every depth —
 * what « expand all » opens.
 *
 * @module core/trees/branchKeys
 *
 * @param {Object[]} nodes
 * @param {Object}   [options]
 * @param {string|function} [options.key='id']             - The field (or reader) of a node's id.
 * @param {string}          [options.children='children'] - The field of a node's children.
 *
 * @returns {Set<string|number>}
 *
 * @example
 * ```js
 * import branchKeys from 'oihana-next-ui/core/trees/branchKeys' ;
 *
 * branchKeys( [ { id : 'a' , children : [ { id : 'b' , children : [ { id : 'c' } ] } ] } , { id : 'd' } ] ) ;
 * // Set { 'a' , 'b' }
 * ```
 */
const branchKeys = ( nodes , { key = 'id' , children = 'children' } = {} ) =>
{
    const idOf = readField( key ) ;
    const keys = new Set() ;

    const walk = level =>
    {
        for ( const node of Array.isArray( level ) ? level : [] )
        {
            const below = node?.[ children ] ;

            if ( Array.isArray( below ) && below.length > 0 )
            {
                if ( isTreeId( idOf( node ) ) )
                {
                    keys.add( idOf( node ) ) ;
                }

                walk( below ) ;
            }
        }
    } ;

    walk( nodes ) ;

    return keys ;
} ;

export default branchKeys ;
