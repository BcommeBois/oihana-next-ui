import { COLLAPSE , DIVIDER } from '../types' ;

/**
 * Takes off the dividers at both ends of a level, and keeps one of several in
 * a row.
 *
 * @param {Array<Object>} items
 * @returns {Array<Object>}
 */
const tidyDividers = items =>
{
    const tidy = [] ;

    for ( const item of items )
    {
        const divider = item?.type === DIVIDER ;

        if ( divider && ( tidy.length === 0 || tidy[ tidy.length - 1 ]?.type === DIVIDER ) )
        {
            continue ;
        }

        tidy.push( item ) ;
    }

    while ( tidy.length > 0 && tidy[ tidy.length - 1 ]?.type === DIVIDER )
    {
        tidy.pop() ;
    }

    return tidy ;
} ;

/**
 * The items of a navigation a reader may see : each item kept when `allow`
 * says so, then each level tidied.
 *
 * - An item refused is left out ; a collapse refused, with all it holds.
 * - A collapse left empty is left out ; a collapse left with one item becomes
 *   that item, at the level above.
 * - Dividers are never asked about : the ones left at the ends of a level, or
 *   in a row, go.
 *
 * The items given are not changed.
 *
 * @module contexts/navigation/helpers/pruneNavigation
 *
 * @param {Array<Object>} items   - Navigation items : `{ type , items? , … }` with the types of `contexts/navigation/types`.
 * @param {Function}      [allow] - `( item ) => boolean` ; every item is kept when left out.
 *
 * @returns {Array<Object>}
 *
 * @example
 * ```js
 * import pruneNavigation from 'oihana-next-ui/contexts/navigation/helpers/pruneNavigation' ;
 *
 * const navigation = pruneNavigation( NAVIGATION , item => !item.right || rights.has( item.right ) ) ;
 * ```
 */
const pruneNavigation = ( items , allow ) =>
{
    if ( !Array.isArray( items ) )
    {
        return [] ;
    }

    const kept = [] ;

    for ( const item of items )
    {
        if ( !item )
        {
            continue ;
        }

        if ( item.type === DIVIDER )
        {
            kept.push( item ) ;
            continue ;
        }

        if ( typeof allow === 'function' && !allow( item ) )
        {
            continue ;
        }

        if ( item.type !== COLLAPSE )
        {
            kept.push( item ) ;
            continue ;
        }

        const children = pruneNavigation( item.items , allow ) ;

        if ( children.length === 0 )
        {
            continue ;
        }

        kept.push( children.length === 1 ? children[ 0 ] : { ...item , items : children } ) ;
    }

    return tidyDividers( kept ) ;
} ;

export default pruneNavigation ;
