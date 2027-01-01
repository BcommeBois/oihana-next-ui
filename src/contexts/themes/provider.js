'use client' ;

import { useEffect , useRef , useState , useSyncExternalStore } from 'react' ;

import applyTheme    from './applyTheme' ;
import useThemeColor from './useThemeColor';

import extractThemeColorsFromDOM from '../../themes/helpers/extractThemeColorsFromDom' ;
import systemPrefersDark         from '../../themes/helpers/prefersDark' ;
import readStorage               from '../../helpers/storage/readStorage' ;
import removeStorage             from '../../helpers/storage/removeStorage' ;
import subscribeStorage          from '../../helpers/storage/subscribeStorage' ;
import writeStorage              from '../../helpers/storage/writeStorage' ;
import useConfig                 from '../config/useConfig' ;
import usePrefersDark            from '../../themes/hooks/usePrefersDark';

import ThemesContext from './context' ;

/**
 * Light theme identifier.
 * @type {string}
 */
export const LIGHT = 'light' ;

/**
 * Dark theme identifier.
 * @type {string}
 */
export const DARK = 'dark' ;

/**
 * The choice of following the system.
 * @type {string}
 */
export const SYSTEM = 'system' ;

/**
 * Checks that the `theme-dark:` CSS custom variant is registered.
 *
 * Creates a temporary DOM element with `theme-dark:hidden` inside a
 * `[data-dark="true"]` container and verifies that `display: none` applies.
 *
 * Logs a warning in development if the variant is missing.
 *
 * @returns {void}
 */
const checkThemeDarkVariant = () =>
{
    const container = document.createElement( 'div' ) ;

    container.setAttribute( 'data-dark' , 'true' ) ;
    container.style.position = 'absolute' ;
    container.style.opacity  = '0' ;
    container.style.pointerEvents = 'none' ;

    const probe = document.createElement( 'div' ) ;
    probe.className = 'theme-dark:hidden' ;
    container.appendChild( probe ) ;

    document.body.appendChild( container ) ;

    const display = getComputedStyle( probe ).display ;

    document.body.removeChild( container ) ;

    if ( display !== 'none' )
    {
        console.warn(
            '[ThemesProvider] The CSS custom variant `theme-dark:` is not active.\n' +
            'Add the following to your global stylesheet:\n\n' +
            '  @custom-variant theme-dark (&:is([data-dark="true"] *));\n'
        ) ;
    }
} ;

/**
 * @typedef {Object} ThemeColors
 * @property {string} [primary] - Primary color in hex.
 * @property {string} [secondary] - Secondary color in hex.
 * @property {string} [accent] - Accent color in hex.
 * @property {string} [neutral] - Neutral color in hex.
 * @property {string} [base-100] - Base 100 color in hex.
 * @property {string} [base-200] - Base 200 color in hex.
 * @property {string} [base-300] - Base 300 color in hex.
 * @property {string} [base-content] - Base content color in hex.
 */

/**
 * @typedef {Object} ThemeContextValue
 * @property {ThemeColors} colors - Extracted theme colors from CSS variables.
 * @property {boolean} isDark - Whether dark mode is active.
 * @property {( theme: 'light'|'dark'|'system' ) => void} setTheme - Chooses a theme. `'system'` forgets the choice.
 * @property {'light'|'dark'|'system'} theme - What is chosen : `'system'` while nothing is.
 * @property {() => void} toggleIsDark - Function to toggle dark mode.
 */

