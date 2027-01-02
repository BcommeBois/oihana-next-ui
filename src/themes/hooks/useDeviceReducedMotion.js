import { useSyncExternalStore } from 'react' ;

import { REDUCED_MOTION_QUERY , deviceReducesMotion } from '../helpers/prefersReducedMotion' ;

const subscribe = callback =>
{
    const query = typeof window === 'undefined' ? null : window.matchMedia?.( REDUCED_MOTION_QUERY ) ;

    query?.addEventListener( 'change' , callback ) ;

    return () => query?.removeEventListener( 'change' , callback ) ;
} ;

const getServerSnapshot = () => false ;

/**
 * Whether the device asks for less motion, and follows it. `false` on the server and while
 * React hydrates.
 *
 * To animate something, read {@link module:themes/hooks/usePrefersReducedMotion} : it knows the
 * choice made in the application too.
 *
 * @module themes/hooks/useDeviceReducedMotion
 *
 * @returns {boolean}
 */
const useDeviceReducedMotion = () => useSyncExternalStore( subscribe , deviceReducesMotion , getServerSnapshot ) ;

export default useDeviceReducedMotion ;
