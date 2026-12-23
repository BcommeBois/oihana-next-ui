/**
 * @type {RegExp}
 */
const APPLE = /mac|iphone|ipad|ipod/i ;

/**
 * Whether the keyboard has a ⌘ key where the others have Ctrl. `false` on a server.
 *
 * @module helpers/keyboard/isApplePlatform
 *
 * @param {string} [platform] - The one of the browser by default.
 * @returns {boolean}
 *
 * @example
 * ```js
 * <Kbd keys={ [ isApplePlatform() ? '⌘' : 'Ctrl' , 'K' ] } />
 * ```
 */
const isApplePlatform = ( platform = globalThis.navigator?.userAgentData?.platform || globalThis.navigator?.platform ) => APPLE.test( platform ?? '' ) ;

export default isApplePlatform ;
