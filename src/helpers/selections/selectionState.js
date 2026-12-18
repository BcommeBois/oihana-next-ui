/**
 * The selection constants : how much of a set of keys is selected — the
 * state of a « select all » box.
 *
 * @module helpers/selections/selectionState
 */

/**
 * Every key of the set is selected : the box is ticked.
 * @type {string}
 */
export const SELECTION_ALL = 'all' ;

/**
 * Some keys of the set are selected, not all : the box is half ticked.
 * @type {string}
 */
export const SELECTION_SOME = 'some' ;

/**
 * No key of the set is selected — or the set is empty : the box is clear.
 * @type {string}
 */
export const SELECTION_NONE = 'none' ;

/**
 * How much of `keys` the selection holds.
 *
 * @param {Set<string|number>}   selected - The keys selected.
 * @param {Array<string|number>} keys     - The set judged : the rows on screen, for instance.
 * @returns {string} `SELECTION_ALL`, `SELECTION_SOME` or `SELECTION_NONE`.
 *
 * @example
 * ```js
 * selectionState( new Set( [ 'a' ] ) , [ 'a' , 'b' ] ) ;       // 'some'
 * selectionState( new Set( [ 'a' , 'b' ] ) , [ 'a' , 'b' ] ) ; // 'all'
 * selectionState( new Set( [ 'a' ] ) , [] ) ;                  // 'none'
 * ```
 */
const selectionState = ( selected , keys ) =>
{
    const list = Array.isArray( keys ) ? keys : [] ;

    if ( !selected || selected.size === 0 || list.length === 0 )
    {
        return SELECTION_NONE ;
    }

    let held = 0 ;

    for ( const key of list )
    {
        if ( selected.has( key ) )
        {
            held += 1 ;
        }
    }

    if ( held === 0 )
    {
        return SELECTION_NONE ;
    }

    return held === list.length ? SELECTION_ALL : SELECTION_SOME ;
} ;

export default selectionState ;
