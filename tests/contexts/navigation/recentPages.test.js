import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import isSamePage from '../../../src/contexts/navigation/helpers/isSamePage' ;

import { recentPagesOf } from '../../../src/contexts/navigation/useRecentPages' ;

const PAGES =
[
    { id : 'photo'  , label : 'Photo'  , path : '/photo'  } ,
    { id : 'videos' , label : 'Videos' , path : '/videos' } ,
] ;

describe( 'recentPagesOf' , () =>
{
    test( 'the pages of the menu, the latest first, without the one shown' , () =>
    {
        const kept = [ { key : '/photo' } , { key : '/videos' } ] ;

        expect( recentPagesOf( PAGES , kept             ).map( ( { id } ) => id ) ).toEqual( [ 'photo' , 'videos' ] ) ;
        expect( recentPagesOf( PAGES , kept , '/photo'  ).map( ( { id } ) => id ) ).toEqual( [ 'videos' ] ) ;
    } ) ;

    test( 'a page no longer in the menu is not offered' , () =>
    {
        expect( recentPagesOf( PAGES , [ { key : '/removed' } , { key : '/videos' } ] ) ).toEqual( [ PAGES[ 1 ] ] ) ;
    } ) ;
} ) ;

describe( 'isSamePage' , () =>
{
    test( 'compares the paths, not the query nor the anchor' , () =>
    {
        expect( isSamePage( '/photo?tab=a' , '/photo' ) ).toBe( true ) ;
        expect( isSamePage( '/photo#top'   , '/photo' ) ).toBe( true ) ;
        expect( isSamePage( '/photos'      , '/photo' ) ).toBe( false ) ;
        expect( isSamePage( undefined      , '/photo' ) ).toBe( false ) ;
    } ) ;
} ) ;
