import { describe , expect , test } from 'bun:test' ;

import isModifiedClick from '../../../src/helpers/events/isModifiedClick' ;

describe( 'isModifiedClick' , () =>
{
    test( 'a plain click of the main button is the page’s' , () =>
    {
        expect( isModifiedClick( { button : 0 } ) ).toBe( false ) ;
        expect( isModifiedClick( {} ) ).toBe( false ) ;
        expect( isModifiedClick( null ) ).toBe( false ) ;
    } ) ;

    test( 'a key held, or another button, is the browser’s' , () =>
    {
        for ( const key of [ 'metaKey' , 'ctrlKey' , 'shiftKey' , 'altKey' ] )
        {
            expect( isModifiedClick( { button : 0 , [ key ] : true } ) ).toBe( true ) ;
        }

        expect( isModifiedClick( { button : 1 } ) ).toBe( true ) ;
        expect( isModifiedClick( { button : 2 } ) ).toBe( true ) ;
    } ) ;
} ) ;
