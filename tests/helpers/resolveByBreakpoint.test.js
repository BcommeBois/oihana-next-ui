import { describe , expect , test } from 'bun:test' ;

import resolveByBreakpoint from '../../src/themes/helpers/resolveByBreakpoint' ;

const VIEWS = { xs : 'agenda' , md : 'week' , xxl : 'month' } ;

describe( 'resolveByBreakpoint' , () =>
{
    test( 'gives a plain value as it is' , () =>
    {
        expect( resolveByBreakpoint( 'day' , { md : true } ) ).toBe( 'day' ) ;
        expect( resolveByBreakpoint( undefined ) ).toBeUndefined() ;
    } ) ;

    test( 'gives the one of the widest breakpoint reached' , () =>
    {
        expect( resolveByBreakpoint( VIEWS ) ).toBe( 'agenda' ) ;
        expect( resolveByBreakpoint( VIEWS , { sm : true } ) ).toBe( 'agenda' ) ;
        expect( resolveByBreakpoint( VIEWS , { sm : true , md : true , lg : true } ) ).toBe( 'week' ) ;
        expect( resolveByBreakpoint( VIEWS , { md : true , '2xl' : true } ) ).toBe( 'month' ) ;
    } ) ;
} ) ;
