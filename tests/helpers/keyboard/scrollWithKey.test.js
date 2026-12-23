import { describe , expect , test } from 'bun:test' ;

import scrollWithKey from '../../../src/helpers/keyboard/scrollWithKey' ;

const press = ( key , rest , node = { clientHeight : 100 , scrollHeight : 500 , scrollTop : 200 } ) =>
{
    let top       = null ;
    let prevented = false ;

    const event = { key , preventDefault : () => { prevented = true ; } , target : { tagName : 'SECTION' } , ...rest } ;

    const handled = scrollWithKey( event , node && { ...node , scrollTo : options => { top = options.top ; } } ) ;

    return { handled , prevented , top } ;
} ;

describe( 'scrollWithKey' , () =>
{
    test.each(
    [
        [ 'ArrowDown' , 240 ] ,
        [ 'ArrowUp' , 160 ] ,
        [ 'PageDown' , 290 ] ,
        [ 'PageUp' , 110 ] ,
        [ 'Home' , 0 ] ,
        [ 'End' , 500 ] ,
    ] )( '%s goes to %p' , ( key , top ) =>
    {
        expect( press( key ) ).toEqual( { handled : true , prevented : true , top } ) ;
    } ) ;

    test( 'the other keys, those of a field, and those with a modifier are left alone' , () =>
    {
        const left = { handled : false , prevented : false , top : null } ;

        expect( press( 'ArrowLeft' ) ).toEqual( left ) ;
        expect( press( 'End' , { metaKey : true } ) ).toEqual( left ) ;
        expect( press( 'End' , { target : { tagName : 'INPUT' } } ) ).toEqual( left ) ;
        expect( press( 'End' , {} , null ) ).toEqual( left ) ;
    } ) ;
} ) ;
