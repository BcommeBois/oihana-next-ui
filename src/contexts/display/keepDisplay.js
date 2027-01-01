import { KEEP_LOCAL } from '../../hooks/useVersionCheck' ;

import { STORAGE_KEY } from './textLevels' ;

/**
 * The options of the version check, with the display settings among what it keeps : they are
 * the choice of the reader, and an application should not have to know their key.
 *
 * @module contexts/display/keepDisplay
 *
 * @param {Object} [versionCheck] - The options of `useVersionCheck`.
 * @param {boolean|import('./textLevels').DisplayOptions} [display] - Falsy, the options are given back as they are.
 * @returns {Object|undefined}
 */
const keepDisplay = ( versionCheck , display ) =>
{
    if ( !display )
    {
        return versionCheck ;
    }

    const keepLocal = versionCheck?.keepLocal ?? KEEP_LOCAL ;

    return { ...versionCheck , keepLocal : [ ...keepLocal , display.storageKey ?? STORAGE_KEY ] } ;
} ;

export default keepDisplay ;
