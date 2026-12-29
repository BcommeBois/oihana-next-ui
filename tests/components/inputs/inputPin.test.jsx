import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import InputPin from '../../../src/components/inputs/InputPin' ;

import { findElement , runHook } from '../../support/hook' ;

/** The field, its boxes in order, and what it called. */
const open = props =>
{
    const calls = { change : [] , complete : [] , focus : [] } ;

    const hook = runHook( () => InputPin( { onChange : value => calls.change.push( value ) , onComplete : value => calls.complete.push( value ) , ...props } ) ) ;

    const boxes = () =>
    {
        const found = [] ;
        findElement( hook.current , ( { props : { autoComplete , ...box } , type } ) => { if ( type === 'input' ) { found.push( { autoComplete , ...box } ) ; } return false ; } ) ;
        return found ;
    } ;

    boxes().forEach( ( box , rank ) => { box.ref( { focus : () => calls.focus.push( rank ) } ) ; } ) ;

    return {
        boxes ,
        calls ,
        paste  : text => boxes()[ 0 ].onPaste( { clipboardData : { getData : () => text } , preventDefault : () => {} } ) ,
        type   : ( rank , value ) => boxes()[ rank ].onChange( { target : { value } } ) ,
        values : () => boxes().map( box => box.value ) ,
    } ;
} ;

const markup = props => renderToStaticMarkup( <InputPin { ...props } /> ) ;

const count = ( html , text ) => html.split( text ).length - 1 ;

describe( 'a code typed in InputPin' , () =>
{
    test( 'one character goes to the next box' , () =>
    {
        const pin = open( { length : 4 } ) ;

        pin.type( 0 , '1' ) ;
        pin.type( 1 , '2' ) ;

        expect( pin.values() ).toEqual( [ '1' , '2' , '' , '' ] ) ;
        expect( pin.calls.focus ).toEqual( [ 1 , 2 ] ) ;
        expect( pin.calls.complete ).toEqual( [] ) ;
    } ) ;

    test( 'a character typed beside the one of the box replaces it' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.type( 1 , '29' ) ;
        pin.type( 2 , '83' ) ;
        pin.type( 3 , '44' ) ;

        expect( pin.values() ).toEqual( [ '1' , '9' , '8' , '4' ] ) ;
    } ) ;

    test( 'a refused character changes nothing, an empty box is emptied' , () =>
    {
        const pin = open( { defaultValue : '12' , length : 4 , pattern : '[0-9]' } ) ;

        pin.type( 2 , 'a' ) ;
        expect( pin.calls.change ).toEqual( [] ) ;

        pin.type( 1 , '' ) ;
        expect( pin.values() ).toEqual( [ '1' , '' , '' , '' ] ) ;
    } ) ;
} ) ;

