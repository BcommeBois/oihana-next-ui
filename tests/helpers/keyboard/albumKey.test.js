import { describe , expect , test } from 'bun:test' ;

import albumKey from '../../../src/helpers/keyboard/albumKey' ;

const target = ( tagName , { type , zone = false } = {} ) => ( { closest : () => ( zone ? {} : null ) , tagName , type } ) ;

const press = ( key , on = target( 'SECTION' ) , held = {} ) => ( { key , target : on , ...held } ) ;

describe( 'albumKey' , () =>
{
    test( 'the arrows change the file, from the viewer, the player or one of its buttons' , () =>
    {
        expect( albumKey( press( 'ArrowLeft' ) ) ).toBe( 'previous' ) ;
        expect( albumKey( press( 'ArrowRight' ) ) ).toBe( 'next' ) ;
        expect( albumKey( press( 'ArrowRight' , target( 'BUTTON' ) ) ) ).toBe( 'next' ) ;
    } ) ;

    test( 'Home and End, unless what is shown has a beginning and an end' , () =>
    {
        expect( albumKey( press( 'Home' ) ) ).toBe( 'first' ) ;
        expect( albumKey( press( 'End' ) ) ).toBe( 'last' ) ;
        expect( albumKey( press( 'End' ) , { ends : false } ) ).toBeNull() ;
        expect( albumKey( press( 'ArrowRight' ) , { ends : false } ) ).toBe( 'next' ) ;
    } ) ;

    test( 'not on a slider, in a menu, in a field, nor held with another key' , () =>
    {
        expect( albumKey( press( 'ArrowRight' , target( 'INPUT' , { type : 'range' } ) ) ) ).toBeNull() ;
        expect( albumKey( press( 'ArrowRight' , target( 'BUTTON' , { zone : true } ) ) ) ).toBeNull() ;
        expect( albumKey( press( 'ArrowRight' , target( 'INPUT' , { type : 'search' } ) ) ) ).toBeNull() ;
        expect( albumKey( press( 'ArrowRight' , undefined , { altKey : true } ) ) ).toBeNull() ;
    } ) ;

    test( 'the other keys are not the album\'s' , () =>
    {
        expect( albumKey( press( 'j' ) ) ).toBeNull() ;
        expect( albumKey( press( ' ' ) ) ).toBeNull() ;
        expect( albumKey( press( 'ArrowUp' ) ) ).toBeNull() ;
    } ) ;
} ) ;
