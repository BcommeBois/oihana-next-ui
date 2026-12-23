import { describe , expect , test } from 'bun:test' ;

import placeItems from '../../../src/helpers/geo/placeItems' ;

const at = { latitude : 48.85 , longitude : 2.35 } ;

describe( 'placeItems' , () =>
{
    test( 'keeps what has a position, in order, with its point' , () =>
    {
        const place  = { _key : 'a' , geo : at } ;
        const placed = placeItems( [ place , { id : 'lost' } , null , { id : 'b' , ...at } ] ) ;

        expect( placed.map( ( { id } ) => id ) ).toEqual( [ 'a' , 'b' ] ) ;
        expect( placed[ 0 ].item ).toBe( place ) ;
        expect( placed[ 0 ].point ).toMatchObject( at ) ;
    } ) ;

    test( 'gives its rank to an item without a key' , () =>
    {
        expect( placeItems( [ {} , at , at ] ).map( ( { id } ) => id ) ).toEqual( [ 0 , 1 ] ) ;
    } ) ;

    test( 'answers an empty list to what is not one' , () =>
    {
        expect( placeItems() ).toEqual( [] ) ;
        expect( placeItems( 'nope' ) ).toEqual( [] ) ;
    } ) ;
} ) ;
