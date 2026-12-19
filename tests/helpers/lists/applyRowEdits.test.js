import { describe , expect , test } from 'bun:test' ;

import applyRowEdits from '../../../src/helpers/lists/applyRowEdits' ;

const ROWS = [ { id : 'a' , name : 'Ada' } , { id : 'b' , name : 'Byron' } , { _key : 'c' , name : 'Clare' } ] ;

describe( 'applyRowEdits' , () =>
{
    test( 'the rows as they are without an edit' , () =>
    {
        const { items , total } = applyRowEdits( ROWS , { total : 40 } ) ;

        expect( items ).toBe( ROWS ) ;
        expect( total ).toBe( 40 ) ;
    } ) ;

    test( 'a corrected row shown instead of the one read' , () =>
    {
        const { items , total } = applyRowEdits( ROWS , { patches : { b : { id : 'b' , name : 'Lord Byron' } } , total : 40 } ) ;

        expect( items.map( row => row.name ) ).toEqual( [ 'Ada' , 'Lord Byron' , 'Clare' ] ) ;
        expect( total ).toBe( 40 ) ;
    } ) ;

    test( 'the rows gone left out, the total lowered as much' , () =>
    {
        const { items , total } = applyRowEdits( ROWS , { removed : [ 'a' , 'c' ] , total : 40 } ) ;

        expect( items.map( row => row.name ) ).toEqual( [ 'Byron' ] ) ;
        expect( total ).toBe( 38 ) ;
    } ) ;

    test( 'a key gone but never read takes nothing off' , () =>
    {
        expect( applyRowEdits( ROWS , { removed : new Set( [ 'z' ] ) , total : 40 } ).total ).toBe( 40 ) ;
    } ) ;

    test( 'the total never below zero, a custom key' , () =>
    {
        const { items , total } = applyRowEdits( ROWS , { removed : [ 'Ada' ] , total : 0 } , row => row.name ) ;

        expect( items ).toHaveLength( 2 ) ;
        expect( total ).toBe( 0 ) ;
    } ) ;

    test( 'the rows given are not changed, a row without key is kept' , () =>
    {
        const rows = [ ...ROWS , { name : 'nobody' } ] ;

        applyRowEdits( rows , { removed : [ 'a' ] , patches : { b : {} } , total : 4 } ) ;

        expect( rows ).toHaveLength( 4 ) ;
        expect( applyRowEdits( rows , { removed : [ 'a' ] , total : 4 } ).items ).toHaveLength( 3 ) ;
    } ) ;
} ) ;
