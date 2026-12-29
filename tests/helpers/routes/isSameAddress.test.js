import { describe , expect , test } from 'bun:test' ;

import isSameAddress from '../../../src/helpers/routes/isSameAddress' ;

const at = ( pathname , search = '' ) => ( { pathname , search } ) ;

describe( 'isSameAddress' , () =>
{
    test( 'a link without a query, read from the same path WITH one, leads elsewhere' , () =>
    {
        expect( isSameAddress( '/library' , at( '/library' , '?folder=12' ) ) ).toBe( false ) ;
    } ) ;

    test( 'the same path and the same query is the address on screen' , () =>
    {
        expect( isSameAddress( '/library' , at( '/library' ) ) ).toBe( true ) ;
        expect( isSameAddress( '/library?folder=12' , at( '/library' , '?folder=12' ) ) ).toBe( true ) ;
    } ) ;

    test( 'a final slash does not count' , () =>
    {
        expect( isSameAddress( '/library' , at( '/library/' ) ) ).toBe( true ) ;
        expect( isSameAddress( '/library/?folder=12' , at( '/library' , '?folder=12' ) ) ).toBe( true ) ;
        expect( isSameAddress( '/' , at( '/' ) ) ).toBe( true ) ;
        expect( isSameAddress( '/library' , at( '/' ) ) ).toBe( false ) ;
    } ) ;

    test( 'the order of the parameters does not count' , () =>
    {
        expect( isSameAddress( '/library?b=2&a=1' , at( '/library' , '?a=1&b=2' ) ) ).toBe( true ) ;
    } ) ;

    test( 'another value, another path, a missing parameter lead elsewhere' , () =>
    {
        expect( isSameAddress( '/library?folder=13' , at( '/library' , '?folder=12' ) ) ).toBe( false ) ;
        expect( isSameAddress( '/library/trash' , at( '/library' ) ) ).toBe( false ) ;
        expect( isSameAddress( '/library?folder=12' , at( '/library' ) ) ).toBe( false ) ;
    } ) ;

    test( 'a link with a hash always goes' , () =>
    {
        expect( isSameAddress( '/library#top' , at( '/library' ) ) ).toBe( false ) ;
        expect( isSameAddress( { pathname : '/library' , hash : 'top' } , at( '/library' ) ) ).toBe( false ) ;
    } ) ;

    test( 'a route object : pathname, then query or search' , () =>
    {
        expect( isSameAddress( { pathname : '/library' } , at( '/library' ) ) ).toBe( true ) ;
        expect( isSameAddress( { pathname : '/library' } , at( '/library' , '?folder=12' ) ) ).toBe( false ) ;
        expect( isSameAddress( { pathname : '/library' , query : { folder : '12' } } , at( '/library' , '?folder=12' ) ) ).toBe( true ) ;
        expect( isSameAddress( { pathname : '/library' , query : { tag : [ 'a' , 'b' ] } } , at( '/library' , '?tag=a&tag=b' ) ) ).toBe( true ) ;
        expect( isSameAddress( { pathname : '/library' , search : '?folder=12' } , at( '/library' , '?folder=12' ) ) ).toBe( true ) ;
        expect( isSameAddress( { query : { folder : '12' } } , at( '/library' , '?folder=12' ) ) ).toBe( true ) ;
    } ) ;

    test( 'nothing to compare is never the same address' , () =>
    {
        expect( isSameAddress( '/library' , null ) ).toBe( false ) ;
        expect( isSameAddress( null , at( '/library' ) ) ).toBe( false ) ;
    } ) ;
} ) ;
