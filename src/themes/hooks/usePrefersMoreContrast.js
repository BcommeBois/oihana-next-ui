import { useSyncExternalStore } from 'react' ;

import prefersMoreContrast , { MORE_CONTRAST_QUERY } from '../helpers/prefersMoreContrast' ;

const subscribe = callback =>
{
    const query = window.matchMedia?.( MORE_CONTRAST_QUERY ) ;

    query?.addEventListener( 'change' , callback ) ;

    return () => query?.removeEventListener( 'change' , callback ) ;
} ;

const getServerSnapshot = () => false ;

/**
 * Whether the device asks for more contrast, and follows it. `false` on the server and while
 * React hydrates.
 *
 * For the contrast of the page, which the reader may also choose, read `isContrasted` of
 * `useDisplay`.
 *
 * @module themes/hooks/usePrefersMoreContrast
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * const prefersMoreContrast = usePrefersMoreContrast() ;
 * ```
 */
const usePrefersMoreContrast = () => useSyncExternalStore( subscribe , prefersMoreContrast , getServerSnapshot ) ;

export default usePrefersMoreContrast ;
