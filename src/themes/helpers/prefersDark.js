const QUERY = '(prefers-color-scheme: dark)' ;

/**
 * Whether the system asks for a dark theme right now, for an effect or an event handler. In a render, use `usePrefersDark`.
 *
 * @module themes/helpers/prefersDark
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * const dark = prefersDark() ;
 * ```
 */
const prefersDark = () => typeof window !== 'undefined' && !!window.matchMedia?.( QUERY ).matches ;

export default prefersDark ;