/**
 * Provides theme context with dark mode toggle and color extraction.
 *
 * Manages two HTML attributes on the target element:
 * - `data-theme` — the DaisyUI theme name (e.g. `'light'`, `'dark'`).
 * - `data-dark`  — `'true'` | `'false'`, used for flash-free CSS-only dark mode switching.
 *
 * While no theme is chosen, the page follows the system, even when it changes with the page open.
 * A theme chosen in another tab is followed too.
 *
 * The `data-dark` attribute is set both here (on a change) and in the inline blocking script
 * (`oihana-next-ui/contexts/themes/getThemeScript`) to guarantee the correct value **before first paint**.
 *
 * Components like `ThemedImage` rely on the Tailwind `theme-dark:` variant to swap
 * light/dark assets without any hydration flash.
 *
 * **Prerequisites:**
 *
 * 1. A custom variant must be declared in the global stylesheet:
 *    ```css
 *    @custom-variant theme-dark (&:is([data-dark="true"] *));
 *    ```
 *
 * 2. The inline blocking script (`oihana-next-ui/contexts/themes/getThemeScript`) must set both
 *    `data-theme` and `data-dark` on `<html>` before first paint.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components.
 * @param {string} [props.attribute='data-theme'] - HTML attribute for the DaisyUI theme name.
 * @param {string} [props.storageKey='theme'] - LocalStorage key for dark mode persistence. Give the same one to `getThemeScript`.
 * @param {boolean} [props.syncThemeColor=true] - Whether to sync the PWA `<meta name="theme-color">`.
 * @param {string} [props.themeColorKey='base-100'] - Theme color key used for the status bar (e.g. 'base-100', 'primary', 'neutral').
 * @param {string} [props.tag='html'] - CSS selector for the target element receiving theme attributes.
 *
 * @returns {React.ReactElement} The provider component.
 *
 * @example
 * ```jsx
 * // In layout.js
 * import { ThemesProvider } from '@/contexts/themes' ;
 *
 * export default function RootLayout( { children } )
 * {
 *     return (
 *         <html lang="fr">
 *             <body>
 *                 <ThemesProvider>
 *                     { children }
 *                 </ThemesProvider>
 *             </body>
 *         </html>
 *     ) ;
 * }
 * ```
 *
 * @example
 * ```jsx
 * // Custom configuration
 * <ThemesProvider
 *     attribute     = "data-mode"
 *     storageKey    = "app-theme"
 *     themeColorKey = "primary"
 *     syncThemeColor = { true }
 *     tag           = "body"
 * >
 *     { children }
 * </ThemesProvider>
 * ```
 *
 * @see {@link script} — Inline blocking script setting `data-theme` and `data-dark`.
 * @see {@link ThemedImage} — Uses `theme-dark:` variant for flash-free image switching.
 */
const ThemesProvider =
( {
     children ,
     attribute = 'data-theme' ,
     storageKey = 'theme' ,
     syncThemeColor = true ,
     themeColorKey  = 'base-100' ,
     tag = 'html'
} ) =>
{
    const { light = LIGHT , dark = DARK } = useConfig() ?? {} ;

    const [ colors , setColors ] = useState( {} ) ;

    // The stored theme is read through the store rather than held beside it :
    // the server is told `null` and the browser is read once React is
    // hydrating, so the first client render agrees with the server markup.
    const isDark = useSyncExternalStore
    (
        subscribeStorage ,
        () => readStorage( storageKey ) ,
        () => null
    ) ;

    const prefersDark    = usePrefersDark() ;
    const resolvedIsDark = isDark ?? prefersDark ?? false ;

    const theme = isDark === null ? SYSTEM : isDark ? DARK : LIGHT ;

    const setTheme = next =>
    {
        if ( next === SYSTEM )
        {
            removeStorage( storageKey ) ;
        }
        else if ( next === LIGHT || next === DARK )
        {
            // No cookie : nothing reads one server-side today, and one would be
            // sent with every request to the domain.
            writeStorage( storageKey , next === DARK , { cookie : false } ) ;
        }
        else
        {
            return ;
        }

        applyTheme( { attribute , dark , isDark : next === SYSTEM ? systemPrefersDark() : next === DARK , light , tag } ) ;
    } ;

    const toggleIsDark = () => setTheme( resolvedIsDark ? LIGHT : DARK ) ;

    useEffect( () =>
    {
        if ( process.env.NODE_ENV === 'development' )
        {
            checkThemeDarkVariant() ;
        }
    }
    , [] ) ;

    const shown = useRef( null ) ;

    useEffect( () =>
    {
        // The first render of a hydration says light, whatever the page shows : the next one is right.
        if ( resolvedIsDark !== ( readStorage( storageKey ) ?? systemPrefersDark() ) )
        {
            return ;
        }

        // The page as it opens belongs to the startup script : only a change is written.
        if ( shown.current !== null && shown.current !== resolvedIsDark )
        {
            applyTheme( { attribute , dark , isDark : resolvedIsDark , light , tag } ) ;
        }

        shown.current = resolvedIsDark ;

        setColors( extractThemeColorsFromDOM() ) ;
    }
    , [ attribute , dark , light , resolvedIsDark , storageKey , tag ] ) ;

    // The contrast changes the colours without changing the theme. `DisplayProvider` is under this one : what it writes on the page is heard.
    useEffect( () =>
    {
        if ( typeof MutationObserver === 'undefined' )
        {
            return ;
        }

        const observer = new MutationObserver( () => setColors( extractThemeColorsFromDOM() ) ) ;

        observer.observe( document.documentElement , { attributeFilter : [ 'data-display-contrast' ] , attributes : true } ) ;

        return () => observer.disconnect() ;
    }
    , [] ) ;

    useThemeColor( colors[ themeColorKey ] ?? 'base-100' , syncThemeColor ) ;

    return (
        <ThemesContext value={ { colors , isDark: resolvedIsDark , setTheme , theme , toggleIsDark } }>
            { children }
        </ThemesContext>
    ) ;
} ;

export default ThemesProvider ;