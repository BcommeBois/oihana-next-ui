import isPlainObject from 'vegas-js-core/src/isPlainObject' ;

/** From the bottom of the screen. @type {string} */
export const BOTTOM = 'bottom' ;

/** From the start edge. @type {string} */
export const START = 'start' ;

/** From the end edge. @type {string} */
export const END = 'end' ;

const PLACEMENTS = [ BOTTOM , START , END ] ;

/** The keys of a responsive value and the breakpoint each waits for, widest first. */
const STEPS = [ [ 'xxl' , '2xl' ] , [ 'xl' , 'xl' ] , [ 'lg' , 'lg' ] , [ 'md' , 'md' ] , [ 'sm' , 'sm' ] ] ;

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
    const step = isPlainObject( placement )
        ? STEPS.find( ( [ key , breakpoint ] ) => matches[ breakpoint ] && placement[ key ] )?.[ 0 ] ?? 'xs'
        : null ;

    const side = step ? placement[ step ] : placement ;

    return PLACEMENTS.includes( side ) ? side : BOTTOM ;
} ;

export default resolvePlacement ;
