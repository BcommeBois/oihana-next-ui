import { describe , expect , test } from 'bun:test' ;

import countTap from '../../../src/helpers/players/countTap' ;

/** Taps on an image 300 wide, as `[ when , where ]` : the count and the side after each. */
const tap = ( ...taps ) =>
{
    let run = null ;

    return taps.map( ( [ at , x ] ) =>
    {
        run = countTap( run , { at , width : 300 , x } ) ;

        return [ run.count , run.side ] ;
    } ) ;
} ;

describe( 'countTap' , () =>
{
    test( 'two on the same side go together, and each one more adds up' , () =>
    {
        expect( tap( [ 0 , 280 ] , [ 200 , 270 ] , [ 500 , 290 ] ) ).toEqual( [ [ 1 , 1 ] , [ 2 , 1 ] , [ 3 , 1 ] ] ) ;
        expect( tap( [ 0 , 10 ] , [ 200 , 20 ] ) ).toEqual( [ [ 1 , -1 ] , [ 2 , -1 ] ] ) ;
    } ) ;

    test( 'too far apart, or on the other side, it starts again' , () =>
    {
        expect( tap( [ 0 , 280 ] , [ 400 , 280 ] ) ).toEqual( [ [ 1 , 1 ] , [ 1 , 1 ] ] ) ;
        expect( tap( [ 0 , 280 ] , [ 200 , 10 ] ) ).toEqual( [ [ 1 , 1 ] , [ 1 , -1 ] ] ) ;
    } ) ;

    test( 'in the middle, they never add up' , () =>
    {
        expect( tap( [ 0 , 150 ] , [ 200 , 150 ] ) ).toEqual( [ [ 1 , 0 ] , [ 1 , 0 ] ] ) ;
        expect( tap( [ 0 , 100 ] , [ 100 , 200 ] ) ).toEqual( [ [ 1 , 0 ] , [ 1 , 0 ] ] ) ;
    } ) ;
} ) ;
