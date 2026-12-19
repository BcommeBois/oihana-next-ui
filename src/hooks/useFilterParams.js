'use client' ;

/**
 * useFilterParams — the URL + cookie mechanics of a list's filter bar.
 *
 * A filter criterion lives in TWO places at once : the URL (shareable,
 * server-rendered, back-button friendly) and a cookie (so a selection survives
 * navigating away and back — build its key with `helpers/storage/createStorageKey`).
 * Keeping the two in step is the same dance every bar performs :
 *
 *   1. write — or expire — the persisted cookie ;
 *   2. set (or delete) the URL parameter ;
 *   3. drop the pagination (`resetParams`, `?offset=` by default) — a list that
 *      just changed shape starts on page 1 ;
 *   4. `router.push` without scrolling — through the SCREEN's shared transition
 *      when there is one, so applying a criterion greys the list rather than
 *      nothing at all (`contexts/busyNavigation`) ; outside a provider, a plain
 *      push, with the address marked in place
 *      (`helpers/routes/inPlaceNavigation`) : a criterion narrows the rows
 *      already on screen, and `scroll : false` alone does not stop the shell's
 *      own reset, which reads any change of address as a new page. `navigate`
 *      marks it for us ;
 *   5. `router.refresh()` **when nothing is left selected** — the destination is
 *      then the bare URL, whose server render depends on the cookie we just
 *      expired ; without the refresh Next serves the cached, still-filtered
 *      server render.
 *
 * 🔑 **A push always has a pending state** (`busy`) : the screen's, when the
 * push went through its provider ; the hook's own transition otherwise. And
 * a caller may keep its push OUT of the screen's transition (`shared :
 * false`) — a search field whose every pause would fade the whole list, say
 * — and still know it is in flight, to spin its own clear button.
 *
 * Every criterion is described by an entry :
 *
 * ```
 * { name : 'colour' , value : 'red' , cookieKey : 'colour__catalogue' }
 * ```
 *
 * A falsy `value` means « clear this criterion » : the parameter is dropped and
 * the cookie expired. {@link clearParams} is the same call with every value
 * forced to `null`.
 *
 * Several entries pushed together travel in ONE navigation — a criterion that
 * carries two parameters (its ids and a mode) must never spend two history
 * steps on a single click. The refresh follows the VALUES of the whole push,
 * not the number of entries.
 *
 * @module hooks/useFilterParams
 *
 * @example
 * ```js
 * const { pushParam , pushParams , clearParams } = useFilterParams( { pageKey , persist } ) ;
 *
 * // One criterion.
 * pushParam( { name : COLOUR_PARAM , value : 'red' , cookieKey : colourKey( pageKey ) } ) ;
 *
 * // Two criteria, one navigation.
 * pushParams( [ idsEntry , modeEntry ] ) ;
 *
 * // Wipe everything.
 * clearParams( [ { name : COLOUR_PARAM , cookieKey : colourKey( pageKey ) } , … ] ) ;
 * ```
 */

import { useCallback , useTransition } from 'react' ;

import { usePathname , useRouter , useSearchParams } from 'next/navigation' ;

import useBusyNavigation from '../contexts/busyNavigation/useBusyNavigation' ;

import { markInPlace } from '../helpers/routes/inPlaceNavigation' ;

import hrefWithParams from '../core/url/hrefWithParams' ;

import removeCookie from '../helpers/storage/removeCookie' ;
import setCookie    from '../helpers/storage/setCookie' ;

/**
 * The parameters dropped by every filter change, by default : the pagination —
 * a narrowed list has fewer pages, and page 4 of the previous result set means
 * nothing in the new one.
 * @type {string[]}
 */
export const RESET_PARAMS = [ 'offset' ] ;

/**
 * @typedef  {Object} FilterParamEntry
 * @property {string}  name        - URL query parameter carrying the criterion.
 * @property {string}  [value]     - Value to apply ; falsy clears the criterion.
 * @property {string}  [cookieKey] - Full persistence cookie key (e.g. `colour__catalogue`). Omit to skip persistence for this entry.
 * @property {number}  [maxAge]    - Cookie lifetime in seconds (ignored when clearing). Omitted, `COOKIE_MAX_AGE` (one year).
 * @property {string}  [defaultValue] - The value the page shows without the parameter : equal to it, the parameter leaves the address (the cookie still stores it).
 */

/**
 * Writes (or expires, when `value` is falsy) a persisted filter cookie.
 *
 * `setCookie` encodes the value ; the server reads it back already decoded
 * (`cookies().get( key ).value`) and must not decode it again.
 *
 * @param {string} cookieKey - Full cookie key (e.g. `colour__catalogue`).
 * @param {string} value     - Value to store, or falsy to expire the cookie.
 * @param {number} [maxAge]  - Cookie lifetime in seconds. Omitted, `COOKIE_MAX_AGE`.
 */
