/**
 * The breakpoint a layout waits for once the texts are bigger.
 *
 * @module themes/helpers/scaleBreakpoint
 */

import { breakpoints , breakpointsKeys } from '../enums/breakpoints' ;

/**
 * The first breakpoint that leaves as much room as `key` does at 100 % : with texts twice as big, a
 * screen of 1536 px holds what one of 768 px held.
 *
 * Past the widest one it is the widest : a layout of a large screen is never out of reach.
 *
 * @param {import('../enums/breakpoints').BreakpointKey} key - The breakpoint at 100 %. Anything else is given back.
 * @param {number} [scale=1] - How much bigger the texts are, `useDisplay().scale`.
 * @returns {import('../enums/breakpoints').BreakpointKey}
 *
 * @example
 * ```js
 * scaleBreakpoint( 'md' ) ;       // 'md'
 * scaleBreakpoint( 'md' , 1.5 ) ; // 'xl'
 * scaleBreakpoint( 'md' , 2 ) ;   // '2xl'
 * ```
 */
const scaleBreakpoint = ( key , scale = 1 ) =>
{
    const width = Number.parseFloat( breakpoints[ key ] ) ;

    if ( !( width > 0 ) || !( scale > 1 ) )
    {
        return key ;
    }

    return breakpointsKeys.find( name => Number.parseFloat( breakpoints[ name ] ) >= width * scale ) ?? breakpointsKeys.at( -1 ) ;
} ;

export default scaleBreakpoint ;
