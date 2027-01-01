import { useMedia } from 'react-use' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import breakpoints from '../enums/breakpoints' ;

/**
 * React hook to detect if viewport matches a breakpoint.
 *
 * @param {'sm' | 'md' | 'lg' | 'xl' | '2xl'} breakpointKey - The breakpoint to match.
 * @param {Object} [options]
 * @param {boolean} [options.scaled=false] - Count the room left once the reader has enlarged the texts of the page : `md` is 768 px at 100 %, 1536 at 200. Without it, the width of the screen alone, as the classes `md:` read it.
 * @returns {boolean} True if viewport width >= breakpoint.
 *
 * @example
 * ```js
 * const isDesktop = useBreakpoint( 'lg' ) ;
 * const isMobile  = !useBreakpoint( 'md' ) ;
 *
 * return isDesktop ? <DesktopNav /> : <MobileNav /> ;
 * ```
 *
 * @example
 * ```js
 * const isSm = useBreakpoint( 'sm' ) ;  // >= 640px
 * const isMd = useBreakpoint( 'md' ) ;  // >= 768px
 * const isLg = useBreakpoint( 'lg' ) ;  // >= 1024px
 * const isXl = useBreakpoint( 'xl' ) ;  // >= 1280px
 * ```
 */
const useBreakpoint = ( breakpointKey , { scaled = false } = {} ) =>
{
    const { scale } = useDisplay() ;

    const breakpointValue = breakpoints[ breakpointKey ] ;

    if ( process.env.NODE_ENV === 'development' && !breakpointValue )
    {
        console.warn( `useBreakpoint: unknown breakpoint "${ breakpointKey }"` ) ;
    }

    const width = scaled && scale !== 1 && breakpointValue ? `${ Number.parseFloat( breakpointValue ) * scale }px` : breakpointValue ?? '0px' ;

    return useMedia( `(min-width: ${ width })` , false ) ;
} ;

export default useBreakpoint ;