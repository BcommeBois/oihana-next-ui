import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import CropFields     from '../../src/components/media/cropper/CropFields' ;
import DualRangeInput from '../../src/components/ranges/DualRangeInput' ;
import Input          from '../../src/components/inputs/Input' ;
import InputClear     from '../../src/components/inputs/InputClear' ;
import InputCounter   from '../../src/components/inputs/InputCounter' ;
import InputEmail     from '../../src/components/inputs/InputEmail' ;
import InputPassword  from '../../src/components/inputs/InputPassword' ;

import { runHook } from '../support/hook' ;

/** The `autocomplete` of each field of a tree, `undefined` where there is none. */
const read = node => [ ...renderToStaticMarkup( node ).matchAll( /<input[^>]*>/g ) ].map( ( [ tag ] ) => tag.match( /autoComplete="([^"]*)"/i )?.[ 1 ] ) ;

describe( 'The suggestions of the browser' , () =>
{
    test( 'are off on an Input, and on the fields made of it' , () =>
    {
        expect( read( <Input /> ) ).toEqual( [ 'off' ] ) ;
        expect( read( <Input type="number" /> ) ).toEqual( [ 'off' ] ) ;
        expect( read( <InputClear /> ) ).toEqual( [ 'off' ] ) ;
        expect( read( <InputCounter /> ) ).toEqual( [ 'off' ] ) ;
    } ) ;

    test( 'are left to the browser for an e-mail, a password and a phone' , () =>
    {
        for ( const type of [ 'email' , 'password' , 'tel' ] )
        {
            expect( read( <Input type={ type } /> ) ).toEqual( [ undefined ] ) ;
        }
    } ) ;

    test( 'follow the caller' , () =>
    {
        expect( read( <Input autoComplete="on" /> ) ).toEqual( [ 'on' ] ) ;
        expect( read( <Input autoComplete="off" type="email" /> ) ).toEqual( [ 'off' ] ) ;
        expect( read( <Input autoComplete={ null } /> ) ).toEqual( [ undefined ] ) ;
        expect( read( <InputCounter autoComplete="on" /> ) ).toEqual( [ 'on' ] ) ;
        expect( read( <InputEmail /> ) ).toEqual( [ 'email' ] ) ;
    } ) ;

    test( 'do not change when a password is shown' , () =>
    {
        expect( read( <InputPassword /> ) ).toEqual( [ undefined ] ) ;
        expect( read( <InputPassword autoComplete="new-password" /> ) ).toEqual( [ 'new-password' ] ) ;

        const before = globalThis.requestAnimationFrame ;
        globalThis.requestAnimationFrame = () => 0 ;

        const field = runHook( () => InputPassword( {} ) ) ;

        field.current.props.actions.props.onClick() ;
        globalThis.requestAnimationFrame = before ;

        expect( field.current.props.type ).toBe( 'text' ) ;
        expect( read( field.current ) ).toEqual( [ undefined ] ) ;
        field.unmount() ;
    } ) ;

    test( 'are off on the fields that do not use Input' , () =>
    {
        expect( read( <DualRangeInput value={ {} } /> ) ).toEqual( [ 'off' , 'off' ] ) ;

        const state = { bounds : { height : 20 , width : 20 } , place : () => {} , rounded : { height : 10 , width : 10 , x : 0 , y : 0 } } ;

        expect( read( <CropFields id="crop" labels={ {} } state={ state } /> ) ).toEqual( [ 'off' , 'off' , 'off' , 'off' ] ) ;
    } ) ;
} ) ;
