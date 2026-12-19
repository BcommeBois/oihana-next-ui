/**
 * A stored « recently viewed » store, kept only if it belongs to `owner`.
 *
 * A store is `{ owner , scopes : { <scope> : { at , items } } }` : one list per
 * scope (a catalogue, a folder, a whole app…), stamped with the time it was last
 * written. Naming the owner is what keeps one account's lists out of another's
 * when two people share a device : a store written by someone else — or
 * anything that is not a store — reads as empty.
 *
 * @module core/recent/readRecentStore
 *
 * @param {*}      value - What was read from the storage (already parsed from JSON).
 * @param {string} owner - Who is reading.
 *
 * @returns {{ owner : string , scopes : Object<string,{ at : number , items : Array<Object> }> }}
 *
 * @example
 * ```js
 * readRecentStore( { owner : 'u1' , scopes : { default : { at : 1 , items : [] } } } , 'u1' ) ; // kept
 * readRecentStore( { owner : 'u1' , scopes : {} } , 'u2' ) ; // { owner : 'u2' , scopes : {} }
 * readRecentStore( null , 'u1' ) ;                           // { owner : 'u1' , scopes : {} }
 * ```
 */
const readRecentStore = ( value , owner ) =>
    value?.owner === owner && value?.scopes !== null && typeof value?.scopes === 'object' && !Array.isArray( value.scopes )
        ? value
        : { owner , scopes : {} } ;

export default readRecentStore ;
