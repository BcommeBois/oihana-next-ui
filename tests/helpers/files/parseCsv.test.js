import { describe , expect , test } from 'bun:test' ;

import parseCsv from '../../../src/helpers/files/parseCsv' ;

describe( 'parseCsv' , () =>
{
    test.each( [ ';' , ',' , '\t' , '|' ] )( 'finds the separator %p' , separator =>
    {
        expect( parseCsv( [ 'a' , 'b' ].join( separator ) ).rows ).toEqual( [ [ 'a' , 'b' ] ] ) ;
    } ) ;

    test( 'the separator is not looked for between quotes' , () =>
    {
        expect( parseCsv( '"a,b,c";d' ).rows ).toEqual( [ [ 'a,b,c' , 'd' ] ] ) ;
    } ) ;

    test( 'quotes, separators and line ends in a cell' , () =>
    {
        expect( parseCsv( 'a;b\n"x;1";"say ""yes""\ntwice"\n' ) ).toEqual(
        {
            rows      : [ [ 'a' , 'b' ] , [ 'x;1' , 'say "yes"\ntwice' ] ] ,
            truncated : false ,
            valid     : true ,
        } ) ;
    } ) ;

    test( 'a quote inside a cell is a character : 27" screen' , () =>
    {
        expect( parseCsv( 'a;27" screen' ) ).toMatchObject( { rows : [ [ 'a' , '27" screen' ] ] , valid : true } ) ;
    } ) ;

    test( 'uneven lines are kept, empty ones are not' , () =>
    {
        expect( parseCsv( 'a;b\n\n1\n1;2;3\n;\n' ).rows ).toEqual( [ [ 'a' , 'b' ] , [ '1' ] , [ '1' , '2' , '3' ] , [ '' , '' ] ] ) ;
        expect( parseCsv( '' ).rows ).toEqual( [] ) ;
    } ) ;

    test( 'a quote never closed' , () =>
    {
        expect( parseCsv( 'a;"b\nc' ).valid ).toBe( false ) ;
    } ) ;

    test( 'no more lines than asked, and it is said' , () =>
    {
        expect( parseCsv( 'a\nb\nc' , { maxRows : 2 } ) ).toMatchObject( { rows : [ [ 'a' ] , [ 'b' ] ] , truncated : true , valid : true } ) ;
        expect( parseCsv( 'a\nb' , { maxRows : 2 } ).truncated ).toBe( false ) ;
        expect( parseCsv( 'a\nb\n' , { maxRows : 2 } ).truncated ).toBe( false ) ;
    } ) ;
} ) ;
