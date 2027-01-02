import isPlainObject from 'vegas-js-core/src/isPlainObject' ;

/** The keys of a responsive value and the breakpoint each waits for, widest first. */
const STEPS = [ [ 'xxl' , '2xl' ] , [ 'xl' , 'xl' ] , [ 'lg' , 'lg' ] , [ 'md' , 'md' ] , [ 'sm' , 'sm' ] ] ;

/**
 * The value that holds on the current screen.
 *
 * @module themes/helpers/resolveByBreakpoint
 *
 * @param {*|Object} value - A value, or one by width : `{ xs : 'agenda' , md : 'week' }`.
 * @param {Object} [matches] - The breakpoints reached, as `useBreakpoints` gives them.
 * @returns {*} The value of the widest breakpoint reached, `xs` under them all.
 *
 * @example
 * ```js
 * resolveByBreakpoint( { xs : 'agenda' , md : 'week' } , { sm : true , md : true } ) ; // 'week'
 * resolveByBreakpoint( 'month' , { md : true } ) ; // 'month'
 * ```
 */
const resolveByBreakpoint = ( value , matches = {} ) =>
{
    if ( !isPlainObject( value ) )
    {
        return value ;
    }

    const step = STEPS.find( ( [ key , breakpoint ] ) => matches[ breakpoint ] && value[ key ] ) ;

    return value[ step?.[ 0 ] ?? 'xs' ] ;
} ;

export default resolveByBreakpoint ;