describe( 'a whole code in InputPin' , () =>
{
    test( 'goes in all the boxes, whichever receives it' , () =>
    {
        for ( const rank of [ 0 , 3 ] )
        {
            const pin = open( { pattern : '[0-9]' } ) ;

            pin.type( rank , '123456' ) ;

            expect( pin.values().join( '' ) ).toBe( '123456' ) ;
            expect( pin.calls.complete ).toEqual( [ '123456' ] ) ;
            expect( pin.calls.focus ).toEqual( [ 5 ] ) ;
        }
    } ) ;

    test( 'a part of a code goes on from its box, and never past the last' , () =>
    {
        const pin = open( { length : 4 } ) ;

        pin.type( 2 , '789' ) ;

        expect( pin.values() ).toEqual( [ '' , '' , '7' , '8' ] ) ;
    } ) ;

    test( 'pasted, without its separators nor what is too long' , () =>
    {
        const pin = open( { pattern : '[0-9]' } ) ;

        pin.paste( ' 123-456 78' ) ;

        expect( pin.values().join( '' ) ).toBe( '123456' ) ;
        expect( pin.calls.complete ).toEqual( [ '123456' ] ) ;
    } ) ;

    test( 'a paste with nothing to keep changes nothing' , () =>
    {
        const pin = open( { defaultValue : '12' , length : 4 , pattern : '[0-9]' } ) ;

        pin.paste( 'abc' ) ;

        expect( pin.values() ).toEqual( [ '1' , '2' , '' , '' ] ) ;
        expect( pin.calls.change ).toEqual( [] ) ;
    } ) ;

    test( 'a phone is offered the first box only, without a limit that cuts the code' , () =>
    {
        const boxes = open( {} ).boxes() ;

        expect( boxes.map( box => box.autoComplete ) ).toEqual( [ 'one-time-code' , 'off' , 'off' , 'off' , 'off' , 'off' ] ) ;
        expect( boxes.some( box => box.maxLength !== undefined ) ).toBe( false ) ;
    } ) ;

    test( 'a disabled field takes nothing' , () =>
    {
        const pin = open( { disabled : true } ) ;

        pin.type( 0 , '123456' ) ;
        pin.paste( '123456' ) ;

        expect( pin.values().join( '' ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'the value of InputPin' , () =>
{
    test( 'a number is read, `null` is empty' , () =>
    {
        expect( open( { length : 4 , value : 1234 } ).values() ).toEqual( [ '1' , '2' , '3' , '4' ] ) ;
        expect( open( { length : 4 , value : null } ).values() ).toEqual( [ '' , '' , '' , '' ] ) ;
    } ) ;
} ) ;

describe( 'the keyboard InputPin opens on a phone' , () =>
{
    const mode = props => open( props ).boxes()[ 0 ].inputMode ;

    test( 'digits, unless the pattern takes letters' , () =>
    {
        expect( mode( {} ) ).toBe( 'numeric' ) ;
        expect( mode( { type : 'number' } ) ).toBe( 'numeric' ) ;
        expect( mode( { pattern : '[0-9]' , type : 'password' } ) ).toBe( 'numeric' ) ;
        expect( mode( { pattern : '\\d' , type : 'password' } ) ).toBe( 'numeric' ) ;
        expect( mode( { pattern : '[0-9A-Z]' } ) ).toBe( 'text' ) ;
        expect( mode( { type : 'password' } ) ).toBe( 'text' ) ;
    } ) ;

    test( '`inputMode` chooses it' , () => expect( mode( { inputMode : 'tel' } ) ).toBe( 'tel' ) ) ;
} ) ;

describe( 'what a screen reader hears of InputPin' , () =>
{
    test( 'the label names the boxes, and leads to the first' , () =>
    {
        const html = markup( { id : 'code' , label : 'Code' } ) ;

        expect( html ).toContain( 'for="code"' ) ;
        expect( html ).toContain( 'aria-labelledby="code-label"' ) ;
        expect( count( html , 'id="code"' ) ).toBe( 1 ) ;
    } ) ;

    test( '`aria-label` names them, without a label' , () =>
        expect( count( markup( { 'aria-label' : 'Code' } ) , 'aria-label="Code"' ) ).toBe( 1 ) ) ;

    test( 'the error is on every box, and said at once' , () =>
    {
        const html = markup( { error : 'Wrong code' , id : 'code' , length : 4 } ) ;

        expect( count( html , 'aria-invalid="true"' ) ).toBe( 4 ) ;
        expect( count( html , 'aria-describedby="code-message"' ) ).toBe( 4 ) ;
        expect( html ).toContain( 'id="code-message" role="alert"' ) ;
    } ) ;

    test( 'the helper is on the first box only' , () =>
    {
        const html = markup( { helper : 'Six digits' , id : 'code' } ) ;

        expect( count( html , 'aria-describedby="code-message"' ) ).toBe( 1 ) ;
        expect( html ).not.toContain( 'aria-invalid="true"' ) ;
    } ) ;
} ) ;
