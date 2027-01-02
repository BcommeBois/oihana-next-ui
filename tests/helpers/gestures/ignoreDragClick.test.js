import { describe , expect , test } from 'bun:test' ;

import ignoreDragClick , { getDragDistance } from '../../../src/helpers/gestures/ignoreDragClick' ;

const fire = ( node , type , x , y , detail = 1 , pointerType = undefined ) =>
{
    const event = Object.assign( new Event( type , { cancelable : true } ) , { clientX : x , clientY : y , pointerType } ) ;

    Object.defineProperty( event , 'detail' , { value : detail } ) ;

    node.dispatchEvent( event ) ;

    return !event.defaultPrevented ;
} ;

const surface = () =>
{
    const node = new EventTarget() ;

    return { node , stop : ignoreDragClick( node ) } ;
} ;

describe( 'ignoreDragClick' , () =>
{
    test( 'a click passes, whatever pressed' , () =>
    {
        const { node } = surface() ;

        expect( fire( node , 'click' , 10 , 10 ) ).toBe( true ) ;

        fire( node , 'pointerdown' , 10 , 10 ) ;
        expect( fire( node , 'click' , 12 , 11 ) ).toBe( true ) ;
    } ) ;

    test( 'a finger and a pen may slip, a mouse hardly' , () =>
    {
        const { node } = surface() ;

        const slip = ( pointerType , x , y ) =>
        {
            fire( node , 'pointerdown' , 100 , 100 , 1 , pointerType ) ;
            return fire( node , 'click' , 100 + x , 100 + y , 1 , pointerType ) ;
        } ;

        for ( const pointerType of [ 'pen' , 'touch' ] )
        {
            for ( const by of [ 4 , 8 , 12 , 15 ] )
            {
                expect( [ slip( pointerType , by , 0 ) , slip( pointerType , 0 , -by ) ] ).toEqual( [ true , true ] ) ;
            }

            expect( [ slip( pointerType , 16 , 0 ) , slip( pointerType , 0 , -16 ) ] ).toEqual( [ false , false ] ) ;
        }

        expect( [ slip( 'mouse' , 3 , 3 ) , slip( 'mouse' , 4 , 0 ) , slip( 'mouse' , 0 , -4 ) ] ).toEqual( [ true , false , false ] ) ;
    } ) ;

    test( 'the device is the one of the press : a mouse after a finger' , () =>
    {
        const { node } = surface() ;

        fire( node , 'pointerdown' , 10 , 10 , 1 , 'touch' ) ;
        fire( node , 'pointerdown' , 10 , 10 , 1 , 'mouse' ) ;
        expect( fire( node , 'click' , 10 , 18 , 1 , 'mouse' ) ).toBe( false ) ;
    } ) ;

    test( 'a device that does not say its name is read as a mouse' , () =>
    {
        expect( [ undefined , '' , 'mouse' ].map( getDragDistance ) ).toEqual( [ 3 , 3 , 3 ] ) ;
    } ) ;

    test( 'a label clicks its field in turn, and both pass' , () =>
    {
        const { node } = surface() ;

        fire( node , 'pointerdown' , 100 , 100 , 1 , 'touch' ) ;
        expect( fire( node , 'click' , 108 , 100 ) ).toBe( true ) ;
        expect( fire( node , 'click' , 0 , 0 ) ).toBe( true ) ;
    } ) ;

    test( 'the click that ends a drag is cancelled, and it alone' , () =>
    {
        const { node } = surface() ;

        fire( node , 'pointerdown' , 10 , 10 ) ;
        expect( fire( node , 'click' , 10 , 90 ) ).toBe( false ) ;
        expect( fire( node , 'click' , 10 , 90 ) ).toBe( true ) ;

        fire( node , 'pointerdown' , 10 , 10 ) ;
        expect( fire( node , 'click' , 60 , 10 ) ).toBe( false ) ;

        fire( node , 'pointerdown' , 60 , 10 ) ;
        expect( fire( node , 'click' , 60 , 10 ) ).toBe( true ) ;
    } ) ;

    test( 'the keyboard passes, even after a press that clicked nothing' , () =>
    {
        const { node } = surface() ;

        fire( node , 'pointerdown' , 200 , 200 ) ;
        expect( fire( node , 'click' , 0 , 0 , 0 ) ).toBe( true ) ;
    } ) ;

    test( 'it stops listening' , () =>
    {
        const { node , stop } = surface() ;

        fire( node , 'pointerdown' , 10 , 10 ) ;
        stop() ;
        expect( fire( node , 'click' , 10 , 90 ) ).toBe( true ) ;
    } ) ;
} ) ;
