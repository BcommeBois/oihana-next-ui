import { describe , expect , test } from 'bun:test' ;

import distributeByHeight from '../../../src/helpers/grids/distributeByHeight' ;

describe( 'distributeByHeight' , () =>
{
    test( 'each item goes to the shortest column, the first of them when several are' , () =>
    {
        expect( distributeByHeight( [ 3 , 1 , 1 , 1 ] , 2 ) ).toEqual( [ [ 0 ] , [ 1 , 2 , 3 ] ] ) ;
        expect( distributeByHeight( [ 1 , 1 , 1 , 1 ] , 3 ) ).toEqual( [ [ 0 , 3 ] , [ 1 ] , [ 2 ] ] ) ;
    } ) ;

    test( 'items added at the end leave the others where they are' , () =>
    {
        const heights = [ 1.5 , 0.7 , 1 , 0.6 , 1.5 , 0.7 , 1.3 , 0.5 ] ;
        const before  = distributeByHeight( heights.slice( 0 , 5 ) , 3 ) ;
        const after   = distributeByHeight( heights , 3 ) ;

        expect( after.map( ( column , index ) => column.slice( 0 , before[ index ].length ) ) ).toEqual( before ) ;
    } ) ;

    test( 'an unknown height counts as a square, and zero takes no room' , () =>
    {
        expect( distributeByHeight( [ undefined , 0.5 , NaN , 0.4 ] , 2 ) ).toEqual( [ [ 0 , 3 ] , [ 1 , 2 ] ] ) ;
        expect( distributeByHeight( [ 0 , 1 , 1 ] , 2 ) ).toEqual( [ [ 0 , 1 ] , [ 2 ] ] ) ;
    } ) ;

    test( 'nothing to share, and a column count that is not one' , () =>
    {
        expect( distributeByHeight() ).toEqual( [ [] ] ) ;
        expect( distributeByHeight( [ 1 , 1 ] , 0 ) ).toEqual( [ [ 0 , 1 ] ] ) ;
    } ) ;
} ) ;
