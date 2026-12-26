'use client' ;

import { useEffect , useRef , useState , useSyncExternalStore } from 'react' ;

import readStorage      from '../../helpers/storage/readStorage' ;
import subscribeStorage from '../../helpers/storage/subscribeStorage' ;
import writeStorage     from '../../helpers/storage/writeStorage' ;

import FullscreenContext from './context' ;

const NEVER_CHANGES = () => () => {} ;

/** The server knows neither the browser nor what the device keeps. */
const NOTHING_STORED = () => null ;
const UNKNOWN        = () => false ;

const canLock = () => typeof navigator.keyboard?.lock === 'function' ;

/**
 * Provides fullscreen context with toggle functionality.
 *
 * The state is derived from `document.fullscreenElement` rather than held
 * beside it, so leaving fullscreen by any route — the Escape key included —
 * reports itself.
 *
 * 🔑 **`lockEscape` keeps the Escape key for the application.** In its full
 * screen a browser takes Escape for itself and leaves full screen before the
 * page sees the key — a dialog, a drawer or a viewer that Escape should close
 * never gets it. With the Keyboard Lock API (`navigator.keyboard.lock`, Chrome
 * and Edge) the key is handed to the page instead, and full screen is left
 * through the button, or by **holding Escape for about two seconds**, a way
 * out the browser keeps and announces itself. Off by default : an application
 * that locks the key owes its users that explanation. Where the API does not
 * exist (Firefox, Safari) nothing changes, and `escapeLocked` says so.
 *
 * The reader may choose : `setLockEscape` keeps the choice on the device, and it
 * wins over the prop. {@link module:components/checkboxes/EscapeLockToggle} is a
 * switch ready for the settings of an application.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components.
 * @param {boolean} [props.lockEscape=false] - Keep Escape for the page while in full screen, where the browser allows it. What the reader chose on this device wins.
 * @param {string} [props.storageKey='fullscreen'] - The prefix of the stored key. Name it per application : two applications served from one origin would otherwise share it.
 *
 * @returns {React.ReactElement} The provider component.
 *
 * @example
 * ```jsx
 * // In layout.js
 * import FullscreenProvider from 'oihana-next-ui/contexts/fullscreen/provider' ;
 *
 * <FullscreenProvider lockEscape>
 *     { children }
 * </FullscreenProvider>
 * ```
 *
 * @example
 * ```jsx
 * // Usage in component
 * import useFullscreen from 'oihana-next-ui/contexts/fullscreen/useFullscreen' ;
 *
 * const { escapeLocked , isFullscreen , toggleFullscreen } = useFullscreen() ;
 *
 * <button onClick={ toggleFullscreen }>
 *     { isFullscreen ? 'Exit' : 'Enter' } Fullscreen
 * </button>
 * ```
 */
const FullscreenProvider = ( { children , lockEscape : defaultLockEscape = false , storageKey = 'fullscreen' } ) =>
{
    const key = `${ storageKey }:lock-escape` ;

    const canLockEscape = useSyncExternalStore( NEVER_CHANGES , canLock , UNKNOWN ) ;
    const stored        = useSyncExternalStore( subscribeStorage , () => readStorage( key ) , NOTHING_STORED ) ;

    const lockEscape = typeof stored === 'boolean' ? stored : defaultLockEscape ;

    const ref = useRef( null ) ;

    const [ isFullscreen , setIsFullscreen ] = useState( false ) ;
    const [ escapeLocked , setEscapeLocked ] = useState( false ) ;

    // The request goes out in the click itself : the Fullscreen API grants it
    // only while the user gesture is still active.
    const toggleFullscreen = () =>
    {
        if ( document.fullscreenElement )
        {
            document.exitFullscreen().catch( () => {} ) ;
            return ;
        }

        const element = ref.current ;

        // iOS Safari has no element fullscreen at all.
        if ( !element?.requestFullscreen )
        {
            return ;
        }

        // A refusal leaves the state alone — no change event, nothing to undo.
        element.requestFullscreen().catch( () => {} ) ;
    } ;

    // The lock lives exactly as long as the full screen : the API only works
    // inside one, and the browser drops it on its own when full screen ends.
    useEffect( () =>
    {
        if ( !canLockEscape || !isFullscreen || !lockEscape )
        {
            return undefined ;
        }

        const { keyboard } = navigator ;

        let current = true ;

        keyboard.lock( [ 'Escape' ] ).then( () => { if ( current ) { setEscapeLocked( true ) ; } } , () => {} ) ;

        return () =>
        {
            current = false ;
            keyboard.unlock?.() ;
            setEscapeLocked( false ) ;
        } ;
    }
    , [ canLockEscape , isFullscreen , lockEscape ] ) ;

    const onFullscreenChange = () => setIsFullscreen( document.fullscreenElement === ref.current ) ;

    const setLockEscape = next => writeStorage( key , !!next , { cookie : false } ) ;

    return (
        <div
            className          = "flex flex-col grow min-h-screen w-full min-w-0 overflow-y-auto"
            onFullscreenChange = { onFullscreenChange }
            ref                = { ref }
        >
            <FullscreenContext value={ { canLockEscape , escapeLocked , isFullscreen , lockEscape , setLockEscape , toggleFullscreen } }>
                { children }
            </FullscreenContext>
        </div>
    ) ;
} ;

export default FullscreenProvider ;
