import { arrayMove } from '../../hooks/useSortableList' ;

/**
 * The place a row of a tree takes, in the terms a person would use : the folder it
 * is in, the row it follows there, its level.
 *
 * @param {Array} flatItems - The rows shown, as `flattenTree` gives them.
 * @param {string|number} activeId - The id of the row moved.
 * @param {string|number} overId - The id of the row whose place is taken : its own when it has not moved.
 * @param {{ depth: number, parentId: string|number|null }} target - Where it goes, as `getProjection` gives it.
 *
 * @returns {{ level: number, parent: *, previous: * }|null} `level` starts at 1 ; `parent` and `previous` are items, `null` when there is none.
 *
 * @module helpers/trees/treePlace
 *
 * @example
 * ```js
 * treePlace( rows , 'c' , 'c' , { depth : 1 , parentId : 'a' } ) ; // { level : 2 , parent : { id : 'a' } , previous : { id : 'b' } }
 * ```
 */
const treePlace = ( flatItems , activeId , overId , { depth , parentId } ) =>
{
    const from = flatItems.findIndex( entry => entry.id === activeId ) ;
    const to   = flatItems.findIndex( entry => entry.id === overId ) ;

    if ( from === -1 || to === -1 )
    {
        return null ;
    }

    const before = arrayMove( flatItems , from , to ).slice( 0 , to ) ;

    return {
        level    : depth + 1 ,
        parent   : before.find( entry => entry.id === parentId )?.item ?? null ,
        previous : before.findLast( entry => entry.parentId === parentId )?.item ?? null ,
    } ;
} ;

export default treePlace ;
