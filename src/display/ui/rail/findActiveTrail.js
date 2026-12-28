import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

/**
 * The way to the open page in the menu : its groups from the outermost, then its entry.
 *
 * @module display/ui/rail/findActiveTrail
 *
 * @param {Object[]} items      - The navigation tree.
 * @param {string}   activePath - The path of the entry that is active.
 *
 * @returns {Object[]} The items themselves, or nothing.
 *
 * @example
 * ```js
 * findActiveTrail( navigation , '/reports/day' ).map( ( { label } ) => label ) ; // [ 'Reports' , 'Day' ]
 * ```
 */
const findActiveTrail = ( items , activePath ) =>
{
    if ( !Array.isArray( items ) || !notEmpty( activePath ) )
    {
        return [] ;
    }

    for ( const item of items )
    {
        if ( item?.path === activePath )
        {
            return [ item ] ;
        }

        const inside = findActiveTrail( item?.items , activePath ) ;

        if ( inside.length > 0 )
        {
            return [ item , ...inside ] ;
        }
    }

    return [] ;
} ;

export default findActiveTrail ;
