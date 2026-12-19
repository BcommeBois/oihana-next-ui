import isTreeId  from './isTreeId' ;
import readField from './readField' ;

/**
 * An item of a tree kept as a flat list and all its descendants — the ids a
 * move must not land in : a folder cannot go into itself or into one of its
 * own folders.
 *
 * @module core/trees/flatTreeBranch
 *
 * @param {Object[]} items
 * @param {string|number} id
 * @param {Object}   [options]
 * @param {string|function} [options.key='id']
 * @param {string|function} [options.parent='parent']
 *
 * @returns {Set<string|number>} `id` and the ids below it ; an empty set without an id.
 *
 * @example
 * ```js
 * import flatTreeBranch from 'oihana-next-ui/core/trees/flatTreeBranch' ;
 *
 * const items = [ { id : 'a' } , { id : 'b' , parent : 'a' } , { id : 'c' , parent : 'b' } , { id : 'd' } ] ;
 *
 * flatTreeBranch( items , 'a' ) ; // Set { 'a' , 'b' , 'c' }
 * ```
 */
const flatTreeBranch = ( items , id , { key = 'id' , parent = 'parent' } = {} ) =>
{
    const branch = new Set() ;

    if ( !isTreeId( id ) )
    {
        return branch ;
    }

    const idOf     = readField( key ) ;
    const parentOf = readField( parent ) ;
    const children = new Map() ;

    for ( const item of Array.isArray( items ) ? items : [] )
    {
        if ( item === null || typeof item !== 'object' || !isTreeId( idOf( item ) ) )
        {
            continue ;
        }

        const above = parentOf( item ) ;

        if ( !children.has( above ) )
        {
            children.set( above , [] ) ;
        }

        children.get( above ).push( idOf( item ) ) ;
    }

    const pending = [ id ] ;

    while ( pending.length > 0 )
    {
        const current = pending.pop() ;

        if ( branch.has( current ) )
        {
            continue ;
        }

        branch.add( current ) ;
        pending.push( ...( children.get( current ) ?? [] ) ) ;
    }

    return branch ;
} ;

export default flatTreeBranch ;
