import '../../support/react' ;

import { afterAll , describe , expect , mock , test } from 'bun:test' ;

import { useState } from 'react' ;

import * as dom from 'react-dom' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import InputPin from '../../../src/components/inputs/InputPin' ;

import { findElement , runHook } from '../../support/hook' ;

const actual = { ...dom } ;

let flush = null ;

// `runHook` draws, and not React DOM.
mock.module( 'react-dom' , () => ( { ...actual , flushSync : run => { run() ; flush?.() ; } } ) ) ;

afterAll( () => { mock.module( 'react-dom' , () => actual ) ; } ) ;

/** The field, its boxes in order, and what it called. `led` : a page holds the code, and may change it once whole. */
const open = ( { led , ...props } = {} ) =>
{
    const calls = { change : [] , complete : [] , focus : [] } ;

    let give ;
    let lock ;
    let resize ;

    const draw = () =>
    {
        const [ code , setCode ]     = useState( props.value ) ;
        const [ length , setLength ] = useState( props.length ) ;
        const [ disabled , setDisabled ] = useState( props.disabled ) ;

        give   = setCode ;
        lock   = setDisabled ;
        resize = setLength ;

        return InputPin
        ({
            onChange   : value => { calls.change.push( value ) ; if ( led?.late ) { setTimeout( () => setCode( value ) , led.late ) ; } else if ( led ) { setCode( led.write?.( value ) ?? value ) ; } } ,
            onComplete : value => { calls.complete.push( value ) ; if ( led?.after !== undefined ) { setCode( led.after ) ; } } ,
            ...props ,
            disabled ,
            length ,
            value      : led ? code : props.value ,
        }) ;
    } ;

    const hook = runHook( draw , undefined , { batched : Boolean( led ) } ) ;

    flush = hook.flush ;

    const boxes = () =>
    {
        const found = [] ;
        findElement( hook.current , ( { props : { autoComplete , ...box } , type } ) => { if ( type === 'input' ) { found.push( { autoComplete , ...box } ) ; } return false ; } ) ;
        return found ;
    } ;

    // One of them has the focus, and hears when it takes it.
    const page = Object.assign( new EventTarget() , { activeElement : null } ) ;

    const nodes = boxes().map( ( _box , rank ) =>
    ({
        focus : () =>
        {
            calls.focus.push( rank ) ;

            if ( page.activeElement !== nodes[ rank ] )
            {
                page.activeElement = nodes[ rank ] ;
                boxes()[ rank ].onFocus( { currentTarget : { select : () => {} } } ) ;
            }
        } ,
        ownerDocument : page ,
    }) ) ;

    boxes().forEach( ( box , rank ) => { box.ref( nodes[ rank ] ) ; } ) ;

    return {
        active : () => nodes.indexOf( page.activeElement ) ,
        boxes ,
        calls ,
        click  : rank => { nodes[ rank ].focus() ; boxes()[ rank ].onClick( { currentTarget : { select : () => {} } } ) ; } ,
        // `away` : the window is left, and the box is still the active one.
        blur   : ( rank , { away = false } = {} ) =>
        {
            page.activeElement = away ? nodes[ rank ] : null ;
            boxes()[ rank ].onBlur( { currentTarget : nodes[ rank ] , relatedTarget : null } ) ;
        } ,
        /** Something happens on the page, out of the field. */
        away   : name => page.dispatchEvent( new Event( name ) ) ,
        // A box that is disabled loses the focus.
        lock   : disabled => { lock( disabled ) ; hook.flush?.() ; if ( disabled ) { page.activeElement = null ; } } ,
        erase  : rank => boxes()[ rank ].onKeyDown( { key : 'Backspace' , preventDefault : () => {} } ) ,
        press  : ( rank , key , form = null ) => boxes()[ rank ].onKeyDown( { currentTarget : { form } , key , preventDefault : () => {} } ) ,
        paste  : ( text , rank = 0 ) => boxes()[ rank ].onPaste( { clipboardData : { getData : () => text } , preventDefault : () => {} } ) ,
        // As a browser and React do : `onChange` is not called when the text is the same.
        type   : ( rank , value , { caret = value.length , data , isComposing } = {} ) =>
        {
            const box   = boxes()[ rank ] ;
            const event = { nativeEvent : { data , isComposing } , target : { selectionStart : caret , value } } ;

            box.onInput( event ) ;

            if ( value !== box.value )
            {
                box.onChange( event ) ;
            }
        } ,
        give   : value => give( value ) ,
        resize : length => resize( length ) ,
        values : () => boxes().map( box => box.value ) ,
    } ;
} ;

