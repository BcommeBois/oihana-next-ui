'use client' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import useDeviceReducedMotion from './useDeviceReducedMotion' ;

/**
 * Tells whether the reader asked for less motion, the system
 * (`prefers-reduced-motion: reduce`) or the application (`isCalm` of
 * `useDisplay`), and follows a change of either.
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
const usePrefersReducedMotion = () =>
{
    const byDevice = useDeviceReducedMotion() ;

    return useDisplay().isCalm || byDevice ;
} ;

export default usePrefersReducedMotion ;
