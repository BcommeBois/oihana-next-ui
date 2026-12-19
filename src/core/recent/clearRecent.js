import { RECENT_SCOPE } from './recentDefaults' ;

/**
 * A « recently viewed » store without one of its scopes.
 *
 * @module core/recent/clearRecent
 *
 * @param {Object} store - A store, as {@link module:core/recent/readRecentStore} gives it.
 * @param {Object} [options]
 * @param {string} [options.scope='default'] - The list to forget.
 *
 * @returns {Object} The new store ; the store given is left untouched.
 *
 * @example
 * ```js
 * const next = clearRecent( store , { scope : 'cities' } ) ;
 * ```
 */
const clearRecent = ( store , { scope = RECENT_SCOPE } = {} ) =>
{
    const { [ scope ] : _dropped , ...scopes } = store?.scopes ?? {} ;

    return { ...store , scopes } ;
} ;

export default clearRecent ;
