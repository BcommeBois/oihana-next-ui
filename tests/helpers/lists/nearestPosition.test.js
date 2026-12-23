import { describe , expect , test } from 'bun:test' ;

import nearestPosition from '../../../src/helpers/lists/nearestPosition' ;

describe( 'nearestPosition' , () =>
{
    test.each( [ [ 0 , 0 ] , [ 2 , 1 ] , [ 3 , 2 ] , [ 5 , 2 ] , [ 9 , 2 ] , [ -1 , 0 ] ] )( 'the rank %p stands at %p' , ( rank , expected ) =>
    {
        expect( nearestPosition( [ 0 , 2 , 5 ] , rank ) ).toBe( expected ) ;
    } ) ;

    test( 'nothing kept : 0' , () =>
    {
        expect( nearestPosition( [] , 3 ) ).toBe( 0 ) ;
    } ) ;
} ) ;
