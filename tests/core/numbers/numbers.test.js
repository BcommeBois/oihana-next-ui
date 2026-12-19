import { describe , expect , test } from 'bun:test' ;

import addFinite    from '../../../src/core/numbers/addFinite' ;
import cumulate     from '../../../src/core/numbers/cumulate' ;
import fromByteUnit from '../../../src/core/numbers/fromByteUnit' ;
import niceStep     from '../../../src/core/numbers/niceStep' ;
import niceTicks    from '../../../src/core/numbers/niceTicks' ;
import parseDecimal from '../../../src/core/numbers/parseDecimal' ;
import sumFinite    from '../../../src/core/numbers/sumFinite' ;
import toByteUnit   from '../../../src/core/numbers/toByteUnit' ;

import { BYTE_UNITS } from '../../../src/core/numbers/byteUnits' ;

describe( 'sumFinite' , () =>
{
    test( 'the finite values, a gap skipped' , () =>
    {
        expect( sumFinite( [ 10 , null , 5 , Number.NaN , '7' , 7 ] ) ).toBe( 22 ) ;
        expect( sumFinite( [ 0 , null ] ) ).toBe( 0 ) ;
        expect( sumFinite( [ 4 , -6 ] ) ).toBe( -2 ) ;
    } ) ;

    test( 'null while nothing is finite' , () =>
    {
        expect( sumFinite( [ null , undefined , Number.NaN ] ) ).toBeNull() ;
        expect( sumFinite( [] ) ).toBeNull() ;
        expect( sumFinite( null ) ).toBeNull() ;
    } ) ;

    test( 'between two indices, both included' , () =>
    {
        const months = [ 1 , 2 , 3 , 4 , 5 ] ;

        expect( sumFinite( months , { to : 2 } ) ).toBe( 6 ) ;
        expect( sumFinite( months , { from : 3 } ) ).toBe( 9 ) ;
        expect( sumFinite( months , { from : 1 , to : 1 } ) ).toBe( 2 ) ;
        expect( sumFinite( months , { to : 99 } ) ).toBe( 15 ) ;
        expect( sumFinite( months , { to : -1 } ) ).toBeNull() ;
        expect( sumFinite( months , { from : 3 , to : 2 } ) ).toBeNull() ;
        expect( sumFinite( months , { to : Number.NaN } ) ).toBeNull() ;
        expect( sumFinite( months , { to : 1.5 } ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'addFinite' , () =>
{
    test( 'a reducer that keeps null until a number comes' , () =>
    {
        expect( [ 4 , null , 6 ].reduce( addFinite , null ) ).toBe( 10 ) ;
        expect( [ null , Number.NaN ].reduce( addFinite , null ) ).toBeNull() ;
        expect( addFinite( 5 , 'x' ) ).toBe( 5 ) ;
        expect( addFinite( undefined , 2 ) ).toBe( 2 ) ;
    } ) ;
} ) ;

describe( 'cumulate' , () =>
{
    test( 'the running total, flat through a gap' , () =>
    {
        expect( cumulate( [ 3 , null , 2 , 5 ] ) ).toEqual( [ 3 , 3 , 5 , 10 ] ) ;
        expect( cumulate( [ 4 , -1 ] ) ).toEqual( [ 4 , 3 ] ) ;
        expect( cumulate( [ null ] ) ).toEqual( [ 0 ] ) ;
    } ) ;

    test( 'cut at an index' , () =>
    {
        expect( cumulate( [ 3 , null , 2 , 5 ] , { to : 1 } ) ).toEqual( [ 3 , 3 ] ) ;
        expect( cumulate( [ 3 , 2 ] , { to : 9 } ) ).toEqual( [ 3 , 5 ] ) ;
        expect( cumulate( [ 3 , 2 ] , { to : -1 } ) ).toEqual( [] ) ;
        expect( cumulate( 'x' ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'niceStep' , () =>
{
    test( '1, 2 or 5 times a power of ten' , () =>
    {
        expect( [ 0.03 , 0.15 , 1 , 1.2 , 3.4 , 7 , 17 , 450 ].map( niceStep ) ).toEqual( [ 0.05 , 0.2 , 1 , 2 , 5 , 10 , 20 , 500 ] ) ;
        expect( niceStep( 0 ) ).toBeNaN() ;
        expect( niceStep( -3 ) ).toBeNaN() ;
    } ) ;
} ) ;

describe( 'niceTicks' , () =>
{
    test( 'round steps that cover the range' , () =>
    {
        expect( niceTicks( 0 , 87 ) ).toEqual( [ 0 , 20 , 40 , 60 , 80 , 100 ] ) ;
        expect( niceTicks( 12 , 47 ) ).toEqual( [ 10 , 20 , 30 , 40 , 50 ] ) ;
        expect( niceTicks( -30 , 40 ) ).toEqual( [ -40 , -20 , 0 , 20 , 40 ] ) ;
        expect( niceTicks( 0 , 0.9 ) ).toEqual( [ 0 , 0.2 , 0.4 , 0.6 , 0.8 , 1 ] ) ;
    } ) ;

    test( 'counts have no halves' , () =>
    {
        expect( niceTicks( 0 , 3 , { minStep : 1 } ) ).toEqual( [ 0 , 1 , 2 , 3 ] ) ;
        expect( niceTicks( 0 , 0 , { minStep : 1 } ) ).toEqual( [ 0 , 1 ] ) ;
        expect( niceTicks( 0 , 14 , { minStep : 1 } ) ).toEqual( [ 0 , 5 , 10 , 15 ] ) ;
    } ) ;

    test( 'never fewer than two marks' , () =>
    {
        expect( niceTicks( 50 , 50 ) ).toEqual( [ 50 , 60 ] ) ;
    } ) ;

    test( 'nothing for a range that cannot be read' , () =>
    {
        expect( niceTicks( 10 , 2 ) ).toEqual( [] ) ;
        expect( niceTicks( Number.NaN , 2 ) ).toEqual( [] ) ;
        expect( niceTicks( 0 , 10 , { count : 0 } ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'parseDecimal' , () =>
{
    test( 'a dot or a comma' , () =>
    {
        expect( parseDecimal( '2,5' ) ).toBe( 2.5 ) ;
        expect( parseDecimal( ' 2.5 ' ) ).toBe( 2.5 ) ;
        expect( parseDecimal( '-3' ) ).toBe( -3 ) ;
        expect( parseDecimal( ',5' ) ).toBe( 0.5 ) ;
        expect( parseDecimal( '4,' ) ).toBe( 4 ) ;
        expect( parseDecimal( 3 ) ).toBe( 3 ) ;
    } ) ;

    test( 'null for anything else' , () =>
    {
        for ( const value of [ '' , '  ' , '2 Go' , '1,5,0' , '1.5,2' , '1e3' , '0x10' , ',' , Number.NaN , Number.POSITIVE_INFINITY , null , undefined , {} ] )
        {
            expect( parseDecimal( value ) ).toBeNull() ;
        }
    } ) ;
} ) ;

describe( 'toByteUnit and fromByteUnit' , () =>
{
    test( 'binary units' , () =>
    {
        expect( BYTE_UNITS.MB ).toBe( 1_048_576 ) ;
        expect( toByteUnit( 1_572_864 , BYTE_UNITS.MB ) ).toBe( 1.5 ) ;
        expect( toByteUnit( 10_000_000_000 , BYTE_UNITS.GB , { decimals : 0 } ) ).toBe( 9 ) ;
        expect( toByteUnit( 1_234_567 , BYTE_UNITS.MB , { decimals : 2 } ) ).toBe( 1.18 ) ;
        expect( toByteUnit( 0 , BYTE_UNITS.KB ) ).toBe( 0 ) ;
    } ) ;

    test( 'null for a size or a unit that cannot be read' , () =>
    {
        expect( toByteUnit( -1 , BYTE_UNITS.MB ) ).toBeNull() ;
        expect( toByteUnit( '5' , BYTE_UNITS.MB ) ).toBeNull() ;
        expect( toByteUnit( 5 , 0 ) ).toBeNull() ;
        expect( fromByteUnit( '-1' , BYTE_UNITS.MB ) ).toBeNull() ;
        expect( fromByteUnit( '' , BYTE_UNITS.MB ) ).toBeNull() ;
        expect( fromByteUnit( '5 Mo' , BYTE_UNITS.MB ) ).toBeNull() ;
        expect( fromByteUnit( 5 , undefined ) ).toBeNull() ;
    } ) ;

    test( 'the way back, to whole bytes' , () =>
    {
        expect( fromByteUnit( '1,5' , BYTE_UNITS.MB ) ).toBe( 1_572_864 ) ;
        expect( fromByteUnit( 2 , BYTE_UNITS.GB ) ).toBe( 2_147_483_648 ) ;
        expect( fromByteUnit( '0.0000001' , BYTE_UNITS.KB ) ).toBe( 0 ) ;
        expect( fromByteUnit( toByteUnit( 1_572_864 , BYTE_UNITS.MB ) , BYTE_UNITS.MB ) ).toBe( 1_572_864 ) ;
    } ) ;
} ) ;
