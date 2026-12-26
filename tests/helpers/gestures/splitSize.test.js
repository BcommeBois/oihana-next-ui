import { describe , expect , test } from 'bun:test' ;

import splitSize from '../../../src/helpers/gestures/splitSize' ;

describe( 'splitSize' , () =>
{
    test( 'gives the size in percent, to the hundredth' , () =>
    {
        expect( splitSize( 300 , { total : 1000 } ) ).toBe( 30 ) ;
        expect( splitSize( 100 , { total : 300 } ) ).toBe( 33.33 ) ;
    } ) ;

    test( 'keeps the least size of both zones, and the separator' , () =>
    {
        const room = { bar : 12 , minEnd : 200 , minStart : 150 , total : 1000 } ;

        expect( splitSize( 20 , room ) ).toBe( 15 ) ;
        expect( splitSize( 990 , room ) ).toBe( 78.8 ) ;
        expect( splitSize( 400 , room ) ).toBe( 40 ) ;
    } ) ;

    test( 'serves the first zone when both do not fit' , () =>
    {
        expect( splitSize( 100 , { bar : 12 , minEnd : 300 , minStart : 200 , total : 400 } ) ).toBe( 50 ) ;
        expect( splitSize( 100 , { minStart : 600 , total : 400 } ) ).toBe( 100 ) ;
    } ) ;

    test( 'gives nothing without any room' , () =>
    {
        expect( splitSize( 100 , { total : 0 } ) ).toBeNull() ;
        expect( splitSize( 100 , { total : Number.NaN } ) ).toBeNull() ;
    } ) ;
} ) ;
