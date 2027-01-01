import { expect , test } from 'bun:test' ;

import handleTextSizeKey from '../../../src/helpers/keyboard/handleTextSizeKey' ;

const press = ( key , { display , ...rest } = {} ) =>
{
    const calls = [] ;

    const shown = display === undefined ? { enlarge : () => calls.push( 'enlarge' ) , reduce : () => calls.push( 'reduce' ) , reset : () => calls.push( 'reset' ) } : display ;

    const answered = handleTextSizeKey( { key , preventDefault : () => calls.push( 'kept' ) , target : { tagName : 'SECTION' } , ...rest } , shown ) ;

    return { answered , calls } ;
} ;

test( 'plus, minus and zero, and the plus that needs no shift' , () =>
{
    expect( press( '+' ) ).toEqual( { answered : true , calls : [ 'kept' , 'enlarge' ] } ) ;
    expect( press( '=' ) ).toEqual( { answered : true , calls : [ 'kept' , 'enlarge' ] } ) ;
    expect( press( '-' ) ).toEqual( { answered : true , calls : [ 'kept' , 'reduce' ] } ) ;
    expect( press( '0' ) ).toEqual( { answered : true , calls : [ 'kept' , 'reset' ] } ) ;
} ) ;

test( 'the zoom of the browser, a field and a text of one size are left alone' , () =>
{
    const nothing = { answered : false , calls : [] } ;

    expect( press( '+' , { ctrlKey : true } ) ).toEqual( nothing ) ;
    expect( press( '-' , { metaKey : true } ) ).toEqual( nothing ) ;
    expect( press( '0' , { target : { tagName : 'INPUT' } } ) ).toEqual( nothing ) ;
    expect( press( '+' , { defaultPrevented : true } ) ).toEqual( nothing ) ;
    expect( press( '+' , { display : null } ) ).toEqual( nothing ) ;
    expect( press( 'toString' ) ).toEqual( nothing ) ;
} ) ;
