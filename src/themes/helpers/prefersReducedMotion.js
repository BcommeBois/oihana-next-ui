import { LESS_MOTION , MOTION_ATTRIBUTE } from '../../contexts/display/motion' ;

/**
 * The media query of a reader who asked the system for less motion.
 * @type {string}
 */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)' ;

/**
 * Whether the device asks for less motion right now. `false` outside a browser.
 * @returns {boolean}
 */
export const deviceReducesMotion = () => typeof window !== 'undefined' && window.matchMedia?.( REDUCED_MOTION_QUERY ).matches === true ;

/** Whether the reader chose it in the application : `DisplayProvider` writes it on the page. */
const pageReducesMotion = () => typeof document !== 'undefined' && document.documentElement?.getAttribute?.( MOTION_ATTRIBUTE ) === LESS_MOTION ;

/**
 * Tells, at the moment it is called, whether the reader asked for less motion,
 * the system or the application. `false` outside a browser.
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
const prefersReducedMotion = () => deviceReducesMotion() || pageReducesMotion() ;

export default prefersReducedMotion ;
