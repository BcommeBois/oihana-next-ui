import { describe , expect , test } from 'bun:test' ;

import selectionIntent , { SELECTION_OPEN , SELECTION_RANGE , SELECTION_TOGGLE } from '../../../src/helpers/selections/selectionIntent' ;

describe( 'selectionIntent' , () =>
{
    test( 'Shift makes a range, before anything else' , () =>
    {
        expect( selectionIntent( { shiftKey : true } ) ).toBe( SELECTION_RANGE ) ;
        expect( selectionIntent( { shiftKey : true , metaKey : true } , { boxes : true } ) ).toBe( SELECTION_RANGE ) ;
    } ) ;

    test( 'Cmd or Ctrl ticks, boxes shown or not' , () =>
    {
        expect( selectionIntent( { metaKey : true } ) ).toBe( SELECTION_TOGGLE ) ;
        expect( selectionIntent( { ctrlKey : true } ) ).toBe( SELECTION_TOGGLE ) ;
    } ) ;

    test( 'a plain click opens, or ticks while the boxes are shown' , () =>
    {
        expect( selectionIntent( {} ) ).toBe( SELECTION_OPEN ) ;
        expect( selectionIntent( undefined ) ).toBe( SELECTION_OPEN ) ;
        expect( selectionIntent( {} , { boxes : true } ) ).toBe( SELECTION_TOGGLE ) ;
    } ) ;

    test( 'a list that cannot be selected always opens' , () =>
    {
        expect( selectionIntent( { shiftKey : true } , { selectable : false } ) ).toBe( SELECTION_OPEN ) ;
        expect( selectionIntent( { metaKey : true } , { boxes : true , selectable : false } ) ).toBe( SELECTION_OPEN ) ;
    } ) ;
} ) ;
