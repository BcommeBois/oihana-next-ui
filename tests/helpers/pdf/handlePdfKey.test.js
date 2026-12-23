import { describe , expect , test } from 'bun:test' ;

import handlePdfKey from '../../../src/helpers/pdf/handlePdfKey' ;

const press = ( key , { event , options , page = 3 } = {} ) =>
{
    const calls = [] ;

    const call = name => value => calls.push( value === undefined ? name : `${ name } ${ value }` ) ;

    const pressed = { key , preventDefault : () => calls.push( 'prevented' ) , target : { tagName : 'SECTION' } , ...event } ;

    const reader = { goTo : call( 'goTo' ) , openSearch : call( 'search' ) , page , rotate : call( 'rotate' ) , toggleFullscreen : call( 'cover' ) , zoomIn : call( 'in' ) , zoomOut : call( 'out' ) } ;

    return { answered : handlePdfKey( pressed , reader , options ) , calls } ;
} ;

describe( 'handlePdfKey' , () =>
{
    test.each(
    [
        [ 'PageDown' , 'goTo 4' ] , [ 'PageUp' , 'goTo 2' ] , [ 'Home' , 'goTo 1' ] , [ 'End' , 'goTo Infinity' ] ,
        [ '+' , 'in' ] , [ '=' , 'in' ] , [ '-' , 'out' ] , [ 'r' , 'rotate' ] , [ 'R' , 'rotate' ] , [ 'f' , 'cover' ] ,
    ] )( '%p : %p' , ( key , expected ) =>
    {
        expect( press( key ) ).toEqual( { answered : true , calls : [ 'prevented' , expected ] } ) ;
    } ) ;

    test( 'Ctrl or ⌘ with F searches ; the other combinations are the browser’s' , () =>
    {
        expect( press( 'f' , { event : { ctrlKey : true } } ).calls ).toEqual( [ 'prevented' , 'search' ] ) ;
        expect( press( 'F' , { event : { metaKey : true } } ).calls ).toEqual( [ 'prevented' , 'search' ] ) ;
        expect( press( 'r' , { event : { metaKey : true } } ) ).toEqual( { answered : false , calls : [] } ) ;
        expect( press( 'r' , { event : { altKey : true } } ).calls ).toEqual( [] ) ;
    } ) ;

    test( 'not while typing, nor twice, nor for a key it does not have' , () =>
    {
        expect( press( 'r' , { event : { target : { tagName : 'INPUT' , type : 'text' } } } ).calls ).toEqual( [] ) ;
        expect( press( 'r' , { event : { defaultPrevented : true } } ).calls ).toEqual( [] ) ;
        expect( press( 'x' ).answered ).toBe( false ) ;
        expect( press( 'toString' ).answered ).toBe( false ) ;
    } ) ;

    test( 'the full screen : left to what is around, and once for a key held down' , () =>
    {
        expect( press( 'f' , { options : { fullscreen : false } } ) ).toEqual( { answered : false , calls : [] } ) ;
        expect( press( 'f' , { event : { repeat : true } } ).calls ).toEqual( [ 'prevented' ] ) ;
        expect( press( 'PageDown' , { event : { repeat : true } } ).calls ).toEqual( [ 'prevented' , 'goTo 4' ] ) ;
    } ) ;
} ) ;
