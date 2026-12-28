import { expect , test } from 'bun:test' ;

import isScrolledDown from '../../../src/helpers/gestures/isScrolledDown' ;

test( 'a scroll between the element and the surface, the surface included' , () =>
{
    const page    = { parentElement : null , scrollTop : 500 } ;
    const surface = { parentElement : page , scrollTop : 0 } ;
    const list    = { parentElement : surface , scrollTop : 0 } ;
    const row     = { parentElement : list , scrollTop : 0 } ;

    expect( isScrolledDown( row , surface ) ).toBe( false ) ;

    list.scrollTop = 12 ;
    expect( isScrolledDown( row , surface ) ).toBe( true ) ;

    list.scrollTop    = 0 ;
    surface.scrollTop = 4 ;
    expect( isScrolledDown( row , surface ) ).toBe( true ) ;
    expect( isScrolledDown( null , surface ) ).toBe( false ) ;
} ) ;
