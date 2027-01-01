/**
 * The media query of a device set to more contrast.
 * @type {string}
 */
export const MORE_CONTRAST_QUERY = '(prefers-contrast: more)' ;

/**
 * Whether the system asks for more contrast right now, for an effect or an event handler. In a render, use `usePrefersMoreContrast`.
 *
 * @module themes/helpers/prefersMoreContrast
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * const contrasted = prefersMoreContrast() ;
 * ```
 */
const prefersMoreContrast = () => typeof window !== 'undefined' && !!window.matchMedia?.( MORE_CONTRAST_QUERY ).matches ;

export default prefersMoreContrast ;
