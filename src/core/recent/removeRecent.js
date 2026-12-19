import clearRecent from './clearRecent' ;
import recentOf    from './recentOf' ;

import { RECENT_MAX , RECENT_SCOPE } from './recentDefaults' ;

/**
 * A « recently viewed » store without the entry `key` in one scope — when what
 * it named no longer exists, or the reader removed it. A scope left empty is
 * dropped.
 *
 * @module core/recent/removeRecent
 *
 * @param {Object} store - A store, as {@link module:core/recent/readRecentStore} gives it.
 * @param {string} key   - The entry to remove.
 * @param {Object} [options]
 * @param {string} [options.scope='default'] - The list to change.
 * @param {number} [options.max=4]           - How many entries a list keeps.
 *
 * @returns {Object} The new store ; `store` itself when the scope does not exist.
 *
 * @example
 * ```js
 * const next = removeRecent( store , 'lyon' , { scope : 'cities' } ) ;
 * ```
 */
const removeRecent = ( store , key , { scope = RECENT_SCOPE , max = RECENT_MAX } = {} ) =>
{
    const current = store?.scopes?.[ scope ] ;

    if ( !current )
    {
        return store ;
    }

    const items = recentOf( store , { scope , max } ).filter( item => item.key !== key ) ;

    if ( items.length === 0 )
    {
        return clearRecent( store , { scope } ) ;
    }

    return { ...store , scopes : { ...store.scopes , [ scope ] : { ...current , items } } } ;
} ;

export default removeRecent ;
