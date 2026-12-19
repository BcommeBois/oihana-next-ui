'use client' ;

import { useMedia } from 'react-use' ;

import { REDUCED_MOTION_QUERY } from '../helpers/prefersReducedMotion' ;

/**
 * Tells whether the reader asked the system for less motion
 * (`prefers-reduced-motion: reduce`), and follows a change of the setting.
 *
 * Every animation of the library that is not drawn by `motion` reads it : the
 * charts, `BarList`'s reveal, `StaggerList`, `SwipeableListItem`. Those drawn
 * by `motion` follow the same setting through the `MotionConfig` of
 * `ApplicationProviders`.
 *
 * `false` on the server and at hydration, then the browser's answer : no
 * mismatch. Unlike `motion`'s own `useReducedMotion`, which reads the browser
 * at the first render and never again.
 *
 * @module themes/hooks/usePrefersReducedMotion
 *
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * const reduce = usePrefersReducedMotion() ;
 * <Chart animate={ animate && !reduce } />
 * ```
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
 */
const usePrefersReducedMotion = () => useMedia( REDUCED_MOTION_QUERY , false ) ;

export default usePrefersReducedMotion ;
