import isRecentEntry from './isRecentEntry' ;
import recentOf      from './recentOf' ;

import { RECENT_MAX , RECENT_MAX_SCOPES , RECENT_SCOPE } from './recentDefaults' ;

/**
 * A « recently viewed » store with `entry` put first in its scope.
 *
 * The entry already in the list under the same `key` is removed — it moves to
 * the top rather than appearing twice —, the list is cut to `max`, and when
 * there are more than `maxScopes` scopes the ones written longest ago are
 * dropped. The store given is left untouched.
 *
 * @module core/recent/pushRecent
 *
 * @param {Object} store - A store, as {@link module:core/recent/readRecentStore} gives it.
 * @param {Object} entry
 * @param {string} entry.key  - Its identity in the list.
 * @param {string} entry.name - What is shown.
 * @param {string|number} [entry.id] - A number to show beside the name, kept as a string.
 * @param {Object} [options]
 * @param {string} [options.scope='default'] - The list to write.
 * @param {number} [options.max=4]           - How many entries a list keeps.
 * @param {number} [options.maxScopes=1]     - How many scopes the store keeps.
 * @param {number} [options.now=Date.now()]  - The time stamped on the scope.
 *
 * @returns {Object} The new store ; `store` itself when the entry or the scope is not usable.
 *
 * @example
 * ```js
 * const next = pushRecent( store , { key : 'lyon' , name : 'Lyon' , id : 69 } , { scope : 'cities' } ) ;
 * ```
 */
const pushRecent = ( store , entry , { scope = RECENT_SCOPE , max = RECENT_MAX , maxScopes = RECENT_MAX_SCOPES , now = Date.now() } = {} ) =>
{
    const item = { key : entry?.key , name : entry?.name } ;

    if ( entry?.id !== null && entry?.id !== undefined )
    {
        item.id = String( entry.id ) ;
    }

    if ( !isRecentEntry( item ) || typeof scope !== 'string' || scope.length === 0 )
    {
        return store ;
    }

    const items = [ item , ...recentOf( store , { scope , max } ).filter( other => other.key !== item.key ) ].slice( 0 , max ) ;

    const scopes = Object.fromEntries(
        Object.entries( { ...store?.scopes , [ scope ] : { at : now , items } } )
            .sort( ( [ , a ] , [ , b ] ) => ( b?.at ?? 0 ) - ( a?.at ?? 0 ) )
            .slice( 0 , maxScopes ) ,
    ) ;

    return { ...store , scopes } ;
} ;

export default pushRecent ;