const tick = () => new Promise( resolve => { setTimeout( resolve , 5 ) ; } ) ;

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

    test( 'over a whole code : each character goes to the next box, and the code is said once' , () =>
    {
        const pin = open( { defaultValue : '112233' } ) ;

        [ ...'123456' ].forEach( ( char , rank ) => { pin.type( rank , char ) ; } ) ;

        expect( pin.values().join( '' ) ).toBe( '123456' ) ;
        expect( pin.calls.focus ).toEqual( [ 1 , 2 , 3 , 4 , 5 , 5 ] ) ;
        expect( pin.calls.complete ).toEqual( [ '123456' ] ) ;
    } ) ;

    test( 'over a whole code that ends the same, the code is said too' , () =>
    {
        const pin = open( { defaultValue : '114' , length : 3 } ) ;

        [ ...'124' ].forEach( ( char , rank ) => { pin.type( rank , char ) ; } ) ;

        expect( pin.calls.complete ).toEqual( [ '124' ] ) ;
    } ) ;

    test( 'one character corrected in a whole code : the code is said' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.click( 1 ) ;
        pin.type( 1 , '9' ) ;

        expect( pin.calls.complete ).toEqual( [ '1934' ] ) ;
    } ) ;

    test.each
    ( [
        [ 'an arrow'          , pin => pin.press( 1 , 'ArrowRight' ) ] ,
        [ 'the Tab key'       , pin => pin.press( 1 , 'Tab' ) ] ,
    ] )( 'the first character, then %s, then another : the code is said' , ( _ , move ) =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.type( 0 , '9' ) ;
        expect( pin.calls.complete ).toEqual( [] ) ;

        move( pin ) ;
        pin.type( 2 , '8' ) ;

        expect( pin.calls.complete ).toEqual( [ '9284' ] ) ;
    } ) ;

    test.each( [ [ 'a leave' , pin => pin.blur( 1 ) ] , [ 'Enter' , pin => pin.press( 1 , 'Enter' ) ] ] )( 'the first character alone, then %s : the code is said, once' , ( _ , end ) =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        end( pin ) ;
        expect( pin.calls.complete ).toEqual( [] ) ;

        pin.type( 0 , '9' ) ;
        end( pin ) ;
        end( pin ) ;

        expect( pin.calls.complete ).toEqual( [ '9234' ] ) ;
    } ) ;

    test( 'a code typed in part says nothing : the window left to read it, an Enter that sends a form, a box emptied' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.type( 0 , '9' ) ;
        pin.blur( 1 , { away : true } ) ;
        pin.press( 1 , 'Enter' , { elements : [ { type : 'submit' } ] } ) ;
        expect( pin.calls.complete ).toEqual( [] ) ;

        [ ...'876' ].forEach( ( char , rank ) => { pin.type( rank + 1 , char ) ; } ) ;
        expect( pin.calls.complete ).toEqual( [ '9876' ] ) ;

        pin.type( 0 , '1' ) ;
        pin.erase( 1 ) ;
        pin.blur( 1 ) ;
        expect( pin.calls.complete ).toEqual( [ '9876' ] ) ;
    } ) ;

    test( 'a key too many, held down or not, changes nothing' , () =>
    {
        const pin = open( { length : 3 } ) ;

        [ '1' , '2' , '3' ].forEach( ( char , rank ) => { pin.type( rank , char ) ; } ) ;
        pin.type( 2 , '33' ) ;
        pin.type( 2 , '34' ) ;
        pin.type( 2 , '4' ) ;

        expect( pin.values().join( '' ) ).toBe( '123' ) ;
        expect( pin.calls.complete ).toEqual( [ '123' ] ) ;

        pin.click( 2 ) ;
        pin.type( 2 , '4' ) ;

        expect( pin.calls.complete ).toEqual( [ '123' , '124' ] ) ;
    } ) ;

    test( 'the end of a composition is not a second character' , () =>
    {
        const pin = open( { defaultValue : '12' , length : 3 } ) ;

        pin.type( 2 , '3' , { isComposing : true } ) ;
        pin.type( 2 , '3' , { isComposing : true } ) ;

        expect( pin.calls.complete ).toEqual( [ '123' ] ) ;
    } ) ;

    test( 'a character erased then written again makes a whole code' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.erase( 1 ) ;
        pin.type( 1 , '9' ) ;

        expect( pin.calls.complete ).toEqual( [ '1934' ] ) ;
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

    test( 'goes in all the boxes, over a character that was there' , () =>
    {
        // Where it was written : after the character, before it, in its place.
        const cases =
        [
            [ 5 , '6654321' , undefined ] ,
            [ 0 , '1654321' , undefined ] ,
            [ 0 , '6543211' , 6 ] ,
            [ 0 , '1543211' , 6 , '154321' ] ,
            [ 0 , '654321'  , undefined ] ,
            [ 0 , '1654 321' , undefined ] ,
        ] ;

        for ( const [ rank , value , caret , code = '654321' ] of cases )
        {
            const pin = open( { defaultValue : '123456' , pattern : '[0-9]' } ) ;

            pin.type( rank , value , { caret } ) ;

            expect( pin.values().join( '' ) ).toBe( code ) ;
            expect( pin.calls.complete ).toEqual( [ code ] ) ;
        }
    } ) ;

    test( 'a part of a code written in place of a character keeps all of it' , () =>
    {
        const pin = open( { defaultValue : '1' } ) ;

        pin.type( 0 , '123' , { data : '123' } ) ;
        expect( pin.values().join( '' ) ).toBe( '123' ) ;

        pin.type( 2 , '34' , { data : '34' } ) ;
        expect( pin.values().join( '' ) ).toBe( '1234' ) ;
    } ) ;

    test( 'a part of a code goes on from its box, and never past the last' , () =>
    {
        const pin = open( { length : 4 } ) ;

        pin.type( 2 , '789' ) ;

        expect( pin.values() ).toEqual( [ '' , '' , '7' , '8' ] ) ;
    } ) ;

    test( 'a part of a code pasted goes on from its box too' , () =>
    {
        const pin = open( { defaultValue : '12' } ) ;

        pin.paste( '78' , 2 ) ;

        expect( pin.values() ).toEqual( [ '1' , '2' , '7' , '8' , '' , '' ] ) ;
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

    test( 'a field that is only read keeps its code' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 , readOnly : true } ) ;

        pin.erase( 1 ) ;
        pin.paste( '9876' ) ;
        pin.type( 0 , '9' ) ;

        expect( pin.values().join( '' ) ).toBe( '1234' ) ;
        expect( pin.calls ).toEqual( { change : [] , complete : [] , focus : [] } ) ;
        expect( pin.boxes().every( box => box.readOnly ) ).toBe( true ) ;
    } ) ;
} ) ;

