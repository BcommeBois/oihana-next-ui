import { describe , expect , test } from 'bun:test' ;

import { COLLAPSE , LINK } from '../../../src/contexts/navigation/types' ;

import closeSiblings from '../../../src/contexts/navigation/helpers/closeSiblings' ;
import findLevel     from '../../../src/contexts/navigation/helpers/findLevel' ;
import isOpenInLevel from '../../../src/contexts/navigation/helpers/isOpenInLevel' ;

const group = ( id , items ) => ( { id , items , type : COLLAPSE } ) ;
const link  = path => ( { id : path , path , type : LINK } ) ;

const MENU =
[
    link( '/' ) ,
    group( 'reports' , [ link( '/day' ) ] ) ,
    group( 'documents' , [ link( '/notes' ) , group( 'archive' , [ link( '/old' ) ] ) , group( 'drafts' , [ link( '/new' ) ] ) ] ) ,
    group( 'team' , [ link( '/members' ) ] ) ,
    group( undefined , [ link( '/other' ) ] ) ,
] ;

const ids = groups => groups.map( ( { id } ) => id ) ;

describe( 'one group open at a time' , () =>
{
    test( 'the level of a group' , () =>
    {
        expect( ids( findLevel( MENU , 'team' ) ) ).toEqual( [ 'reports' , 'documents' , 'team' , undefined ] ) ;
        expect( ids( findLevel( MENU , 'drafts' ) ) ).toEqual( [ 'archive' , 'drafts' ] ) ;
        expect( findLevel( MENU , 'nowhere' ) ).toEqual( [] ) ;
        expect( findLevel( undefined , 'team' ) ).toEqual( [] ) ;
    } ) ;

    test( 'a group closes its neighbours, not what it is in' , () =>
    {
        expect( closeSiblings( MENU , [ 'reports' ] ) ).toEqual( { documents : false , team : false } ) ;
        expect( closeSiblings( MENU , [ 'drafts' ] ) ).toEqual( { archive : false } ) ;
        expect( closeSiblings( MENU , [ 'documents' , 'drafts' ] ) ).toEqual( { archive : false , reports : false , team : false } ) ;
    } ) ;

    test( 'before any choice, the group of the page wins, then the first' , () =>
    {
        const open = pathname => ids( findLevel( MENU , 'team' ) ).filter( id => id && isOpenInLevel( MENU , id , { defaultMode : 'open' , pathname , persisted : {} } ) ) ;

        expect( open( '/' ) ).toEqual( [ 'reports' ] ) ;
        expect( open( '/members' ) ).toEqual( [ 'team' ] ) ;
    } ) ;

    test( 'a choice wins over the page' , () =>
    {
        const state = { defaultMode : 'auto' , pathname : '/members' , persisted : { documents : true , reports : false , team : false } } ;

        expect( isOpenInLevel( MENU , 'documents' , state ) ).toBe( true ) ;
        expect( isOpenInLevel( MENU , 'team' , state ) ).toBe( false ) ;
    } ) ;
} ) ;
