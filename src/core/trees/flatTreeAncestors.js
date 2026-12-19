import isTreeId  from './isTreeId' ;
import readField from './readField' ;

/**
 * The ancestors of an item of a tree kept as a flat list : the ids of its
 * parent, its parent's parent… up to the root — for a breadcrumb, or to open
 * the branches down to it.
 *
 * The walk stops at an unknown parent and never loops on a cycle.
 *
 * @module core/trees/flatTreeAncestors
 *
 * @param {Object[]} items
 * @param {string|number} id
 * @param {Object}   [options]
 * @param {string|function} [options.key='id']
 * @param {string|function} [options.parent='parent']
 *
 * @returns {Array<string|number>} From the parent to the root ; `[]` for a root or an unknown id.
 *
 * @example
 * ```js
 * import flatTreeAncestors from 'oihana-next-ui/core/trees/flatTreeAncestors' ;
 *
 * const items = [ { id : 'a' } , { id : 'b' , parent : 'a' } , { id : 'c' , parent : 'b' } ] ;
 *
 * flatTreeAncestors( items , 'c' ) ; // [ 'b' , 'a' ]
 * ```
 */
const flatTreeAncestors = ( items , id , { key = 'id' , parent = 'parent' } = {} ) =>
{
    if ( !isTreeId( id ) || !Array.isArray( items ) )
    {
        return [] ;
    }

    const idOf       = readField( key ) ;
    const parentOf   = readField( parent ) ;
    const parentById = new Map() ;

    for ( const item of items )
    {
        if ( item !== null && typeof item === 'object' && isTreeId( idOf( item ) ) )
        {
            parentById.set( idOf( item ) , parentOf( item ) ) ;
        }
    }

    const ancestors = [] ;
    const seen      = new Set( [ id ] ) ;

    let above = parentById.get( id ) ;

    while ( isTreeId( above ) && parentById.has( above ) && !seen.has( above ) )
    {
        ancestors.push( above ) ;
        seen.add( above ) ;
        above = parentById.get( above ) ;
    }

    return ancestors ;
} ;

export default flatTreeAncestors ;
