import { describe , expect , test } from 'bun:test' ;

import focusFirst from '../../../src/helpers/keyboard/focusFirst' ;

describe( 'focusFirst' , () =>
{
    test( 'gives the focus without scrolling the page' , () =>
    {
        const calls = [] ;

        expect( focusFirst( { querySelector : () => ( { focus : options => calls.push( options ) } ) } ) ).toBe( true ) ;
        expect( calls ).toEqual( [ { preventScroll : true } ] ) ;
    } ) ;

    test( 'does nothing when there is nothing to focus' , () =>
    {
        expect( focusFirst( { querySelector : () => null } ) ).toBe( false ) ;
        expect( focusFirst( null ) ).toBe( false ) ;
    } ) ;
} ) ;
