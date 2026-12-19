import isRecentEntry from './isRecentEntry' ;

import { RECENT_MAX , RECENT_SCOPE } from './recentDefaults' ;

/**
 * The entries of one scope of a « recently viewed » store, most recent first.
 *
 * Whatever is not a usable entry is skipped, and no more than `max` come back :
 * a store edited by hand or written by an older version reads cleanly.
 *
 * @module core/recent/recentOf
 *
 * @param {Object} store - A store, as {@link module:core/recent/readRecentStore} gives it.
 * @param {Object} [options]
 * @param {string} [options.scope='default'] - The list to read.
 * @param {number} [options.max=4]           - How many entries at most.
 *
 * @returns {Array<{ key : string , name : string , id? : string }>}
 *
 * @example
 * ```js
 * const items = recentOf( store , { scope : 'cities' } ) ; // [ { key : 'lyon' , name : 'Lyon' } , … ]
 * ```
 */
const recentOf = ( store , { scope = RECENT_SCOPE , max = RECENT_MAX } = {} ) =>
{
    const items = store?.scopes?.[ scope ]?.items ;

    return Array.isArray( items ) ? items.filter( isRecentEntry ).slice( 0 , max ) : [] ;
} ;

export default recentOf ;
