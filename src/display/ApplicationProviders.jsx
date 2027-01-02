'use client' ;

/**
 * ApplicationProviders — the context stack every route of an application needs,
 * and nothing else : no chrome, no sidebar, no navbar.
 *
 * It exists apart from {@link module:app/Application} because a layout
 * often needs the contracts without the chrome : public pages — a login, an
 * invitation, an activation screen — read the same configuration, locale and
 * theme as the rest, but must not mount a dashboard, and must not pay for the
 * contexts an authenticated layout adds above this one.
 *
 * 🚨 **Nothing here is guessed.** Every setting arrives as a prop : a missing
 * one leaves its provider on its own defaults rather than falling back on this
 * package's own lab configuration, which would silently give a host the wrong
 * navigation and the wrong labels.
 *
 * **The order of the providers is load-bearing** and matches the one
 * `Application` has always used : the configuration is read by everything, the
 * language decides which locale is resolved, the theme paints before anything
 * is measured, and the leaf providers (loading, toasts, select) are the ones a
 * page interacts with.
 *
 * The splash overlay covers the first paint and fades once mounted. It is
 * `pointer-events-none` : a veil on its way out must not swallow the click of
 * someone who is already reading the page underneath. Leave `splashScreen` out
 * and no overlay is rendered at all.
 *
 * **Every `motion` animation below follows the reader's `prefers-reduced-motion`**
 * (`MotionConfig`, `reducedMotion='user'`) : for a reader who asked for less
 * motion, positions, sizes and transforms jump to their value, opacity still
 * fades — a slide becomes a fade, a sheet appears without sliding. `motion`
 * alone ignores the setting. An application that mounts its own tree without
 * this component sets the same `MotionConfig` itself. With `display`, a reader who
 * asks the application for less motion is heard too, whatever `reducedMotion` says.
 *
 * @module display/ApplicationProviders
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children                      - The application tree.
 * @param {Object}          [props.config]                      - Application configuration, handed to the `ConfigProvider` ; its `defaultLang`, `version` and `versionCheck` are read here.
 * @param {boolean|import('../contexts/display/textLevels').DisplayOptions} [props.display=false] - The reader chooses the size of the texts, their spaces, their font, the contrast and less motion (`DisplayProvider`, `useDisplay`) : `true`, or its options. Give the same ones to `getDisplayScript`. A new version keeps the choice. Off by default.
 * @param {boolean}         [props.fullscreenLockEscape=false]  - In the browser's full screen, keep the Escape key for the page (`FullscreenProvider`'s `lockEscape`) : a dialog or a viewer closes on Escape, and full screen is left through the button or by holding Escape. Chrome and Edge only ; off by default. The reader may choose otherwise, with `EscapeLockToggle`.
 * @param {string}          [props.fullscreenStorageKey]        - Where the device keeps that choice (`FullscreenProvider`). Name it per application : two applications served from one origin would otherwise share it.
 * @param {string}          [props.feedbackStorageKey]          - Where the device's sound and vibration settings are kept (`FeedbackProvider`). Name it per application : two applications served from one origin would otherwise share them.
 * @param {string}          [props.initialLang]                 - Language resolved on the server (a cookie, a header), so the first render agrees with the client.
 * @param {Array}           [props.languages]                   - Available languages.
 * @param {Object}          [props.locale]                      - The i18n dictionary, handed to the `LocaleProvider`.
 * @param {Array}           [props.navigation]                  - Navigation tree, handed to the `NavigationProvider`.
 * @param {boolean}         [props.navigationExclusive=false]   - One group of the menu open at a time on each level (`NavigationProvider`'s `exclusive`). Off by default.
 * @param {boolean|Object}  [props.navigationPendingIndicator=false] - Every link of the menu trades its icon for an indicator while its navigation is pending : `true`, or `LinkPending`'s props. Off by default.
 * @param {string}          [props.navigationMode='auto']       - Navigation display mode.
 * @param {string}          [props.navigationStorageKey]        - Where the navigation state is persisted. Name it per application : two applications served from one origin would otherwise share it.
 * @param {'user'|'always'|'never'} [props.reducedMotion='user'] - How the `motion` animations treat reduced motion (`MotionConfig`) : `'user'` follows the reader's setting, `'always'` reduces for everyone, `'never'` ignores the setting.
 * @param {Object}          [props.splashScreen]                - Props of {@link module:display/SplashScreen}. Omitted, no splash overlay is rendered.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <ApplicationProviders
 *     config               = { config }
 *     initialLang          = { initialLang }
 *     languages            = { languages }
 *     locale               = { locale }
 *     navigation           = { navigation }
 *     navigationStorageKey = "my-app:nav:v1"
 *     splashScreen         = { splashScreen }
 * >
 *     { children }
 * </ApplicationProviders>
 * ```
 */

