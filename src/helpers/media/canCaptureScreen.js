/**
 * Whether this browser can take a picture of the screen for the page : the tab, a window
 * or the whole screen, chosen by the reader. It asks nothing.
 *
 * `true` on a computer, and on an iPhone or an iPad since iOS 27 ; `false` on Android,
 * without HTTPS (`localhost` aside) and on the server.
 *
 * ⚠️ `false` too in Chrome and Edge on a site that sends
 * `Permissions-Policy: display-capture=()` ; Safari and Firefox do not read that header.
 * No browser says beforehand whether the reader will accept.
 *
 * In the render of a component, take `supported` of
 * {@link module:hooks/useScreenCapture} : the server and the browser then agree.
 *
 * @module helpers/media/canCaptureScreen
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * if ( canCaptureScreen() )
 * {
 *     menu.push( 'capture' ) ;
 * }
 * ```
 */
const canCaptureScreen = () =>
    globalThis.isSecureContext === true
    && typeof globalThis.navigator?.mediaDevices?.getDisplayMedia === 'function'
    && globalThis.document?.featurePolicy?.allowsFeature?.( 'display-capture' ) !== false ;

export default canCaptureScreen ;
