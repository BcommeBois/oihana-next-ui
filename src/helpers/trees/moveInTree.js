import { getProjection } from '../treeUtils' ;

/**
 * Where a lifted row of a tree goes on an arrow key : one row for Up and Down, one
 * level for Left and Right, on the spot.
 *
 * The level wanted is kept from one row to the next : a row that has to go deeper
 * to pass through a folder comes back to its own level on the way out.
 *
 * @param {Array} flatItems - The rows shown, as `flattenTree` gives them, without the children of the lifted one.
 * @param {string|number} activeId - The id of the lifted row.
 * @param {{ overId: string|number, depth: number }} place - The row whose place is taken, and the level wanted.
 * @param {string} key - `ArrowUp`, `ArrowDown`, `ArrowLeft` or `ArrowRight`.
 * @param {Object} [options] - `canNest` and `maxDepth`, as for `getProjection`.
 *
 * @returns {{ overId: string|number, depth: number }|null} The next place, `null` when there is none that way.
 *
 * @module helpers/trees/moveInTree
 *
 * @example
 * ```js
 * moveInTree( rows , 'b' , { overId : 'b' , depth : 0 } , 'ArrowRight' ) ; // { overId : 'b' , depth : 1 }
 * ```
 */
const moveInTree = ( flatItems , activeId , { overId , depth } , key , options = {} ) =>
{
    const active = flatItems.find( entry => entry.id === activeId ) ;
    const rank   = flatItems.findIndex( entry => entry.id === overId ) ;

    if ( !active || rank === -1 )
    {
        return null ;
    }

    if ( key === 'ArrowUp' || key === 'ArrowDown' )
    {
        const next = flatItems[ rank + ( key === 'ArrowDown' ? 1 : -1 ) ] ;

        return next ? { overId : next.id , depth } : null ;
    }

    const project = wanted => getProjection( flatItems , activeId , overId , wanted - active.depth , 1 , options ) ;
    const current = project( depth ) ;
    const step    = key === 'ArrowRight' ? 1 : -1 ;

    // A level `canNest` refuses is stepped over.
    for ( let wanted = current.depth + step ; wanted >= current.minDepth && wanted <= current.maxDepth ; wanted += step )
    {
        const next = project( wanted ) ;

        if ( next.allowed && ( next.depth - current.depth ) * step > 0 )
        {
            return { overId , depth : next.depth } ;
        }
    }

    return null ;
} ;

export default moveInTree ;
