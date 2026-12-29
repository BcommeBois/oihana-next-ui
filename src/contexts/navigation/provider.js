'use client' ;

import { use , useCallback , useEffect , useMemo , useRef , useState } from 'react' ;

import { usePathname } from 'next/navigation' ;

import LocaleContext from '../locale/context' ;
import useI18n       from '../locale/useI18n' ;

import
{
    loadCollapseState ,
    persistCollapseState ,
}
from './helpers/collapseStorage' ;

import {
    COLLAPSE_MODES        ,
    COLLAPSE_MODE_VALUES  ,
    DEFAULT_COLLAPSE_MODE ,
}
from './helpers/constants' ;

import closeSiblings         from './helpers/closeSiblings' ;
import findActiveAncestorIds from './helpers/findActiveAncestorIds' ;
import findActiveLinkPath    from './helpers/findActiveLinkPath' ;
import isOpenInLevel         from './helpers/isOpenInLevel' ;
import mapI18nItem           from './helpers/mapI18nItem' ;
import resolveCollapseOpen   from './helpers/resolveCollapseOpen' ;

import NavigationContext from './context' ;

const translate = ( items , locale ) => Array.isArray( items ) && items.length > 0 ? items.map( item => mapI18nItem( item , locale ) ) : null ;

/**
 * Opens and closes groups, and keeps the result on the device. The same object when nothing changes.
 *
 * @param {Object<string, boolean>} previous
 * @param {Object<string, boolean>} wanted - The groups to change.
 * @param {string} [storageKey]
 * @returns {Object<string, boolean>}
 */
const applyChoices = ( previous , wanted , storageKey ) =>
{
    if ( Object.entries( wanted ).every( ( [ id , open ] ) => previous[ id ] === open ) )
    {
        return previous ;
    }

    const next = { ...previous , ...wanted } ;

    persistCollapseState( storageKey , next ) ;

    return next ;
} ;

/**
 * Provides navigation context with i18n support and optional collapse
 * state persistence.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components.
 * @param {Object[]} props.defaultNavigation - Default navigation items.
 * @param {string} [props.i18nPath='navigation'] - Locale path for navigation labels.
 * @param {boolean|Object} [props.pendingIndicator=false] - Every link of the menu trades its icon for an indicator while its own navigation is pending (`LinkPending`) : `true`, or its props — `{ animation : 'dots' }`. Off by default.
 * @param {'open' | 'closed' | 'auto'} [props.defaultMode='open'] - Open/closed
 *   default applied to collapse items. `'auto'` opens collapses whose
 *   subtree contains the current pathname.
 * @param {boolean} [props.exclusive=false] - One group open at a time on each
 *   level : opening one closes its neighbours, not what it is in. Off by
 *   default, the groups stay as they are left.
 * @param {string} [props.storageKey] - Opt-in localStorage key. When
 *   omitted, collapse state lives only in memory and resets on reload.
 *   Choose a namespaced, versioned key in your app (e.g. `'my-app:nav:v1'`)
 *   to avoid cross-app collisions and to allow future schema bumps.
 *
 * @returns {React.ReactElement} The provider component.
 *
 * @example
 * ```jsx
 * <NavigationProvider
 *     defaultNavigation = { navigation }
 *     defaultMode       = "auto"
 *     storageKey        = "my-app:nav:v1"
 * >
 *     { children }
 * </NavigationProvider>
 * ```
 */
