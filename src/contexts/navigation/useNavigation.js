'use client' ;

import { use , useSyncExternalStore } from 'react' ;

import NavigationContext from './context' ;

const subscribe = () => () => {} ;

/**
 * React hook to access navigation context.
 *
 * A menu that arrives late has the labels of the server first, as `useLangContext` does for the language.
 *
 * @returns {{
 *   navigation: Object[] | null,
 *   setNavigation: (value: Object[]) => void
 * }}
 *
 * @throws {Error} If used outside NavigationProvider.
 *
 * @example
 * ```jsx
 * const { navigation , setNavigation } = useNavigation() ;
 *
 * // Render navigation items
 * navigation?.map( ( item ) => (
 *     <NavItem key={ item.id } { ...item } />
 * ) )
 *
 * // Update navigation
 * setNavigation( newItems ) ;
 * ```
 */
const useNavigation = () =>
{
    const context = use( NavigationContext ) ;

    const late = useSyncExternalStore( subscribe , () => false , () => !!context?.server ) ;

    if ( !context )
    {
        throw new Error( 'useNavigation must be used within a NavigationProvider' ) ;
    }

    return late ? { ...context , ...context.server } : context ;
} ;

export default useNavigation ;