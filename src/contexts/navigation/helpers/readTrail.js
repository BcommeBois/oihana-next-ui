import { COLLAPSE } from '../types' ;

import { loadCollapseState } from './collapseStorage' ;

/**
 * The groups that lead to the level kept on the device, from the first one down.
 *
 * It stops at a group that is no longer in the menu : what was open under it
 * would come back on its own, later, when nobody expects it.
 *
 * @module contexts/navigation/helpers/readTrail
 *
 * @param {Object[]} items - The items of the menu.
 * @param {string} [storageKey]
 * @returns {Object<string, boolean>} The open groups, by `id`.
 */
const readTrail = ( items , storageKey ) =>
{
    const kept  = loadCollapseState( storageKey ) ;
    const trail = {} ;

    let level = items ;

    while ( level )
    {
        const group = level.find( item => item?.type === COLLAPSE && item.id && Object.hasOwn( kept , item.id ) && kept[ item.id ] ) ;

        if ( group )
        {
            trail[ group.id ] = true ;
        }

        level = group?.items ;
    }

    return trail ;
} ;

export default readTrail ;
