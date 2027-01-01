'use client' ;

/**
 * Application — the showcase's own root : the context stack of
 * {@link module:display/ApplicationProviders}, fed with the configuration,
 * languages, locale, navigation and splash screen shipped here, wrapped in the
 * {@link module:display/ui/Dashboard} chrome.
 *
 * It is not in the npm package : its settings are the ones of the showcase. A host
 * application uses `ApplicationProviders`, hands it its own, and mounts the chrome
 * where it belongs — often below the root, so public pages get the contracts
 * without a sidebar.
 *
 * @module app/Application
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children      - The application tree.
 * @param {string}          [props.initialLang] - Language resolved on the server, so the first render agrees with the client.
 *
 * @returns {React.ReactElement}
 */

import { useState } from 'react' ;

import { usePathname } from 'next/navigation' ;

import { useMedia } from 'react-use' ;

import ApplicationProviders from '../display/ApplicationProviders' ;

import Dashboard from '../display/ui/Dashboard' ;

import SettingsMenu from './SettingsMenu' ;

import config       from '../@configs' ;
import languages    from '../@configs/languages' ;
import locale       from '../@locale' ;
import navigation   from '../@configs/navigation' ;
import splashScreen from '../@configs/ui/splashScreen' ;

const NAVIGATION_STORAGE_KEY = 'oihana-next-ui:lab:nav' ;

/**
 * The lab has no accounts : one reader per device.
 * @type {Object}
 */
const RECENT_PAGES = { owner : 'visitor' , storageKey : 'oihana-next-ui:lab:pages' } ;

const FEEDBACK_STORAGE_KEY = 'oihana-next-ui:lab:feedback' ;

/**
 * Where the choice of the reader for the Escape key in full screen is kept.
 * @type {string}
 */
const FULLSCREEN_STORAGE_KEY = 'oihana-next-ui:lab:fullscreen' ;

const FROM_SMALL = 'hidden sm:inline-flex' ;

/** The width of `sm`, in `rem` as Tailwind writes it : it follows the size of text set in the browser. */
const SMALL = '(min-width: 40rem)' ;

/**
 * The lab's navbar shows the sound switch, off by default elsewhere : the
 * signals, scanner and scan field pages all make sounds. The theme is chosen in a
 * list, and so is the size of the texts : both off by default too. The three are
 * behind the settings button.
 *
 * On a phone, the bar keeps the search ; the other controls are in a sheet.
 * @type {Object}
 */
const NAVBAR_PROPS =
{
    controls :
    {
        fullscreen : FROM_SMALL ,
        lang       : FROM_SMALL ,
        settings   : FROM_SMALL ,
        sound      : true ,
        text       : true ,
    } ,
    folded    : [ 'sound' , 'theme' , 'text' ] ,
    themeMenu : true ,
} ;

/**
 * The lab's sidebar shows the pending spinner on the link just clicked
 * (`LinkPending`) : in development nothing is prefetched, so it is the one
 * place the option can be seen at leisure. Off by default elsewhere.
 * @type {boolean}
 */
const NAVIGATION_PENDING_INDICATOR = true ;

/**
 * The lab keeps Escape for its own dialogs and viewers in full screen — the
 * one place to see the Keyboard Lock at work. Off by default elsewhere.
 * @type {boolean}
 */
const FULLSCREEN_LOCK_ESCAPE = true ;

/** Pages shown in a frame, with a chrome of their own. */
const PREVIEW = '/preview/' ;

/**
 * The chrome, whose settings are out of the bar or in a sheet. One state for both : when the width
 * of the window changes, the settings that are open go from one to the other.
 */
const Chrome = ( { children } ) =>
{
    const wide = useMedia( SMALL , false ) ;

    const [ open , setOpen ] = useState( false ) ;

    const navbarProps =
    {
        ...NAVBAR_PROPS ,
        foldedOpen         : wide && open ,
        onFoldedOpenChange : setOpen ,
        right              : <SettingsMenu className="sm:hidden" onOpenChange={ setOpen } open={ !wide && open } /> ,
    } ;

    return (
        <Dashboard navbarProps={ navbarProps } recentPages={ RECENT_PAGES }>
            { children }
        </Dashboard>
    ) ;
} ;

const Application = ( { children , initialLang } ) =>
{
    const bare = usePathname().startsWith( PREVIEW ) ;

    return (
    <ApplicationProviders
        config                     = { config }
        display
        feedbackStorageKey         = { FEEDBACK_STORAGE_KEY }
        fullscreenLockEscape       = { FULLSCREEN_LOCK_ESCAPE }
        fullscreenStorageKey       = { FULLSCREEN_STORAGE_KEY }
        initialLang                = { initialLang }
        languages                  = { languages }
        locale                     = { locale }
        navigation                 = { navigation }
        navigationPendingIndicator = { NAVIGATION_PENDING_INDICATOR }
        navigationStorageKey       = { NAVIGATION_STORAGE_KEY }
        splashScreen               = { bare ? undefined : splashScreen }
    >
        { bare
            ? children
            : <Chrome>{ children }</Chrome> }
    </ApplicationProviders>
    ) ;
} ;

Application.displayName = 'Application' ;

export default Application ;
