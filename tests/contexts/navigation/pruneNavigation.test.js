import { describe , expect , test } from 'bun:test' ;

import pruneNavigation from '../../../src/contexts/navigation/helpers/pruneNavigation' ;

import { COLLAPSE , DIVIDER , LINK } from '../../../src/contexts/navigation/types' ;

const link    = ( id , right ) => ( { id , type : LINK , right } ) ;
const divider = id => ( { id , type : DIVIDER } ) ;

const NAVIGATION =
[
    divider( 'd0' ) ,
    link( 'home' ) ,
    divider( 'd1' ) ,
    { id : 'admin' , type : COLLAPSE , items : [ link( 'users' , 'users' ) , link( 'roles' , 'roles' ) ] } ,
    divider( 'd2' ) ,
    divider( 'd3' ) ,
    link( 'books' , 'books' ) ,
    divider( 'd4' ) ,
] ;

const allowing = ( ...rights ) => item => !item.right || rights.includes( item.right ) ;

const ids = items => items.map( item => ( item.items ? `${ item.id }[${ ids( item.items ).join( ',' ) }]` : item.id ) ) ;

describe( 'pruneNavigation' , () =>
{
    test( 'dividers tidied : none at the ends, one in a row' , () =>
    {
        expect( ids( pruneNavigation( NAVIGATION ) ) ).toEqual( [ 'home' , 'd1' , 'admin[users,roles]' , 'd2' , 'books' ] ) ;
    } ) ;

    test( 'a collapse left with one item becomes the item' , () =>
    {
        expect( ids( pruneNavigation( NAVIGATION , allowing( 'roles' , 'books' ) ) ) ).toEqual( [ 'home' , 'd1' , 'roles' , 'd2' , 'books' ] ) ;
    } ) ;

    test( 'a collapse left empty goes, and the dividers around it close up' , () =>
    {
        expect( ids( pruneNavigation( NAVIGATION , allowing( 'books' ) ) ) ).toEqual( [ 'home' , 'd1' , 'books' ] ) ;
        expect( ids( pruneNavigation( NAVIGATION , allowing() ) ) ).toEqual( [ 'home' ] ) ;
    } ) ;

    test( 'a refused collapse goes with what it holds' , () =>
    {
        const navigation = [ { id : 'admin' , type : COLLAPSE , right : 'admin' , items : [ link( 'users' ) , link( 'roles' ) ] } ] ;

        expect( pruneNavigation( navigation , allowing() ) ).toEqual( [] ) ;
    } ) ;

    test( 'nothing from what is not a list' , () =>
    {
        expect( pruneNavigation( undefined ) ).toEqual( [] ) ;
    } ) ;
} ) ;
