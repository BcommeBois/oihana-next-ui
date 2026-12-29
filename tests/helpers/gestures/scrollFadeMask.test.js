import { describe , expect , test } from 'bun:test' ;

import scrollFadeMask from '../../../src/helpers/gestures/scrollFadeMask' ;

const LEFT  = 'transparent,black 20px' ;
const RIGHT = 'black calc(100% - 20px),transparent' ;

/** 200 px seen of 500 : 300 are hidden. */
const at = ( scrollLeft , rtl = false ) => scrollFadeMask( { clientWidth : 200 , rtl , scrollLeft , scrollWidth : 500 } ) ;

const sides = mask => [ mask.includes( LEFT ) , mask.includes( RIGHT ) ] ;

describe( 'scrollFadeMask' , () =>
{
    test( 'fades where more is hidden, and on that side only' , () =>
    {
        expect( sides( at( 0 ) ) ).toEqual( [ false , true ] ) ;
        expect( sides( at( 150 ) ) ).toEqual( [ true , true ] ) ;
        expect( sides( at( 300 ) ) ).toEqual( [ true , false ] ) ;
    } ) ;

    test( 'follows a page read from right to left' , () =>
    {
        expect( sides( at( 0 , true ) ) ).toEqual( [ true , false ] ) ;
        expect( sides( at( -150 , true ) ) ).toEqual( [ true , true ] ) ;
        expect( sides( at( -300 , true ) ) ).toEqual( [ false , true ] ) ;
    } ) ;

    test( 'fades a list at its top and its bottom' , () =>
    {
        const list = scrollTop => scrollFadeMask( { axis : 'y' , clientHeight : 200 , rtl : true , scrollHeight : 500 , scrollTop } ) ;

        expect( list( 150 ) ).toStartWith( 'linear-gradient(to bottom,' ) ;
        expect( sides( list( 0 ) ) ).toEqual( [ false , true ] ) ;
        expect( sides( list( 150 ) ) ).toEqual( [ true , true ] ) ;
        expect( sides( list( 300 ) ) ).toEqual( [ true , false ] ) ;
        expect( scrollFadeMask( { axis : 'y' , clientHeight : 200 , scrollHeight : 200 , scrollTop : 0 } ) ).toBe( '' ) ;
    } ) ;

    test( 'is empty when everything fits, a rounded pixel included' , () =>
    {
        expect( scrollFadeMask( { clientWidth : 200 , scrollLeft : 0 , scrollWidth : 200 } ) ).toBe( '' ) ;
        expect( scrollFadeMask( { clientWidth : 200 , scrollLeft : 0 , scrollWidth : 201 } ) ).toBe( '' ) ;
        expect( scrollFadeMask( { clientWidth : 200 , scrollLeft : 0 , scrollWidth : 204 , tolerance : 4 } ) ).toBe( '' ) ;
        expect( sides( at( 299.5 ) ) ).toEqual( [ true , false ] ) ;
    } ) ;
} ) ;