const NavigationProvider =
({
    children ,
    defaultNavigation ,
    i18nPath = 'navigation' ,
    pendingIndicator = false ,
    defaultMode : defaultModeProp = DEFAULT_COLLAPSE_MODE ,
    exclusive = false ,
    storageKey ,
} ) =>
{
    const defaultMode = COLLAPSE_MODE_VALUES.includes( defaultModeProp )
                      ? defaultModeProp
                      : DEFAULT_COLLAPSE_MODE ;

    const locale   = useI18n( i18nPath ) ;
    const pathname = usePathname() ;

    const [ _navigation , setNavigation ] = useState( defaultNavigation ) ;

    const navigation = translate( _navigation , locale ) ;

    // For a menu that arrives after the language, or its items, have changed.
    const [ first ] = useState( defaultNavigation ) ;

    const texts  = use( LocaleContext )?.server ;
    const server = texts || first !== _navigation ? { navigation : translate( first , texts ? texts.getLocale( i18nPath ) : locale ) } : undefined ;

    // The single active link path: longest LINK path matching the
    // current route. Drives the active-link highlight (see Link.jsx) so
    // a nested destination (/me/customers) deactivates its parent (/me).
    const activePath = useMemo
    (
        () => findActiveLinkPath( _navigation , pathname ) ,
        [ _navigation , pathname ] ,
    ) ;

    // Collapse state is initialised empty so the first server render is
    // deterministic (no localStorage on the server). Hydration happens in
    // the effect below, after mount, which never causes a hydration
    // mismatch because `<details>` is forgiving of an `open` flip.
    const [ collapses , setCollapses ] = useState( {} ) ;

    const hydratedRef = useRef( false ) ;

    useEffect( () =>
    {
        if ( hydratedRef.current )
        {
            return ;
        }

        hydratedRef.current = true ;

        const loaded = loadCollapseState( storageKey ) ;

        if ( loaded && Object.keys( loaded ).length > 0 )
        {
            setCollapses( loaded ) ;
        }
    }
    , [ storageKey ] ) ;

    // Auto-mode "follow the route" behaviour: on every real pathname
    // transition (not on the initial mount, not on reload), force-open
    // every collapse whose subtree contains the new pathname and
    // persist the change. This mirrors what VS Code / GitHub sidebars
    // do — navigating into a nested page reveals the hosting branch
    // even if the user had collapsed it earlier. The user can still
    // collapse it back; the override only kicks in on the next real
    // pathname change. The initial mount is skipped on purpose so that
    // a refresh on the current page respects the persisted choice.
    const previousPathnameRef = useRef( null ) ;

    useEffect( () =>
    {
        const previous = previousPathnameRef.current ;
        previousPathnameRef.current = pathname ;

        if ( defaultMode !== COLLAPSE_MODES.AUTO || !pathname || previous === null || previous === pathname )
        {
            return ;
        }

        const ancestorIds = findActiveAncestorIds( _navigation , pathname ) ;

        if ( ancestorIds.length === 0 )
        {
            return ;
        }

        const wanted = exclusive ? closeSiblings( _navigation , ancestorIds ) : {} ;

        for ( const id of ancestorIds )
        {
            wanted[ id ] = true ;
        }

        setCollapses( previous => applyChoices( previous , wanted , storageKey ) ) ;
    }
    , [ pathname , defaultMode , exclusive , storageKey , _navigation ] ) ;

    const setCollapse = useCallback( ( id , open ) =>
    {
        if ( !id )
        {
            return ;
        }

        const wanted = { ...( exclusive && open && closeSiblings( _navigation , [ id ] ) ) , [ id ] : open } ;

        setCollapses( previous => applyChoices( previous , wanted , storageKey ) ) ;
    }
    , [ exclusive , storageKey , _navigation ] ) ;

    const getCollapseOpen = useCallback( ( id , item ) =>
    {
        const state = { persisted : collapses , pathname , defaultMode } ;

        return resolveCollapseOpen( { id , item , ...state } ) && ( !exclusive || isOpenInLevel( _navigation , id , state ) ) ;
    }
    , [ collapses , pathname , defaultMode , exclusive , _navigation ] ) ;

    const value = useMemo( () =>
    ({
        activePath ,
        collapses ,
        defaultMode ,
        getCollapseOpen ,
        navigation ,
        pathname ,
        pendingIndicator ,
        server ,
        setNavigation ,
        setCollapse ,
    })
    , [ activePath , defaultMode , collapses , getCollapseOpen , navigation , pathname , pendingIndicator , server , setCollapse ] ) ;

    return (
        <NavigationContext value={ value }>
            { children }
        </NavigationContext>
    ) ;
} ;

export default NavigationProvider ;
