import isTreeId  from './isTreeId' ;
import readField from './readField' ;

/**
 * A tree kept as a flat list — each item names its parent — laid out as the
 * rows of an indented list : each item with its depth, every parent before its
 * children, each level sorted by `compare`.
 *
 * - An item whose parent is missing or unknown is a root.
 * - An item without an id is left out.
 * - Items caught in a cycle (A in B, B in A) are not lost : once the roots are
 *   walked, the first of them left over opens a branch at depth 0.
 *
 * @module core/trees/flatTreeRows
 *
 * @param {Object[]} items
 * @param {Object}   [options]
 * @param {string|function} [options.key='id']        - The field (or reader) of an item's id.
 * @param {string|function} [options.parent='parent'] - The field (or reader) of its parent's id.
 * @param {function(Object,Object):number} [options.compare] - The order of the items of one level ; the order of the list when left out.
 *
 * @returns {Array<{ item : Object , depth : number }>}
 *
 * @example
 * ```js
 * import flatTreeRows from 'oihana-next-ui/core/trees/flatTreeRows' ;
 *
 * const folders =
 * [
 *     { _key : 'b' , name : 'Photos' } ,
 *     { _key : 'c' , name : 'Summer' , isPartOf : 'b' } ,
 *     { _key : 'a' , name : 'Logos'  } ,
 * ] ;
 *
 * flatTreeRows( folders , { key : '_key' , parent : 'isPartOf' , compare : ( x , y ) => x.name.localeCompare( y.name ) } )
 *     .map( ( { item , depth } ) => `${ '  '.repeat( depth ) }${ item.name }` ) ;
 * // [ 'Logos' , 'Photos' , '  Summer' ]
 * ```
 */
const flatTreeRows = ( items , { key = 'id' , parent = 'parent' , compare } = {} ) =>
{
    const idOf     = readField( key ) ;
    const parentOf = readField( parent ) ;

    const list = Array.isArray( items ) ? items.filter( item => item !== null && typeof item === 'object' && isTreeId( idOf( item ) ) ) : [] ;
    const ids  = new Set( list.map( idOf ) ) ;

    const children = new Map() ;
    const roots    = [] ;

    for ( const item of list )
    {
        const above = parentOf( item ) ;

        if ( isTreeId( above ) && ids.has( above ) && above !== idOf( item ) )
        {
            if ( !children.has( above ) )
            {
                children.set( above , [] ) ;
            }

            children.get( above ).push( item ) ;
        }
        else
        {
            roots.push( item ) ;
        }
    }

    const sorted = level => ( typeof compare === 'function' ? [ ...level ].sort( compare ) : level ) ;

    const rows = [] ;
    const seen = new Set() ;

    const walk = ( level , depth ) =>
    {
        for ( const item of sorted( level ) )
        {
            const id = idOf( item ) ;

            if ( seen.has( id ) )
            {
                continue ;
            }

            seen.add( id ) ;
            rows.push( { item , depth } ) ;
            walk( children.get( id ) ?? [] , depth + 1 ) ;
        }
    } ;

    walk( roots , 0 ) ;

    for ( const item of sorted( list ) )
    {
        if ( !seen.has( idOf( item ) ) )
        {
            walk( [ item ] , 0 ) ;
        }
    }

    return rows ;
} ;

export default flatTreeRows ;