describe( 'the value of InputPin' , () =>
{
    test( 'a number is read, `null` is empty' , () =>
    {
        expect( open( { length : 4 , value : 1234 } ).values() ).toEqual( [ '1' , '2' , '3' , '4' ] ) ;
        expect( open( { length : 4 , value : null } ).values() ).toEqual( [ '' , '' , '' , '' ] ) ;
    } ) ;

    test( 'led by the page, an empty box in the middle stays there' , async () =>
    {
        const pin = open( { led : {} , length : 4 , value : '1234' } ) ;

        pin.erase( 1 ) ;
        await tick() ;
        expect( pin.values() ).toEqual( [ '1' , '' , '3' , '4' ] ) ;

        pin.type( 1 , '9' ) ;
        await tick() ;
        expect( pin.values() ).toEqual( [ '1' , '9' , '3' , '4' ] ) ;
        expect( pin.calls.change ).toEqual( [ '134' , '1934' ] ) ;
    } ) ;

    test( 'a page that empties the code once whole empties the boxes' , async () =>
    {
        const pin = open( { led : { after : '' } , length : 4 , value : '' } ) ;

        pin.paste( '1234' ) ;
        await tick() ;

        expect( pin.calls.complete ).toEqual( [ '1234' ] ) ;
        expect( pin.values() ).toEqual( [ '' , '' , '' , '' ] ) ;
        expect( pin.active() ).toBe( 0 ) ;
    } ) ;

    test( 'a code emptied by its reader leaves the focus where it is' , async () =>
    {
        const pin = open( { led : {} , length : 4 , value : '' } ) ;

        pin.type( 0 , '1' ) ;
        await tick() ;
        pin.erase( 1 ) ;
        pin.click( 2 ) ;
        await tick() ;

        expect( pin.values().join( '' ) ).toBe( '' ) ;
        expect( pin.active() ).toBe( 2 ) ;
    } ) ;

    test.each( [ '' , '1234' ] )( 'a page that is late to answer, from "%s", takes nothing back from who types' , async value =>
    {
        const pin = open( { led : { late : 12 } , length : 4 , value } ) ;

        for ( const [ rank , char ] of [ ...'9876' ].entries() )
        {
            pin.type( rank , char ) ;
            await tick() ;
        }

        await new Promise( resolve => { setTimeout( resolve , 30 ) ; } ) ;

        expect( pin.values().join( '' ) ).toBe( '9876' ) ;
        expect( pin.calls.complete ).toEqual( [ '9876' ] ) ;
    } ) ;

    test( 'a page that is late to answer keeps a pasted code on screen' , async () =>
    {
        const pin = open( { led : { late : 20 } , length : 4 , value : '' } ) ;

        pin.paste( '1234' ) ;
        await tick() ;
        expect( pin.values().join( '' ) ).toBe( '1234' ) ;

        await new Promise( resolve => { setTimeout( resolve , 30 ) ; } ) ;
        expect( pin.values().join( '' ) ).toBe( '1234' ) ;
        expect( pin.calls.complete ).toEqual( [ '1234' ] ) ;
    } ) ;

    test( 'a Backspace in empty boxes does not stop the page from emptying the next code' , async () =>
    {
        const pin = open( { led : { after : '' } , length : 4 , value : '' } ) ;

        pin.erase( 0 ) ;
        await tick() ;
        pin.paste( '1234' ) ;
        await tick() ;

        expect( pin.values().join( '' ) ).toBe( '' ) ;
        expect( pin.active() ).toBe( 0 ) ;
    } ) ;

    test( 'disabled while the code is checked, the field gives the focus back, if it had it' , () =>
    {
        const pin = open( { defaultValue : '12' , length : 3 } ) ;

        pin.lock( true ) ;
        pin.lock( false ) ;
        expect( pin.active() ).toBe( -1 ) ;

        pin.click( 2 ) ;
        pin.type( 2 , '3' ) ;
        pin.lock( true ) ;
        pin.lock( false ) ;
        expect( pin.active() ).toBe( 0 ) ;
    } ) ;

    test( 'in the box it was in, for a code that is not whole, and not once the reader went elsewhere' , () =>
    {
        const pin = open( { defaultValue : '12' , length : 3 } ) ;

        pin.click( 1 ) ;
        pin.lock( true ) ;
        pin.lock( false ) ;
        expect( pin.active() ).toBe( 1 ) ;

        for ( const name of [ 'pointerdown' , 'focusin' ] )
        {
            pin.click( 1 ) ;
            pin.lock( true ) ;
            pin.away( name ) ;
            pin.lock( false ) ;
            expect( pin.active() ).toBe( -1 ) ;
        }
    } ) ;

    test( 'emptied while it is disabled, the field takes the focus back in the first box' , async () =>
    {
        const pin = open( { led : {} , length : 3 , value : '12' } ) ;

        pin.click( 1 ) ;
        pin.lock( true ) ;
        await tick() ;
        pin.give( '' ) ;
        await tick() ;
        pin.lock( false ) ;
        await tick() ;

        expect( pin.active() ).toBe( 0 ) ;
    } ) ;

    test( 'a page that writes the code its own way has it said too' , async () =>
    {
        const pin = open( { led : { write : value => value.toUpperCase() } , length : 4 , value : 'ABCD' } ) ;

        pin.type( 0 , 'x' ) ;
        await tick() ;
        pin.blur( 1 ) ;

        expect( pin.calls.complete ).toEqual( [ 'XBCD' ] ) ;
    } ) ;

    test( 'without a `value`, the boxes follow `length`' , () =>
    {
        const pin = open( { defaultValue : '1234' , length : 4 } ) ;

        pin.resize( 6 ) ;
        expect( pin.values() ).toEqual( [ '1' , '2' , '3' , '4' , '' , '' ] ) ;

        pin.resize( 3 ) ;
        expect( pin.values() ).toEqual( [ '1' , '2' , '3' ] ) ;
    } ) ;

    test( 'the `onBlur` of the page is called' , () =>
    {
        const heard = [] ;

        open( { onBlur : () => heard.push( 'blur' ) } ).blur( 0 ) ;

        expect( heard ).toEqual( [ 'blur' ] ) ;
    } ) ;

    test( 'the `onInput` of the page is called' , () =>
    {
        const heard = [] ;

        open( { onInput : ( { target } ) => heard.push( target.value ) } ).type( 0 , '1' ) ;

        expect( heard ).toEqual( [ '1' ] ) ;
    } ) ;

    test( 'a form is sent the code in one piece' , () =>
    {
        const html = markup( { defaultValue : '1234' , length : 4 , name : 'code' } ) ;

        expect( count( html , 'name="code"' ) ).toBe( 1 ) ;
        expect( html ).toContain( '<input type="hidden" name="code" value="1234"/>' ) ;
        expect( markup( {} ) ).not.toContain( 'hidden' ) ;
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

    test( 'what the page says of the boxes is kept' , () =>
    {
        const html = markup( { 'aria-describedby' : 'hint' , 'aria-invalid' : true , helper : 'Four digits' , id : 'code' , length : 4 } ) ;

        expect( count( html , 'aria-describedby="hint code-message"' ) ).toBe( 1 ) ;
        expect( count( html , 'aria-describedby="hint"' ) ).toBe( 3 ) ;
        expect( count( html , 'aria-invalid="true"' ) ).toBe( 4 ) ;
    } ) ;

    test( 'the label is there in a fieldset too' , () =>
    {
        const html = markup( { id : 'code' , label : 'Code' , legend : 'Safety' , useFieldset : true } ) ;

        expect( html ).toContain( 'aria-labelledby="code-label"' ) ;
        expect( html ).toContain( '>Code</span></label>' ) ;
        expect( html ).toContain( 'Safety' ) ;
    } ) ;
} ) ;
