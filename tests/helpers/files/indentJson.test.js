import { describe , expect , test } from 'bun:test' ;

import indentJson from '../../../src/helpers/files/indentJson' ;

describe( 'indentJson' , () =>
{
    test.each(
    [
        { a : [ 1 , { b : null } ] , c : 'x, {y} : "z" \\' , d : {} , e : [] , f : -1.5e3 } ,
        [ [] , {} , true , 'é\n' ] ,
        'alone' ,
        12 ,
    ] )( 'laid out as JSON does : %p' , value =>
    {
        expect( indentJson( JSON.stringify( value ) ) ).toBe( JSON.stringify( value , null , 2 ) ) ;
    } ) ;

    test( 'the values are left as they are written' , () =>
    {
        expect( indentJson( '{"id":12345678901234567890,"id":1.0}' ) ).toBe( '{\n  "id": 12345678901234567890,\n  "id": 1.0\n}' ) ;
    } ) ;

    test( 'not a JSON, or too many levels' , () =>
    {
        expect( indentJson( '{"a":' ) ).toBeNull() ;
        expect( indentJson( '['.repeat( 500 ) + ']'.repeat( 500 ) ) ).toBeNull() ;
    } ) ;
} ) ;
