'use client' ;

import { useSyncExternalStore } from 'react' ;

import removeStorage    from '../helpers/storage/removeStorage' ;
import subscribeStorage from '../helpers/storage/subscribeStorage' ;
import writeStorage     from '../helpers/storage/writeStorage' ;

/**
 * The unsubscribe of a reader without a key.
 * @returns {void}
 */
const NOTHING = () => {} ;

/**
 * The subscription of a reader without a key : nothing to follow.
 * @returns {Function}
 */
const subscribeNothing = () => NOTHING ;

/**
 * The last text read under each key, and its parsed value : the same
 * reference while the text does not change, for every component reading it.
 * @type {Map<string, { raw : ?string , value : * }>}
 */
const PARSED = new Map() ;

/**
 * The raw text stored under a key, or `null`.
 *
 * @param {string} key
 * @returns {?string}
 */
const readRaw = key =>
{
    try
    {
        return localStorage.getItem( key ) ;
    }
    catch
    {
        return null ;
    }
} ;

/**
 * Parses a stored text the way `readStorage` does : `null` when empty or not
 * JSON.
 *
 * @param {?string} raw
 * @returns {*}
 */
const parse = raw =>
{
    if ( !raw )
    {
        return null ;
    }

    try
    {
        return JSON.parse( raw ) ;
    }
    catch
    {
        return null ;
    }
} ;

/**
 * A value kept on the device — `localStorage`, and a cookie so that the server
 * can render the page already in that state — read by every component that
 * names its key, and followed across the tabs of the browser.
 *
 * - `defaultValue` on the server and at hydration, then the stored value : no
 *   mismatch. To render the stored value from the first frame, read the
 *   cookie on the server and pass it as `defaultValue`.
 * - `accept` turns away a stored value of the wrong shape (an older format,
 *   a hand-edited storage) : `defaultValue` is read instead.
 * - `save( null )` or `save( undefined )` forgets the key, like `clear()`.
 * - A `null` key reads `defaultValue` and stores nothing : persistence off.
 * - An object or an array is the same reference until the stored text
 *   changes : safe in a dependency array.
 *
 * @module hooks/useStoredValue
 *
 * @param {?string}  key                   - The storage key (also the cookie's name).
 * @param {*}        [defaultValue=null]   - Read when nothing, or nothing accepted, is stored.
 * @param {Object}   [options]
 * @param {Function} [options.accept]      - `( stored ) => boolean`, whether a stored value may be read.
 * @param {boolean}  [options.cookie=true] - Also write the cookie.
 * @returns {[ * , ( value : * ) => void , () => void ]} The value, `save`, `clear`.
 *
 * @example
 * ```jsx
 * const [ open , setOpen ] = useStoredValue( 'collapse__details' , true ,
 * {
 *     accept : stored => typeof stored === 'boolean' ,
 * } ) ;
 *
 * <Collapse open={ open } onToggle={ () => setOpen( !open ) } />
 * ```
 */
const useStoredValue = ( key , defaultValue = null , { accept , cookie = true } = {} ) =>
{
    const subscribe = key ? subscribeStorage : subscribeNothing ;

    const getSnapshot = () =>
    {
        if ( !key )
        {
            return null ;
        }

        const raw  = readRaw( key ) ;
        const last = PARSED.get( key ) ;

        if ( last && last.raw === raw )
        {
            return last.value ;
        }

        const value = parse( raw ) ;

        PARSED.set( key , { raw , value } ) ;

        return value ;
    } ;

    const getServerSnapshot = () => null ;

    const stored = useSyncExternalStore( subscribe , getSnapshot , getServerSnapshot ) ;

    const usable = stored !== null && ( !accept || accept( stored ) ) ;

    const value = usable ? stored : defaultValue ;

    const clear = () =>
    {
        if ( key )
        {
            removeStorage( key ) ;
        }
    } ;

    const save = next =>
    {
        if ( !key )
        {
            return ;
        }

        if ( next === null || next === undefined )
        {
            removeStorage( key ) ;
            return ;
        }

        writeStorage( key , next , { cookie } ) ;
    } ;

    return [ value , save , clear ] ;
} ;

export default useStoredValue ;
