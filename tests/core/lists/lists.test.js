import { describe , expect , test } from 'bun:test' ;

import isIsoDay           from '../../../src/core/date/isIsoDay' ;
import parseDayRange      from '../../../src/core/lists/parseDayRange' ;
import parseTokenList     from '../../../src/core/lists/parseTokenList' ;
import serializeDayRange  from '../../../src/core/lists/serializeDayRange' ;
import serializeTokenList from '../../../src/core/lists/serializeTokenList' ;

const digits = part => ( /^\d+$/.test( part.trim() ) ? part.trim() : null ) ;

describe( 'isIsoDay' , () =>
{
    test( 'a real day only' , () =>
    {
        expect( isIsoDay( '2028-02-29' ) ).toBe( true ) ;
        expect( isIsoDay( '2026-02-29' ) ).toBe( false ) ;
        expect( isIsoDay( '2026-13-01' ) ).toBe( false ) ;
        expect( isIsoDay( '2026-2-1' ) ).toBe( false ) ;
        expect( isIsoDay( ' 2026-02-01' ) ).toBe( false ) ;
        expect( isIsoDay( null ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'parseTokenList' , () =>
{
    test( 'trimmed, no empty item, no item twice, in order' , () =>
    {
        expect( parseTokenList( 'paid, late,,paid ' ) ).toEqual( [ 'paid' , 'late' ] ) ;
        expect( parseTokenList( ' , ' ) ).toEqual( [] ) ;
    } ) ;

    test( 'each list keeps its own rule' , () =>
    {
        expect( parseTokenList( '12,x, 7,12' , { normalize : digits } ) ).toEqual( [ '12' , '7' ] ) ;
        expect( parseTokenList( 'A,b' , { normalize : part => part.toLowerCase() } ) ).toEqual( [ 'a' , 'b' ] ) ;
        expect( parseTokenList( '1,2' , { normalize : part => Number( part ) } ) ).toEqual( [ 1 , 2 ] ) ;
    } ) ;

    test( 'at most max, the first ones' , () =>
    {
        expect( parseTokenList( 'a,b,c' , { max : 2 } ) ).toEqual( [ 'a' , 'b' ] ) ;
        expect( parseTokenList( 'x,a,a,b' , { max : 2 , normalize : part => ( part === 'x' ? null : part ) } ) ).toEqual( [ 'a' , 'b' ] ) ;
        expect( parseTokenList( 'a,b' , { max : 0 } ) ).toEqual( [] ) ;
    } ) ;

    test( 'another separator' , () =>
    {
        expect( parseTokenList( 'a|b' , { separator : '|' } ) ).toEqual( [ 'a' , 'b' ] ) ;
    } ) ;

    test( 'nothing from what is not a string' , () =>
    {
        expect( parseTokenList( undefined ) ).toEqual( [] ) ;
        expect( parseTokenList( [ 'a' , 'b' ] ) ).toEqual( [] ) ;
        expect( parseTokenList( '' ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'serializeTokenList' , () =>
{
    test( 'the opposite of parseTokenList' , () =>
    {
        expect( serializeTokenList( [ 'paid' , 'late' ] ) ).toBe( 'paid,late' ) ;
        expect( serializeTokenList( [ 'a' , '' , null , 12 ] ) ).toBe( 'a,12' ) ;
        expect( serializeTokenList( [ 'a' , 'b' ] , { separator : '|' } ) ).toBe( 'a|b' ) ;
        expect( serializeTokenList( [] ) ).toBe( '' ) ;
        expect( serializeTokenList( 'a' ) ).toBe( '' ) ;
        expect( parseTokenList( serializeTokenList( [ 'x' , 'y' ] ) ) ).toEqual( [ 'x' , 'y' ] ) ;
    } ) ;
} ) ;

describe( 'parseDayRange' , () =>
{
    test( 'two bounds, either one optional' , () =>
    {
        expect( parseDayRange( '2026-07-01..2026-07-31' ) ).toEqual( { from : '2026-07-01' , to : '2026-07-31' } ) ;
        expect( parseDayRange( '2026-07-01..' ) ).toEqual( { from : '2026-07-01' , to : null } ) ;
        expect( parseDayRange( '..2026-07-31' ) ).toEqual( { from : null , to : '2026-07-31' } ) ;
        expect( parseDayRange( '2026-07-01' ) ).toEqual( { from : '2026-07-01' , to : null } ) ;
        expect( parseDayRange( ' 2026-07-01 .. 2026-07-31 ' ) ).toEqual( { from : '2026-07-01' , to : '2026-07-31' } ) ;
    } ) ;

    test( 'a bound that is not a real day is missing' , () =>
    {
        expect( parseDayRange( '2026-02-30..soon' ) ).toEqual( { from : null , to : null } ) ;
        expect( parseDayRange( null ) ).toEqual( { from : null , to : null } ) ;
    } ) ;

    test( 'an inverted range is kept as it is' , () =>
    {
        expect( parseDayRange( '2026-07-31..2026-07-01' ) ).toEqual( { from : '2026-07-31' , to : '2026-07-01' } ) ;
    } ) ;

    test( 'another separator' , () =>
    {
        expect( parseDayRange( '2026-07-01/2026-07-31' , { separator : '/' } ) ).toEqual( { from : '2026-07-01' , to : '2026-07-31' } ) ;
    } ) ;
} ) ;

describe( 'serializeDayRange' , () =>
{
    test( 'the opposite of parseDayRange' , () =>
    {
        expect( serializeDayRange( { from : '2026-07-01' , to : '2026-07-31' } ) ).toBe( '2026-07-01..2026-07-31' ) ;
        expect( serializeDayRange( { from : '2026-07-01' , to : null } ) ).toBe( '2026-07-01..' ) ;
        expect( serializeDayRange( { to : '2026-07-31' } ) ).toBe( '..2026-07-31' ) ;
        expect( serializeDayRange( { from : '2026-07-01' } , { separator : '/' } ) ).toBe( '2026-07-01/' ) ;
    } ) ;

    test( 'null when both bounds are missing' , () =>
    {
        expect( serializeDayRange( { from : null , to : null } ) ).toBeNull() ;
        expect( serializeDayRange( { from : '' , to : '' } ) ).toBeNull() ;
        expect( serializeDayRange( null ) ).toBeNull() ;
    } ) ;

    test( 'a round trip' , () =>
    {
        const range = { from : '2026-07-01' , to : null } ;

        expect( parseDayRange( serializeDayRange( range ) ) ).toEqual( range ) ;
    } ) ;
} ) ;
