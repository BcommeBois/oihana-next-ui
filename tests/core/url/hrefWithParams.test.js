import { describe , expect , test } from 'bun:test' ;

import hrefWithParams from '../../../src/core/url/hrefWithParams' ;

describe( 'hrefWithParams' , () =>
{
    test( 'writes a parameter, keeps the others in their order' , () =>
    {
        expect( hrefWithParams( { pathname : '/books' , search : '?sort=title&year=2025' , set : { year : 2024 } } ) ).toBe( '/books?sort=title&year=2024' ) ;
        expect( hrefWithParams( { pathname : '/books' , search : 'sort=title' , set : { view : 'grid' } } ) ).toBe( '/books?sort=title&view=grid' ) ;
    } ) ;

    test( 'removes an empty value' , () =>
    {
        for ( const value of [ null , undefined , '' , false ] )
        {
            expect( hrefWithParams( { pathname : '/books' , search : 'year=2025' , set : { year : value } } ) ).toBe( '/books' ) ;
        }

        expect( hrefWithParams( { pathname : '/books' , search : 'year=2025' , set : { year : 0 } } ) ).toBe( '/books?year=0' ) ;
    } ) ;

    test( 'removes the default value' , () =>
    {
        expect( hrefWithParams( { pathname : '/books' , search : 'year=2025' , set : { year : 2026 } , defaults : { year : '2026' } } ) ).toBe( '/books' ) ;
        expect( hrefWithParams( { pathname : '/books' , set : { order : 'desc' } , defaults : { order : 'asc' } } ) ).toBe( '/books?order=desc' ) ;
    } ) ;

    test( 'removes the parameters to reset' , () =>
    {
        expect( hrefWithParams( { pathname : '/books' , search : 'offset=40&q=ada' , set : { q : 'byron' } , reset : [ 'offset' ] } ) ).toBe( '/books?q=byron' ) ;
    } ) ;

    test( 'the query alone without a path, nothing without either' , () =>
    {
        expect( hrefWithParams( { search : '' , set : { tab : 'notes' } } ) ).toBe( '?tab=notes' ) ;
        expect( hrefWithParams( { search : 'tab=notes' , set : { tab : null } } ) ).toBe( '' ) ;
        expect( hrefWithParams() ).toBe( '' ) ;
    } ) ;

    test( 'reads a URLSearchParams and encodes what it writes' , () =>
    {
        expect( hrefWithParams( { pathname : '/s' , search : new URLSearchParams( 'a=1' ) , set : { q : 'Ada & Byron' } } ) ).toBe( '/s?a=1&q=Ada+%26+Byron' ) ;
    } ) ;
} ) ;
