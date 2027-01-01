import useBreakpoint from './useBreakpoint' ;

import
{
    SM ,
    MD ,
    LG ,
    XL ,
    XXL ,
}
from '../enums/breakpoints' ;

/**
 * React hook that returns all breakpoint states.
 *
 * @param {Object} [options] - The options of `useBreakpoint` : `{ scaled : true }` counts the size of the texts.
 * @returns {{ sm: boolean , md: boolean , lg: boolean , xl: boolean , '2xl': boolean }}
 *
 * @example
 * ```js
 * import useBreakpoints , { LG , XXL } from 'oihana-next-ui/themes/hooks/useBreakpoints' ;
 *
 * const breakpoints = useBreakpoints() ;
 * const { sm , md , lg , xl , [ XXL ]: xxl } = breakpoints ;
 *
 * console.log( { sm , md , lg , xl , xxl } ) ;
 * // { sm: true , md: true , lg: true , xl: false , xxl: false }
 * ```
 *
 * @example
 * ```jsx
 * const { md , lg } = useBreakpoints() ;
 *
 * if ( lg ) return <DesktopLayout /> ;
 * if ( md ) return <TabletLayout /> ;
 * return <MobileLayout /> ;
 * ```
 */
const useBreakpoints = ( options ) =>
{
    const sm  = useBreakpoint( SM  , options ) ;
    const md  = useBreakpoint( MD  , options ) ;
    const lg  = useBreakpoint( LG  , options ) ;
    const xl  = useBreakpoint( XL  , options ) ;
    const xxl = useBreakpoint( XXL , options ) ;

    return {
        [ SM  ] : sm ,
        [ MD  ] : md ,
        [ LG  ] : lg ,
        [ XL  ] : xl ,
        [ XXL ] : xxl
    } ;
} ;

export default useBreakpoints ;

export { SM , MD , LG , XL , XXL } from '../enums/breakpoints' ;