import { Fragment , useEffect , useState } from 'react' ;

import { AnimatePresence , MotionConfig , motion } from 'motion/react' ;

import ApplicationProvider from '../contexts/application/provider' ;
import ConfigProvider      from '../contexts/config/provider' ;
import DisplayProvider     from '../contexts/display/provider' ;
import FeedbackProvider    from '../contexts/feedback/provider' ;
import FullScreenProvider  from '../contexts/fullscreen/provider' ;
import LangProvider        from '../contexts/lang/provider' ;
import LoadingProvider     from '../contexts/loading/provider' ;
import LocaleProvider      from '../contexts/locale/provider' ;
import NavigationProvider  from '../contexts/navigation/provider' ;
import SelectProvider      from '../contexts/select/provider' ;
import ThemeProvider       from '../contexts/themes/provider' ;
import ToastProvider       from '../contexts/toasts/provider' ;

import CalmMotion  from '../contexts/display/CalmMotion' ;
import keepDisplay from '../contexts/display/keepDisplay' ;

import SplashScreen from './SplashScreen' ;

import useVersionCheck from '../hooks/useVersionCheck' ;

const ApplicationProviders = (
{
    children ,
    config ,
    display = false ,
    feedbackStorageKey ,
    fullscreenLockEscape = false ,
    fullscreenStorageKey ,
    initialLang ,
    languages ,
    locale ,
    navigation ,
    navigationExclusive = false ,
    navigationPendingIndicator = false ,
    navigationMode = 'auto' ,
    navigationStorageKey ,
    reducedMotion = 'user' ,
    splashScreen ,
} ) =>
{
    const { defaultLang , version , versionCheck } = config ?? {} ;

    const [ ready , setReady ] = useState( false ) ;

    useVersionCheck( version , keepDisplay( versionCheck , display ) ) ;

    const Display = display ? DisplayProvider : Fragment ;

    useEffect( () =>
    {
        setReady( true ) ;
    }
    , [] ) ;

    return (
    <MotionConfig reducedMotion={ reducedMotion }>
        <ConfigProvider init={ config } >
            <LangProvider defaultLang={ defaultLang } initialLang={ initialLang } languages={ languages }>
                <LocaleProvider i18n={ locale } defaultLang={ initialLang }>
                    { /* Under the languages : a screen reader is told what it is. */ }
                    { splashScreen && (
                        <AnimatePresence>
                            { !ready && (
                                <motion.div
                                    key        = "splash"
                                    className  = "fixed inset-0 z-50 bg-base-100 pointer-events-none"
                                    initial    = { { opacity : 0 } }
                                    animate    = { { opacity : 1 } }
                                    exit       = { { opacity : 0 } }
                                    transition = { { duration : 0.4 , delay : 0.3 } }
                                >
                                    <SplashScreen { ...splashScreen } />
                                </motion.div>
                            ) }
                        </AnimatePresence>
                    ) }

                    <ThemeProvider>
                        <Display { ...( display || undefined ) }>
                            <CalmMotion reducedMotion={ reducedMotion }>
                                <ApplicationProvider>
                                    <FullScreenProvider lockEscape={ fullscreenLockEscape } storageKey={ fullscreenStorageKey }>
                                        <NavigationProvider
                                            defaultNavigation = { navigation }
                                            exclusive         = { navigationExclusive }
                                            pendingIndicator  = { navigationPendingIndicator }
                                            defaultMode       = { navigationMode }
                                            storageKey        = { navigationStorageKey }
                                        >
                                            <LoadingProvider>
                                                <ToastProvider>
                                                    <FeedbackProvider storageKey={ feedbackStorageKey }>
                                                        <SelectProvider>
                                                            { children }
                                                        </SelectProvider>
                                                    </FeedbackProvider>
                                                </ToastProvider>
                                            </LoadingProvider>
                                        </NavigationProvider>
                                    </FullScreenProvider>
                                </ApplicationProvider>
                            </CalmMotion>
                        </Display>
                    </ThemeProvider>
                </LocaleProvider>
            </LangProvider>
        </ConfigProvider>
    </MotionConfig>
    ) ;
} ;

ApplicationProviders.displayName = 'ApplicationProviders' ;

export default ApplicationProviders ;
