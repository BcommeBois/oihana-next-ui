'use client' ;

import { useSyncExternalStore } from 'react' ;
import { useMedia } from 'react-use' ;

/**
 * The media query of a page shown in the window of an installed app — the
 * `display : 'standalone'` of a web app manifest.
 * @type {string}
 */
const INSTALLED_APP_QUERY = '(display-mode: standalone)' ;

/**
 * `navigator.standalone` never changes while the page lives : nothing to
 * follow.
 * @returns {Function} The unsubscribe.
 */
const subscribe = () => () => {} ;

/**
 * Safari on iOS and iPadOS says it through `navigator.standalone`, for an app
 * added to the home screen.
 * @returns {boolean}
 */
const getSnapshot = () => typeof navigator !== 'undefined' && navigator.standalone === true ;

/**
 * The answer on the server : a tab of the browser.
 * @returns {boolean}
 */
const getServerSnapshot = () => false ;

/**
 * Tells whether the page runs in the window of the installed app (a PWA)
 * rather than in a tab of the browser.
 *
 * What it is for : a link meant for a new tab. From the installed app it
 * leaves the app's window for the browser — and on iOS, where an app of the
 * home screen keeps its own cookies apart from Safari's, it lands signed out.
 * Leave « Open in a new tab » out there.
 *
 * `false` on the server and at hydration, then the browser's answer : no
 * mismatch.
 *
 * @module hooks/useInstalledApp
 *
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * const installed = useInstalledApp() ;
 * const items = installed ? [ open ] : [ open , openInNewTab ] ;
 * ```
 */
const useInstalledApp = () =>
{
    const standalone = useMedia( INSTALLED_APP_QUERY , false ) ;
    const homeScreen = useSyncExternalStore( subscribe , getSnapshot , getServerSnapshot ) ;

    return standalone || homeScreen ;
} ;

export default useInstalledApp ;
