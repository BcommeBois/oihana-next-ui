import { describe , expect , test } from 'bun:test' ;

import pruneTabs from '../../../src/components/tabs/helpers/pruneTabs' ;

const TABS =
[
    { id : 'record' , href : '/books/42' } ,
    {
        id       : 'reports' ,
        children :
        [
            { id : 'sales' , href : '/books/42/sales' , right : 'sales' } ,
            { id : 'stock' , href : '/books/42/stock' , right : 'stock' } ,
        ] ,
    } ,
    {
        id       : 'archive' ,
        right    : 'archive' ,
        children :
        [
            { id : 'old' , children : [ { id : 'y2024' , href : '/a/2024' } , { id : 'y2025' , href : '/a/2025' } ] } ,
            { id : 'lost' , href : '/a/lost' , right : 'lost' } ,
        ] ,
    } ,
] ;

const allowing = ( ...rights ) => tab => !tab.right || rights.includes( tab.right ) ;

const ids = tabs => tabs.map( tab => ( tab.children ? `${ tab.id }[${ ids( tab.children ).join( ',' ) }]` : tab.id ) ) ;

describe( 'pruneTabs' , () =>
{
    test( 'everything without a rule' , () =>
    {
        expect( ids( pruneTabs( TABS ) ) ).toEqual( [ 'record' , 'reports[sales,stock]' , 'archive[old[y2024,y2025],lost]' ] ) ;
    } ) ;

    test( 'a group left empty goes' , () =>
    {
        expect( ids( pruneTabs( TABS , allowing() ) ) ).toEqual( [ 'record' ] ) ;
    } ) ;

    test( 'a group left with one page becomes the page' , () =>
    {
        expect( ids( pruneTabs( TABS , allowing( 'sales' ) ) ) ).toEqual( [ 'record' , 'sales' ] ) ;
    } ) ;

    test( 'a group left with one group keeps its own name' , () =>
    {
        expect( ids( pruneTabs( TABS , allowing( 'archive' ) ) ) ).toEqual( [ 'record' , 'archive[y2024,y2025]' ] ) ;
    } ) ;

    test( 'a refused group goes with all it holds' , () =>
    {
        expect( ids( pruneTabs( TABS , allowing( 'sales' , 'stock' , 'lost' ) ) ) ).toEqual( [ 'record' , 'reports[sales,stock]' ] ) ;
    } ) ;

    test( 'the tabs given are not changed' , () =>
    {
        pruneTabs( TABS , allowing() ) ;

        expect( TABS[ 1 ].children ).toHaveLength( 2 ) ;
    } ) ;

    test( 'nothing from what is not a list' , () =>
    {
        expect( pruneTabs( null ) ).toEqual( [] ) ;
        expect( pruneTabs( [ null , { id : 'a' } ] ) ).toEqual( [ { id : 'a' } ] ) ;
    } ) ;
} ) ;
