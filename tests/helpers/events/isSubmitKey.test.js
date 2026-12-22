import { describe , expect , test } from 'bun:test' ;

import isSubmitKey from '../../../src/helpers/events/isSubmitKey' ;

const dialog = { name : 'form' } ;
const other  = { name : 'over' } ;

const press = ( { target , ...event } = {} ) => (
{
    key           : 'Enter' ,
    currentTarget : { closest : () => dialog } ,
    target        : { tagName : 'INPUT' , type : 'text' , closest : () => dialog , ...target } ,
    ...event ,
} ) ;

describe( 'isSubmitKey' , () =>
{
    test( 'Enter in a one-line field submits' , () =>
    {
        expect( isSubmitKey( press() ) ).toBe( true ) ;
        expect( isSubmitKey( press( { target : { type : 'email' } } ) ) ).toBe( true ) ;
    } ) ;

    test( 'another key, or Enter with a modifier, does not' , () =>
    {
        expect( isSubmitKey( press( { key : 'a' } ) ) ).toBe( false ) ;
        expect( isSubmitKey( press( { shiftKey : true } ) ) ).toBe( false ) ;
        expect( isSubmitKey( press( { metaKey : true } ) ) ).toBe( false ) ;
    } ) ;

    test( 'nor in a text area, on a button or a box' , () =>
    {
        expect( isSubmitKey( press( { target : { tagName : 'TEXTAREA' , type : 'textarea' } } ) ) ).toBe( false ) ;
        expect( isSubmitKey( press( { target : { tagName : 'BUTTON' , type : 'button' } } ) ) ).toBe( false ) ;
        expect( isSubmitKey( press( { target : { type : 'checkbox' } } ) ) ).toBe( false ) ;
    } ) ;

    test( 'nor when a field took it, nor while a character is composed' , () =>
    {
        expect( isSubmitKey( press( { defaultPrevented : true } ) ) ).toBe( false ) ;
        expect( isSubmitKey( press( { nativeEvent : { isComposing : true } } ) ) ).toBe( false ) ;
    } ) ;

    test( 'nor in a dialog opened over the form' , () =>
    {
        expect( isSubmitKey( press( { target : { closest : () => other } } ) ) ).toBe( false ) ;
    } ) ;

    test( 'nothing given is no' , () =>
    {
        expect( isSubmitKey( undefined ) ).toBe( false ) ;
    } ) ;
} ) ;
