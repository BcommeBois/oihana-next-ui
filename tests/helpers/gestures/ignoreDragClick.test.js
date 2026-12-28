import { describe , expect , test } from 'bun:test' ;

import ignoreDragClick from '../../../src/helpers/gestures/ignoreDragClick' ;

const fire = ( node , type , x , y , detail = 1 ) =>
{
    const event = Object.assign( new Event( type , { cancelable : true } ) , { clientX : x , clientY : y } ) ;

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
