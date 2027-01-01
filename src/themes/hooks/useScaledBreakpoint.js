'use client' ;

/**
 * The breakpoint to read in place of another, for the size of the texts of the page.
 *
 * For a component whose classes go by breakpoint (`md:flex-row`) : the classes stay whole, and the
 * choice among them changes. For a width read in JavaScript alone, see the option `scaled` of
 * {@link module:themes/hooks/useBreakpoint}.
 *
 * @module themes/hooks/useScaledBreakpoint
 *
 * @param {import('../enums/breakpoints').BreakpointKey} key - The breakpoint at 100 %. Anything else is given back.
 * @returns {import('../enums/breakpoints').BreakpointKey} The same at 100 %, or without a `display` provider.
 *
 * @example
 * ```jsx
 * const ROW = { md : 'md:flex-row' , lg : 'lg:flex-row' , xl : 'xl:flex-row' , '2xl' : '2xl:flex-row' } ;
 *
 * <div className={ cn( 'flex flex-col' , ROW[ useScaledBreakpoint( 'md' ) ] ) } />
 * ```
 */

import useDisplay from '../../contexts/display/useDisplay' ;

import scaleBreakpoint from '../helpers/scaleBreakpoint' ;

const useScaledBreakpoint = key => scaleBreakpoint( key , useDisplay().scale ) ;

export default useScaledBreakpoint ;