const writeFilterCookie = ( cookieKey , value , maxAge ) =>
{
    if ( value ) { setCookie( cookieKey , value , { maxAge } ) ; }
    else         { removeCookie( cookieKey ) ; }
} ;

/**
 * Normalises a single entry or an array of them into a clean array.
 *
 * @param {FilterParamEntry|FilterParamEntry[]} entries
 * @returns {FilterParamEntry[]}
 */
const toEntries = entries => ( Array.isArray( entries ) ? entries : [ entries ] ).filter( Boolean ) ;

/**
 * @param {Object}  [options]
 * @param {string}   [options.pageKey]      - Persistence namespace of the page. Without it nothing is persisted.
 * @param {boolean}  [options.persist=true] - Mirror selections to their cookies.
 * @param {boolean}  [options.replace=false] - Replace the history entry instead of adding one : a view switch the Back button should not walk through.
 * @param {string[]} [options.resetParams=RESET_PARAMS] - Parameters dropped by every change : the pagination.
 * @param {boolean}  [options.shared=true] - Push through the screen's shared transition when a `BusyNavigationProvider` is there. `false` keeps the push on the hook's own transition, so the screen's surface does not fade for it.
 *
 * @returns {{
 *   pushParam   : ( entry: FilterParamEntry ) => void ,
 *   pushParams  : ( entries: FilterParamEntry[] ) => void ,
 *   clearParams : ( entries: FilterParamEntry[] ) => void ,
 *   writeCookie : ( cookieKey: string , value: ?string , maxAge?: number ) => void ,
 *   busy        : boolean ,
 * }} `writeCookie` stores a preference that lives in a cookie alone — which criteria are shown. `busy` : a push of this hook is in flight — the screen's `busy` when shared, the hook's own otherwise.
 */
const useFilterParams = (
{
    pageKey ,
    persist     = true ,
    replace     = false ,
    resetParams = RESET_PARAMS ,
    shared      = true ,
} = {} ) =>
{
    const router       = useRouter() ;
    const pathname     = usePathname() ;
    const searchParams = useSearchParams() ;

    // `null` on every list that has not opted in — the push below then behaves
    // exactly as it did before this existed.
    const { busy : sharedBusy , navigate , run } = useBusyNavigation() ;

    // The hook's own transition, for a push that does not go through the
    // screen's : `busy` then still says it is in flight.
    const [ pending , startTransition ] = useTransition() ;

    const throughScreen = shared && typeof navigate === 'function' ;

    const pushParams = useCallback( ( entries ) =>
    {
        const list = toEntries( entries ) ;

        // Tracks whether ANY criterion of this push still carries a value —
        // that, and not the count of entries, is what decides the refresh.
        let hasValue = false ;

        const set      = {} ;
        const defaults = {} ;

        for ( const { name , value , cookieKey , maxAge , defaultValue } of list )
        {
            if ( persist && pageKey && cookieKey )
            {
                writeFilterCookie( cookieKey , value , maxAge ) ;
            }

            set[ name ] = value || null ;

            if ( defaultValue !== undefined )
            {
                defaults[ name ] = defaultValue ;
            }

            if ( value )
            {
                hasValue = true ;
            }
        }

        const href = hrefWithParams( { pathname , search : searchParams.toString() , set , defaults , reset : resetParams } ) || pathname ;

        const go = () => ( replace ? router.replace( href , { scroll : false } ) : router.push( href , { scroll : false } ) ) ;

        if ( throughScreen && !replace )
        {
            navigate( href ) ;

            if ( !hasValue )
            {
                router.refresh() ;
            }
        }
        else
        {
            markInPlace( href ) ;

            const work = () =>
            {
                go() ;

                if ( !hasValue )
                {
                    router.refresh() ;
                }
            } ;

            if ( throughScreen && typeof run === 'function' )
            {
                run( work ) ;
            }
            else
            {
                startTransition( work ) ;
            }
        }
    } ,
    [ navigate , pageKey , pathname , persist , replace , resetParams , router , run , searchParams , throughScreen ] ) ;

    const pushParam = useCallback( ( entry ) => pushParams( [ entry ] ) , [ pushParams ] ) ;

    const clearParams = useCallback(
        ( entries ) => pushParams( toEntries( entries ).map( entry => ( { ...entry , value : null } ) ) ) ,
        [ pushParams ] ,
    ) ;

    // A preference that lives ONLY in a cookie — no URL parameter to carry it,
    // because it describes the toolbar rather than the list (which criteria are
    // shown). Exposed here so cookie writing stays in one place ; the caller
    // still has to trigger a navigation for the server to read it back.
    const writeCookie = useCallback( ( cookieKey , value , maxAge ) =>
    {
        if ( persist && pageKey && cookieKey )
        {
            writeFilterCookie( cookieKey , value , maxAge ) ;
        }
    } ,
    [ pageKey , persist ] ) ;

    return { pushParam , pushParams , clearParams , writeCookie , busy : throughScreen ? sharedBusy : pending } ;
} ;

export default useFilterParams ;
