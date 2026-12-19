/**
 * The media query of a reader who asked the system for less motion.
 * @type {string}
 */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)' ;

/**
 * Tells, at the moment it is called, whether the reader asked the system for
 * less motion. `false` outside a browser.
 *
 * For a decision taken while acting — the replay of a drawing, the end of a
 * gesture. A render reads {@link module:themes/hooks/usePrefersReducedMotion}
 * instead, which agrees with the server at hydration and follows a change.
 *
 * @module themes/helpers/prefersReducedMotion
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * const play = () =>
 * {
 *     if ( prefersReducedMotion() )
 *     {
 *         showLastFrame() ;
 *         return ;
 *     }
 *     animate() ;
 * } ;
 * ```
 */
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.( REDUCED_MOTION_QUERY ).matches === true ;

export default prefersReducedMotion ;
