'use client' ;

import { useMemo , useState } from 'react' ;

import rankMatches from '../../helpers/search/rankMatches' ;
import sortByLabel from '../../helpers/search/sortByLabel' ;

import useLang from '../lang/useLang' ;

import flattenNavigation from './helpers/flattenNavigation' ;
import useNavigation     from './useNavigation' ;

/**
 * Searches the pages of the menu.
 *
 * 🔑 **It reads the menu as the application left it** : a page taken out of it
 * with `setNavigation` — a right the reader does not have — is never proposed.
 *
 * Off a search, `results` is every page of the menu, in its order or in that of
 * the alphabet. Under a search the best match comes first, and that order settles
 * the pages that answer as well.
 *
 * @module contexts/navigation/useNavigationSearch
 *
 * @param {Object}  [options]
 * @param {boolean} [options.alphabetical=false] - The alphabet of the language shown, in place of the order of the menu.
 *
 * @returns {{
 *   query     : string ,
 *   results   : import('./helpers/flattenNavigation').NavigationEntry[] ,
 *   searching : boolean ,
 *   setQuery  : ( query : string ) => void ,
 * }} `searching` is `false` while the query is blank.
 *
 * @example
 * ```jsx
 * const { query , results , setQuery } = useNavigationSearch() ;
 *
 * return (
 *     <>
 *         <input onChange={ event => setQuery( event.target.value ) } value={ query } />
 *         { results.map( ( { label , path } ) => <Link href={ path } key={ path }>{ label }</Link> ) }
 *     </>
 * ) ;
 * ```
 */
const useNavigationSearch = ( { alphabetical = false } = {} ) =>
{
    const { lang }       = useLang() ;
    const { navigation } = useNavigation() ;

    const [ query , setQuery ] = useState( '' ) ;

    const entries = useMemo( () =>
    {
        const pages = flattenNavigation( navigation ) ;

        return alphabetical ? sortByLabel( pages , lang ) : pages ;
    }
    , [ alphabetical , lang , navigation ] ) ;

    const results = useMemo( () => rankMatches( entries , query ) , [ entries , query ] ) ;

    return {
        query ,
        results ,
        searching : query.trim() !== '' ,
        setQuery ,
    } ;
} ;

export default useNavigationSearch ;
