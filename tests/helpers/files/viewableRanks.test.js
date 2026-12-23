import { describe , expect , test } from 'bun:test' ;

import viewableRanks from '../../../src/helpers/files/viewableRanks' ;

describe( 'viewableRanks' , () =>
{
    test( 'the places of the files that have a viewer' , () =>
    {
        expect( viewableRanks( [ { src : '/a.jpg' } , { src : '/b.zip' } , { type : 'application/pdf' } ] ) ).toEqual( [ 0 , 2 ] ) ;
        expect( viewableRanks( [ { src : '/b.zip' } ] ) ).toEqual( [] ) ;
        expect( viewableRanks( [] ) ).toEqual( [] ) ;
    } ) ;
} ) ;
