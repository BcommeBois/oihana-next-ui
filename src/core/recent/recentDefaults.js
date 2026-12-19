/**
 * The default settings of a « recently viewed » list.
 *
 * @module core/recent/recentDefaults
 */

/**
 * How many entries a list keeps.
 *
 * @type {number}
 */
export const RECENT_MAX = 4 ;

/**
 * How many scopes a store keeps — the most recently used ones. One : a single
 * list.
 *
 * @type {number}
 */
export const RECENT_MAX_SCOPES = 1 ;

/**
 * The scope of a store that holds a single list.
 *
 * @type {string}
 */
export const RECENT_SCOPE = 'default' ;
