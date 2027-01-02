import resolveByBreakpoint from '../../../themes/helpers/resolveByBreakpoint' ;

/** From the bottom of the screen. @type {string} */
export const BOTTOM = 'bottom' ;

/** From the start edge. @type {string} */
export const START = 'start' ;

/** From the end edge. @type {string} */
export const END = 'end' ;

const PLACEMENTS = [ BOTTOM , START , END ] ;

/**
 * The side a list comes from on the current screen.
 *
 * @module components/tabs/helpers/resolvePlacement
 *
 * @param {string|Object} placement - A side, or one by width : `{ xs : 'bottom' , md : 'end' }`.
 * @param {Object} [matches] - The breakpoints reached, as `useBreakpoints` gives them.
 * @returns {'bottom'|'start'|'end'} `bottom` for a side it does not know.
 *
 * @example
 * ```js
 * resolvePlacement( { xs : 'bottom' , md : 'end' } , { sm : true , md : true } ) ; // 'end'
 * ```
 */
const resolvePlacement = ( placement , matches = {} ) =>
{
    const side = resolveByBreakpoint( placement , matches ) ;

    return PLACEMENTS.includes( side ) ? side : BOTTOM ;
} ;

export default resolvePlacement ;
