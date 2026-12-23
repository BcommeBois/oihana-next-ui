'use client' ;

import { useMemo , useState } from 'react' ;

import rankMatches from '../../helpers/search/rankMatches' ;

import flattenNavigation from './helpers/flattenNavigation' ;
import useNavigation     from './useNavigation' ;

/**
 * Searches the pages of the menu.
 *
 * 🔑 **It reads the menu as the application left it** : a page taken out of it
 * with `setNavigation` — a right the reader does not have — is never proposed.
 *
 * Off a search, `results` is every page of the menu, in its order.
 *
 * @module contexts/navigation/useNavigationSearch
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
const useNavigationSearch = () =>
{
    const { navigation } = useNavigation() ;

    const [ query , setQuery ] = useState( '' ) ;

    const entries = useMemo( () => flattenNavigation( navigation )  , [ navigation ] ) ;
    const results = useMemo( () => rankMatches( entries , query ) , [ entries , query ] ) ;

    return {
        query ,
        results ,
        searching : query.trim() !== '' ,
        setQuery ,
    } ;
} ;

export default useNavigationSearch ;
