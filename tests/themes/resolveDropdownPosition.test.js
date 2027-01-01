import { describe , expect , test } from 'bun:test' ;

import resolveDropdownPosition from '../../src/themes/helpers/resolveDropdownPosition' ;
import toRem                   from '../../src/themes/helpers/toRem' ;

const trigger = { bottom : 440 , left : 100 , right : 200 , top : 400 } ;

const view = { panelHeight : 300 , panelWidth : 200 , viewportHeight : 800 , viewportWidth : 1000 } ;

describe( 'the side a panel opens on' , () =>
{
    test( 'is the one of before at the default size' , () =>
    {
        expect( resolveDropdownPosition( trigger , view ) ).toEqual( { direction : 'bottom' , placement : 'start' } ) ;
        expect( resolveDropdownPosition( trigger , { ...view , rootScale : 1 } ) ).toEqual( resolveDropdownPosition( trigger , view ) ) ;
    } ) ;

    test( 'counts a panel as large as its texts' , () =>
    {
        // 360 below, 400 above : 300 fits below, 390 above only.
        expect( resolveDropdownPosition( trigger , { ...view , rootScale : 1.3 } ).direction ).toBe( 'top' ) ;
    } ) ;
} ) ;

test( 'a size in pixels becomes a rem, a length of CSS stays' , () =>
{
    expect( toRem( 20 ) ).toBe( '1.25rem' ) ;
    expect( toRem( '2em' ) ).toBe( '2em' ) ;
    expect( toRem( undefined ) ).toBeUndefined() ;
} ) ;
