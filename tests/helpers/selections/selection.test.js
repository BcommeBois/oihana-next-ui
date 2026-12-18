import { describe , expect , test } from 'bun:test' ;

import selectionRange from '../../../src/helpers/selections/selectionRange' ;
import selectionState , { SELECTION_ALL , SELECTION_NONE , SELECTION_SOME } from '../../../src/helpers/selections/selectionState' ;

const KEYS = [ 'a' , 'b' , 'c' , 'd' , 'e' ] ;

describe( 'selectionRange' , () =>
{
    test( 'from the anchor to the key, both included, either way' , () =>
    {
        expect( selectionRange( KEYS , 'b' , 'd' ) ).toEqual( [ 'b' , 'c' , 'd' ] ) ;
        expect( selectionRange( KEYS , 'd' , 'b' ) ).toEqual( [ 'b' , 'c' , 'd' ] ) ;
        expect( selectionRange( KEYS , 'c' , 'c' ) ).toEqual( [ 'c' ] ) ;
    } ) ;

    test( 'no anchor, or an anchor out of the list : the key alone' , () =>
    {
        expect( selectionRange( KEYS , null , 'c' ) ).toEqual( [ 'c' ] ) ;
        expect( selectionRange( KEYS , 'x' , 'c' ) ).toEqual( [ 'c' ] ) ;
    } ) ;

    test( 'a key out of the list is still the key ; nothing is nothing' , () =>
    {
        expect( selectionRange( KEYS , 'a' , 'x' ) ).toEqual( [ 'x' ] ) ;
        expect( selectionRange( KEYS , 'a' , null ) ).toEqual( [] ) ;
        expect( selectionRange( null , 'a' , 'b' ) ).toEqual( [ 'b' ] ) ;
    } ) ;
} ) ;

describe( 'selectionState' , () =>
{
    test( 'all, some, none' , () =>
    {
        expect( selectionState( new Set( KEYS ) , KEYS ) ).toBe( SELECTION_ALL ) ;
        expect( selectionState( new Set( [ 'a' ] ) , KEYS ) ).toBe( SELECTION_SOME ) ;
        expect( selectionState( new Set( [ 'x' ] ) , KEYS ) ).toBe( SELECTION_NONE ) ;
    } ) ;

    test( 'keys selected elsewhere do not count' , () =>
    {
        expect( selectionState( new Set( [ 'a' , 'b' , 'x' ] ) , [ 'a' , 'b' ] ) ).toBe( SELECTION_ALL ) ;
    } ) ;

    test( 'an empty set or an empty selection is none' , () =>
    {
        expect( selectionState( new Set( [ 'a' ] ) , [] ) ).toBe( SELECTION_NONE ) ;
        expect( selectionState( new Set() , KEYS ) ).toBe( SELECTION_NONE ) ;
        expect( selectionState( null , KEYS ) ).toBe( SELECTION_NONE ) ;
    } ) ;
} ) ;
