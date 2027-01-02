import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { resolveYScale } from '../../../src/components/charts/LineChart' ;

describe( 'the scale of a LineChart' , () =>
{
    test( 'a filled area stops at the bottom of the chart' , () => expect( resolveYScale( undefined , false , true ).clamp ).toBe( true ) ) ;

    test( 'lines alone, and a scale of yours, are left as they are' , () =>
    {
        expect( resolveYScale() ).toEqual( { type : 'linear' , min : 'auto' , max : 'auto' , stacked : false } ) ;
        expect( resolveYScale( { type : 'linear' , min : 0 } , false , true ) ).toEqual( { type : 'linear' , min : 0 , stacked : false } ) ;
    } ) ;
} ) ;
