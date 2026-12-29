import { persistCollapseState } from './collapseStorage' ;

/**
 * Opens and closes groups, and keeps the result on the device. The same object when nothing changes.
 *
 * @module contexts/navigation/helpers/applyChoices
 *
 * @param {Object<string, boolean>} previous
 * @param {Object<string, boolean>} wanted - The groups to change.
 * @param {string} [storageKey]
 * @returns {Object<string, boolean>}
 */
const applyChoices = ( previous , wanted , storageKey ) =>
{
    if ( Object.entries( wanted ).every( ( [ id , open ] ) => previous[ id ] === open ) )
    {
        return previous ;
    }

    const next = { ...previous , ...wanted } ;

    persistCollapseState( storageKey , next ) ;

    return next ;
} ;

export default applyChoices ;
