import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

import findLevel from './findLevel' ;

/**
 * The groups to close so that those given are alone open on their level.
 *
 * @module contexts/navigation/helpers/closeSiblings
 *
 * @param {Object[]} items - The navigation tree.
 * @param {string[]} ids   - The groups that open.
 *
 * @returns {Object<string, boolean>} `false` under the id of each group to close.
 *
 * @example
 * ```js
 * closeSiblings( navigation , [ 'reports' ] ) ; // { documents : false , team : false }
 * ```
 */
const closeSiblings = ( items , ids ) =>
{
    const closed = {} ;

    for ( const id of ids )
    {
        for ( const group of findLevel( items , id ) )
        {
            if ( notEmpty( group.id ) && !ids.includes( group.id ) )
            {
                closed[ group.id ] = false ;
            }
        }
    }

    return closed ;
} ;

export default closeSiblings ;
