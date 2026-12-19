'use client' ;

import { useCallback , useEffect , useRef , useSyncExternalStore } from 'react' ;

/**
 * The unsubscribe of a reader that reads nothing.
 * @returns {void}
 */
const NOTHING = () => {} ;

/**
 * The entry on the server and at hydration : no answer yet.
 * @returns {undefined}
 */
const getServerSnapshot = () => undefined ;

/**
 * Reads an answer through a cache made by `createQueryCache` : served at once
 * when the cache holds it, asked for when it does not, read again underneath
 * when it has grown stale.
 *
 * What it is for : an answer a component asks for again and again — a
 * component re-mounted by every navigation (a filter applied, a tab changed)
 * would otherwise lose it each time, and send the same request again.
 *
 * - **The key says what is asked.** Everything the loader reads must be in it :
 *   a new key is a new answer. Build it from primitives — an object written
 *   inline is a new key at every render ; `JSON.stringify` it.
 * - **The loader is read at its latest version** : a function written inline
 *   asks nothing by itself. Only a new key, `enabled` turning on, `reload`, or
 *   the key being invalidated ask again.
 * - **Shared by every mounted reader of a key** : one request, and its answer
 *   reaches them all.
 * - **A late answer never shows in place of another** : each answer is filed
 *   under its own key, and the hook always reads the current one.
 * - **Read at render time**, not through an effect : when the key has just
 *   changed to one the cache holds, the right answer shows on the first frame.
 * - A failure keeps the answer before it, if any : `data` stays, `error` is
 *   `true`.
 * - On the server and at hydration : `data` is `null`, `loading` is `true`
 *   when enabled.
 *
 * @module hooks/useCachedQuery
 *
 * @param {import('../helpers/queries/createQueryCache').QueryCache} cache - The cache of this kind of answer, made once at the top of a module.
 * @param {?(string|number)} key - What is asked. `null` / `undefined` asks nothing.
 * @param {() => Promise<*>} loader - Gives the answer of the current key — a server action, a fetch. A rejection, or `null` / `undefined`, is a failure.
 * @param {Object}  [options]
 * @param {boolean} [options.enabled=true] - `false` asks nothing (a closed popover, a missing right).
 * @returns {{ data : * , loading : boolean , error : boolean , reload : () => void }}
 * `data` : the answer, or `null` ; `loading` : enabled and nothing to show yet ; `error` : the last read
 * failed ; `reload` : asks again now, the answer shown staying until the new one comes.
 *
 * @example
 * ```jsx
 * const CITIES = createQueryCache( { staleTime : 30_000 } ) ;
 *
 * const useCities = ( { region , enabled = true } ) =>
 * {
 *     const { data , loading , error , reload } = useCachedQuery(
 *         CITIES ,
 *         region ,
 *         () => loadCities( { region } ) ,
 *         { enabled } ,
 *     ) ;
 *
 *     return { cities : data?.cities ?? [] , loading , error , reload } ;
 * } ;
 * ```
 */
const useCachedQuery = ( cache , key , loader , { enabled = true } = {} ) =>
{
    const active = enabled && key !== null && key !== undefined ;

    const latest = useRef( loader ) ;

    useEffect( () =>
    {
        latest.current = loader ;
    } ) ;

    const subscribe = useCallback(
        listener => ( active ? cache.subscribe( key , listener ) : NOTHING ) ,
        [ active , cache , key ] ,
    ) ;

    const getSnapshot = () => ( active ? cache.read( key ) : undefined ) ;

    const entry = useSyncExternalStore( subscribe , getSnapshot , getServerSnapshot ) ;

    const missing = entry === undefined ;

    useEffect( () =>
    {
        if ( active )
        {
            cache.load( key , () => latest.current() ) ;
        }
    } ,
    [ active , cache , key ] ) ;

    // An invalidated key asks again. Kept apart from the effect above : the
    // answer of a failed read must not trigger a second read at once.
    useEffect( () =>
    {
        if ( active && missing )
        {
            cache.load( key , () => latest.current() ) ;
        }
    } ,
    [ active , cache , key , missing ] ) ;

    const reload = useCallback( () =>
    {
        if ( active )
        {
            cache.load( key , () => latest.current() , { force : true } ) ;
        }
    } ,
    [ active , cache , key ] ) ;

    const data  = entry?.data ?? null ;
    const error = active && entry?.error === true ;

    return { data , error , loading : active && data === null && !error , reload } ;
} ;

export default useCachedQuery ;
