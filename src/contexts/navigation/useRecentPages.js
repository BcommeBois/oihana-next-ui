'use client' ;

import { useEffect , useMemo } from 'react' ;

import useRecentList from '../../hooks/useRecentList' ;

import flattenNavigation from './helpers/flattenNavigation' ;
import useNavigation     from './useNavigation' ;

/**
 * How many pages are kept, the one shown included.
 * @type {number}
 */
export const RECENT_PAGES_MAX = 6 ;

/**
 * The pages of the menu opened last on this device by one account, the latest
 * first, without the one shown. A page below one of the menu counts for it.
 *
 * 🔑 **Only addresses are kept.** What is given back comes from the menu as it is
 * now : a page the reader lost the right to is no longer there, and a label is
 * in the language of the moment.
 *
 * Without a `storageKey` or an `owner`, nothing is kept and `pages` is empty.
 *
 * @module contexts/navigation/useRecentPages
 *
 * @param {Object} [options]
 * @param {number} [options.max=6]
 * @param {string|null} [options.owner]      - The account reading.
 * @param {string|null} [options.storageKey] - Where the addresses are kept. Name it per application.
 *
 * @returns {{ clear : function(): void , pages : import('./helpers/flattenNavigation').NavigationEntry[] }} `clear` forgets those of this account.
 *
 * @example
 * ```js
 * const { clear , pages } = useRecentPages( { owner : user.id , storageKey : 'my-app:pages' } ) ;
 * ```
 */
const useRecentPages = ( { max = RECENT_PAGES_MAX , owner , storageKey } = {} ) =>
{
    const { activePath , navigation } = useNavigation() ;

    const { clear , items , push , ready } = useRecentList( storageKey ?? null , { max , owner } ) ;

    useEffect( () =>
    {
        if ( ready && activePath )
        {
            push( { key : activePath , name : activePath } ) ;
        }
    }
    , [ activePath , push , ready ] ) ;

    const pages = useMemo( () => recentPagesOf( flattenNavigation( navigation ) , items , activePath ) , [ activePath , items , navigation ] ) ;

    return { clear , pages } ;
} ;

/**
 * The pages of the menu behind the addresses kept, in their order.
 *
 * @param {import('./helpers/flattenNavigation').NavigationEntry[]} pages
 * @param {Array<{ key : string }>} kept
 * @param {?string} [activePath] - The page shown, left out.
 * @returns {import('./helpers/flattenNavigation').NavigationEntry[]}
 */
export const recentPagesOf = ( pages , kept , activePath ) => kept
    .filter( ( { key } ) => key !== activePath )
    .map( ( { key } ) => pages.find( ( { path } ) => path === key ) )
    .filter( Boolean ) ;

export default useRecentPages ;
