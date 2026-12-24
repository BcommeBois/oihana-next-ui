import { describe , expect , test } from 'bun:test' ;

import formatSort from '../../../src/helpers/sort/formatSort' ;
import nextSort   from '../../../src/helpers/sort/nextSort' ;
import parseSort  from '../../../src/helpers/sort/parseSort' ;

const COLUMNS = [ 'name' , 'total' ] ;

describe( 'parseSort' , () =>
{
    test( 'a column, and its direction' , () =>
    {
        expect( parseSort( 'name' ) ).toEqual( { ascending : true , column : 'name' } ) ;
        expect( parseSort( '-total' ) ).toEqual( { ascending : false , column : 'total' } ) ;
    } ) ;

    test( 'an empty value, a list of values or an unknown column give the fallback' , () =>
    {
        for ( const value of [ undefined , null , '' , '-' , 'secret' , '-secret' , [ 'name' , 'total' ] , 3 ] )
        {
            expect( parseSort( value , { columns : COLUMNS , fallback : '-total' } ) ).toEqual( { ascending : false , column : 'total' } ) ;
        }
    } ) ;

    test( 'nothing without a fallback' , () =>
    {
        expect( parseSort( '' ) ).toBeNull() ;
        expect( parseSort( 'secret' , { columns : COLUMNS } ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'formatSort' , () =>
{
    test( 'writes what parseSort reads' , () =>
    {
        for ( const value of [ 'name' , '-name' , 'totals.total' , '-totals.total' ] )
        {
            expect( formatSort( parseSort( value ) ) ).toBe( value ) ;
        }
    } ) ;

    test( 'ascending unless told otherwise, empty without a column' , () =>
    {
        expect( formatSort( { column : 'name' } ) ).toBe( 'name' ) ;
        expect( formatSort( { ascending : false } ) ).toBe( '' ) ;
        expect( formatSort( null ) ).toBe( '' ) ;
        expect( formatSort() ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'nextSort' , () =>
{
    const options = { ascending : [ 'name' ] } ;

    test( 'the same column turns around' , () =>
    {
        const once = nextSort( { ascending : false , column : 'total' } , 'total' , options ) ;

        expect( once ).toEqual( { ascending : true , column : 'total' } ) ;
        expect( nextSort( once , 'total' , options ) ).toEqual( { ascending : false , column : 'total' } ) ;
    } ) ;

    test( 'another column opens in its own direction' , () =>
    {
        expect( nextSort( { ascending : false , column : 'total' } , 'name' , options ) ).toEqual( { ascending : true , column : 'name' } ) ;
        expect( nextSort( { ascending : true , column : 'name' } , 'total' , options ) ).toEqual( { ascending : false , column : 'total' } ) ;
        expect( nextSort( null , 'name' ) ).toEqual( { ascending : false , column : 'name' } ) ;
    } ) ;
} ) ;
