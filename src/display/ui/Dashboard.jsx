/**
 * Dashboard layout component.
 *
 * Renders a full-page layout with a responsive sidebar drawer and navbar.
 * Supports two layout modes: `aside` (default) and `top`.
 *
 * In `aside` mode, the navbar is embedded inside the drawer content area.
 * In `top` mode, the navbar sits above the drawer at full width.
 *
 * @module display/Dashboard
 *
 * @example
 * ```jsx
 * <Dashboard>
 *     <Page />
 * </Dashboard>
 * ```
 *
 * @example
 * ```jsx
 * // Top navbar layout
 * <Dashboard layout="top">
 *     <Page />
 * </Dashboard>
 * ```
 */

'use client' ;

import { useCallback , useState } from 'react' ;

import { MdMenu as MenuIcon } from 'react-icons/md' ;

import Drawer      from './Drawer' ;
import Navbar      from './Navbar' ;
import RailSidebar from './RailSidebar' ;
import Sidebar     from './Sidebar' ;

import hiddenFrom from './hiddenFrom' ;

import NavigationPalette from './NavigationPalette' ;

import useApplication from '../../contexts/application/useApplication' ;
import useConfig      from '../../contexts/config/useConfig' ;
import useI18n        from '../../contexts/locale/useI18n' ;
import NO_LOCALE      from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

/**
 * @typedef {'aside' | 'top'} DashboardLayout
 */

/**
 * @typedef {Object} DashboardSearch
 * @property {boolean} [menu=false]    - A field above the menu of the sidebar.
 * @property {boolean} [palette=false] - A dialog opened from any page, by `⌘K` or `Ctrl+K` and by a button of the navbar.
 */

/**
 * @typedef {Object} DashboardRail
 * @property {'line'|'notch'|'pill'} [active='notch'] - How the open page is marked.
 * @property {React.ComponentType<{ compact : boolean }>} [Logo] - The application's own logo, for the open menu and for the icons. Without it, `ui.logo`.
 * @property {Function} [onVersion] - What the version of the application does when it is clicked.
 * @property {string} [storageKey] - Where the device keeps the choice of the reader. Without it, nothing is kept.
 * @property {'edge'|'footer'} [toggle='footer'] - Where the button that folds the menu is.
 * @property {'lg'|'xl'|'2xl'} [wide='lg'] - Width where the menu is open by default.
 */

export const ASIDE = 'aside' ;
export const TOP   = 'top' ;

/** daisyUI scrolls what is beside the page, which would cut the button on the edge of the menu. */
const SIDE_CLASSES =
{
    md : 'md:overflow-visible' ,
    lg : 'lg:overflow-visible' ,
    xl : 'xl:overflow-visible' ,
} ;

/**
 * @param {Object}          props
 * @param {string}          [props.breakpoint='lg']            - Responsive breakpoint for the sidebar drawer : `md`, `lg` or `xl`. `md` by default with `rail`.
 * @param {React.ReactNode} props.children                     - Page content.
 * @param {string}          [props.configPath='ui.dashboard']  - Config context path.
 * @param {DashboardLayout} [props.layout='aside']             - Navbar layout mode.
 * @param {Object}          [props.navbarProps]                - Handed to the `Navbar` as-is — `right` for the application's own controls, `controls` for the visibility of the built-in three, `center`, and anything else it takes. Applied after `left` and `titleClassName`, so it can override them.
 * @param {string}          [props.path='components.dashboard'] - i18n path the names of the buttons that open and close the side menu are read from.
 * @param {boolean|DashboardRail} [props.rail=false]           - A side menu that folds into icons, {@link module:display/ui/RailSidebar}, in place of the `Sidebar`. The settings of the config are added to those given here.
 * @param {{ max ?: number , owner ?: string , storageKey ?: string }} [props.recentPages] - Keeps the last pages opened by `owner` on the device, offered by the palette before a search. Without it nothing is kept.
 * @param {Object|boolean} [props.scrollReset]                - Forwarded to the `Drawer` — `{ behavior , disabled , ignore }`, or `false`. `ignore` names the query parameters that do not move the page, which is a fact about the application rather than about any one page : it is usually read from `ui.dashboard` in the config rather than passed here.
 * @param {boolean|DashboardSearch} [props.search=false]       - Finding a page of the menu : `{ menu : true }` puts a field above it, `{ palette : true }` opens a dialog with `⌘K`, `true` turns both on.
 * @param {string}          [props.titleClassName]             - Additional class names forwarded to the navbar title.
 */
