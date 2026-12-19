/**
 * The rows of a list read from a server, with the edits made since on the
 * page : the rows corrected in place, the rows gone.
 *
 * - `patches` : `{ key : row }`, the row shown instead of the one read ;
 * - `removed` : the keys of the rows gone, left out ;
 * - `total`   : the count of the server, less the rows gone **that were read**
 *   — a key removed but never read takes nothing off.
 *
 * The rows given are not changed ; without an edit, they are returned as they
 * are.
 *
 * @module helpers/lists/applyRowEdits
 *
 * @param {Array<Object>} rows    - The rows read.
 * @param {Object}        [edits]
 * @param {Object<string,Object>} [edits.patches] - The corrected rows, by key.
 * @param {Array<*>}      [edits.removed] - The keys of the rows gone.
 * @param {number}        [edits.total=0] - The count of the server.
 * @param {Function}      [getKey] - `( row ) => key` ; `row._key ?? row.id` by default.
 *
 * @returns {{ items : Array<Object> , total : number }}
 *
 * @example
 * ```js
 * applyRowEdits( [ { id : 'a' } , { id : 'b' } ] , { patches : { a : { id : 'a' , name : 'Ada' } } , removed : [ 'b' ] , total : 40 } ) ;
 * // { items : [ { id : 'a' , name : 'Ada' } ] , total : 39 }
 * ```
 */
const applyRowEdits = ( rows , { patches = null , removed = null , total = 0 } = {} , getKey = row => row?._key ?? row?.id ) =>
{
    const list  = Array.isArray( rows ) ? rows : [] ;
    const count = typeof total === 'number' && Number.isFinite( total ) ? total : 0 ;

    const gone    = removed instanceof Set ? removed : new Set( Array.isArray( removed ) ? removed : [] ) ;
    const changed = patches && typeof patches === 'object' ? patches : null ;

    if ( gone.size === 0 && ( !changed || Object.keys( changed ).length === 0 ) )
    {
        return { items : list , total : count } ;
    }

    const items = [] ;

    for ( const row of list )
    {
        const key = getKey( row ) ;

        if ( key !== undefined && key !== null && gone.has( key ) )
        {
            continue ;
        }

        items.push( key !== undefined && key !== null && changed && Object.hasOwn( changed , key ) ? changed[ key ] : row ) ;
    }

    return { items , total : Math.max( 0 , count - ( list.length - items.length ) ) } ;
} ;

export default applyRowEdits ;
