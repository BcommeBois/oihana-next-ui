import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

import { COLLAPSE } from '../types' ;

/**
 * The groups that sit side by side with a group, itself included, in the order of the menu.
 *
 * @module contexts/navigation/helpers/findLevel
 *
 * @param {Object[]} items - The navigation tree.
 * @param {string}   id    - The id of the group.
 *
 * @returns {Object[]} Empty when no group has this id.
 *
 * @example
 * ```js
 * findLevel( navigation , 'reports' ).map( ( { id } ) => id ) ; // [ 'reports' , 'documents' ]
 * ```
 */
const findLevel = ( items , id ) =>
{
    if ( !Array.isArray( items ) || !notEmpty( id ) )
    {
        return [] ;
    }

    const groups = items.filter( item => item?.type === COLLAPSE ) ;

    if ( groups.some( group => group.id === id ) )
    {
        return groups ;
    }

    for ( const group of groups )
    {
        const level = findLevel( group.items , id ) ;

        if ( level.length > 0 )
        {
            return level ;
        }
    }

    return [] ;
} ;

export default findLevel ;
