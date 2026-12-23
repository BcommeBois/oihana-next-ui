import { describe , expect , test } from 'bun:test' ;

import nextIndex from '../../../src/helpers/keyboard/nextIndex' ;

describe( 'nextIndex' , () =>
{
    test( 'moves by one, by a page, and to the ends' , () =>
    {
        expect( nextIndex( 2 , 'ArrowDown' , 30 ) ).toBe( 3 ) ;
        expect( nextIndex( 2 , 'ArrowUp'   , 30 ) ).toBe( 1 ) ;
        expect( nextIndex( 2 , 'PageDown'  , 30 ) ).toBe( 12 ) ;
        expect( nextIndex( 12 , 'PageUp'   , 30 , { page : 5 } ) ).toBe( 7 ) ;
        expect( nextIndex( 2 , 'Home'      , 30 ) ).toBe( 0 ) ;
        expect( nextIndex( 2 , 'End'       , 30 ) ).toBe( 29 ) ;
    } ) ;

    test( 'stops at the ends' , () =>
    {
        expect( nextIndex( 0 , 'ArrowUp'   , 3 ) ).toBe( 0 ) ;
        expect( nextIndex( 2 , 'ArrowDown' , 3 ) ).toBe( 2 ) ;
        expect( nextIndex( 1 , 'PageDown'  , 3 ) ).toBe( 2 ) ;
    } ) ;

    test( 'ignores the other keys, and an empty list' , () =>
    {
        expect( nextIndex( 1 , 'Enter' , 3 ) ).toBeNull() ;
        expect( nextIndex( 1 , 'toString' , 3 ) ).toBeNull() ;
        expect( nextIndex( 0 , 'Home' , 0 ) ).toBeNull() ;
    } ) ;
} ) ;
