/**
 * The age past which an answer is read again, when the caller names none.
 * @type {number}
 */
const DEFAULT_STALE_TIME = 60_000 ;

/**
 * How many answers a cache keeps, when the caller names no other size.
 * @type {number}
 */
const DEFAULT_MAX = 50 ;

/**
 * @typedef {Object} QueryCacheEntry
 * @property {*}       data  - The last answer, or `null` when none ever came.
 * @property {boolean} error - Whether the last read failed. The answer before it, if any, is kept in `data`.
 * @property {number}  at    - When the entry was written (`Date.now()`).
 */

/**
 * @typedef {Object} QueryCache
 * @property {( key : string ) => (QueryCacheEntry|undefined)} read - The entry of a key ; the same object until it changes.
 * @property {( key : string , listener : Function ) => Function} subscribe - Calls `listener` whenever the entry of `key` changes ; returns the unsubscribe.
 * @property {( key : string , loader : Function , options? : { force? : boolean } ) => Promise<*>} load - Reads a key unless its answer is fresh or a read is already under way.
 * @property {( key : string ) => void} invalidate - Forgets a key : its readers ask again.
 * @property {() => void} clear - Forgets every key.
 */

/**
 * Creates a store of answers kept outside of any component : what
 * `useCachedQuery` reads and fills.
 *
 * Create ONE per kind of answer, at the top of a module — never in a render.
 * Two caches never see each other's keys, so a key only has to be unique
 * among the answers of its own kind.
 *
 * - **Fresh** (younger than `staleTime`) : `load` asks nothing.
 * - **Stale**, or **failed** : `load` asks again, and the answer it holds is
 *   still served while the new one comes.
 * - **One read under way per key** at most : two readers of a key share it.
 * - **A failure keeps the answer before it** : `data` stays, `error` turns
 *   `true`, and the next `load` asks again whatever its age.
 * - A read fails when the loader rejects, throws, or gives `null` /
 *   `undefined`.
 * - Past `max` keys, the oldest written goes first — never one a mounted
 *   component is reading.
 *
 * @module helpers/queries/createQueryCache
 *
 * @param {Object} [options]
 * @param {number} [options.max=50]          - How many keys are kept.
 * @param {number} [options.staleTime=60000] - Milliseconds after which an answer is read again.
 * @returns {QueryCache}
 *
 * @example
 * ```js
 * const CITIES = createQueryCache( { max : 20 , staleTime : 30_000 } ) ;
 *
 * // After a write, the readers of that key ask again :
 * CITIES.invalidate( 'europe' ) ;
 * ```
 */
const createQueryCache = ( { max = DEFAULT_MAX , staleTime = DEFAULT_STALE_TIME } = {} ) =>
{
    const entries   = new Map() ;
    const listeners = new Map() ;
    const pending   = new Map() ;

    const notify = key =>
    {
        const set = listeners.get( key ) ;

        if ( set )
        {
            for ( const listener of set )
            {
                listener() ;
            }
        }
    } ;

    const evict = () =>
    {
        for ( const key of entries.keys() )
        {
            if ( entries.size <= max )
            {
                return ;
            }

            if ( !listeners.has( key ) )
            {
                entries.delete( key ) ;
            }
        }
    } ;

    const write = ( key , entry ) =>
    {
        entries.delete( key ) ;
        entries.set( key , entry ) ;

        evict() ;
        notify( key ) ;
    } ;

    const read = key => entries.get( key ) ;

    const subscribe = ( key , listener ) =>
    {
        let set = listeners.get( key ) ;

        if ( !set )
        {
            set = new Set() ;
            listeners.set( key , set ) ;
        }

        set.add( listener ) ;

        return () =>
        {
            set.delete( listener ) ;

            if ( set.size === 0 )
            {
                listeners.delete( key ) ;
            }
        } ;
    } ;

    const load = ( key , loader , { force = false } = {} ) =>
    {
        const entry = entries.get( key ) ;

        if ( !force )
        {
            if ( pending.has( key ) )
            {
                return pending.get( key ).promise ;
            }

            if ( entry && !entry.error && Date.now() - entry.at < staleTime )
            {
                return Promise.resolve( entry.data ) ;
            }
        }

        const ticket = {} ;

        const settle = ( data , failed ) =>
        {
            if ( pending.get( key )?.ticket !== ticket )
            {
                return ;
            }

            pending.delete( key ) ;

            write( key , failed
                ? { data : entries.get( key )?.data ?? null , error : true , at : Date.now() }
                : { data , error : false , at : Date.now() } ) ;
        } ;

        const promise = Promise.resolve()
            .then( loader )
            .then(
                data =>
                {
                    settle( data , data === null || data === undefined ) ;
                    return data ?? null ;
                } ,
                () =>
                {
                    settle( null , true ) ;
                    return null ;
                } ,
            ) ;

        pending.set( key , { promise , ticket } ) ;

        return promise ;
    } ;

    const invalidate = key =>
    {
        pending.delete( key ) ;

        if ( entries.delete( key ) )
        {
            notify( key ) ;
        }
    } ;

    const clear = () =>
    {
        const keys = [ ...entries.keys() ] ;

        pending.clear() ;
        entries.clear() ;

        for ( const key of keys )
        {
            notify( key ) ;
        }
    } ;

    return { clear , invalidate , load , read , subscribe } ;
} ;

export default createQueryCache ;