const Dashboard =
({
    breakpoint: breakpointProp ,
    children ,
    configPath  = 'ui.dashboard' ,
    layout : layoutProp ,
    navbarProps ,
    path = 'components.dashboard' ,
    rail : railProp = false ,
    recentPages ,
    scrollReset : scrollResetProp ,
    search : searchProp = false ,
    titleClassName  ,
}) =>
{
    const {
        breakpoint  = breakpointProp ,
        layout      = layoutProp ,
        rail        = railProp ,
        scrollReset = scrollResetProp ,
        search      = searchProp ,
    }
    = useConfig( configPath ) ?? {} ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { showNavbar , showSidebar } = useApplication() ;

    const [ drawerOpen , setDrawerOpen ] = useState( false ) ;

    const openDrawer  = useCallback( () => setDrawerOpen( true  ) , [] ) ;
    const closeDrawer = useCallback( () => setDrawerOpen( false ) , [] ) ;

    const [ paletteOpen , setPaletteOpen ] = useState( false ) ;

    const withMenuSearch = search === true || search?.menu === true ;
    const withPalette    = search === true || search?.palette === true ;

    const openPalette = useCallback( () => setPaletteOpen( true ) , [] ) ;

    const bp = breakpoint ?? ( rail ? 'md' : 'lg' ) ;

    // An action cannot always be written in the config : what is given here completes it.
    const railOptions = rail && { ...( typeof railProp === 'object' && railProp ) , ...( typeof rail === 'object' && rail ) } ;

    const openButton = showSidebar &&
    (
        <button
            // The drawing is narrower than its button : with the new menu, it starts where the page does.
            className  = { cn( 'btn btn-square btn-ghost' , hiddenFrom[ bp ] , rail && '-ms-1' ) }
            aria-label = { labels.open ?? 'Open sidebar' }
            onClick    = { openDrawer }
            type       = "button"
        >
            <MenuIcon className="size-8" />
        </button>
    ) ;

    // Above the drawer, the bar is part of the page behind it. Inside, it already is.
    const behind = layout === TOP && drawerOpen ;

    const navbar  = showNavbar  && <Navbar inert={ behind } left={ openButton } onSearch={ withPalette ? openPalette : undefined } titleClassName={ titleClassName } { ...navbarProps } /> ;
    const sidebar = showSidebar && ( rail
        ? <RailSidebar { ...railOptions } breakpoint={ bp } onAction={ closeDrawer } search={ withMenuSearch } />
        : <Sidebar onAction={ closeDrawer } search={ withMenuSearch } /> ) ;

    const sideClass = rail ? SIDE_CLASSES[ bp ] : undefined ;

    const palette = withPalette && <NavigationPalette onOpenChange={ setPaletteOpen } open={ paletteOpen } recentPages={ recentPages } /> ;

    if ( layout === TOP ) // navbar full-width on the top
    {
        return (
            <div className="flex flex-col h-dvh">
                { navbar }
                <Drawer
                    breakpoint       = { bp }
                    className        = "flex-1 min-h-0"
                    contentClassName = "!h-full"
                    sideBarClassName = { cn( '!h-full' , sideClass ) }
                    open             = { drawerOpen }
                    onClose          = { closeDrawer }
                    path             = { path }
                    scrollReset      = { scrollReset }
                    sideBar          = { sidebar }
                >
                    { children }
                </Drawer>
                { palette }
            </div>
        ) ;
    }

    // Mode "aside" (default) : navbar in the drawer-content
    return (
        <>
            <Drawer
                breakpoint  = { bp }
                open        = { drawerOpen }
                onClose     = { closeDrawer }
                navBar      = { navbar }
                path        = { path }
                scrollReset = { scrollReset }
                sideBar     = { sidebar }
                sideBarClassName = { sideClass }
            >
                { children }
            </Drawer>
            { palette }
        </>
    ) ;
} ;

export default Dashboard ;