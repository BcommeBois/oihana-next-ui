import { describe , expect , test } from 'bun:test' ;

import { carriesType , draggedValues , startDrag } from '../../../src/helpers/drag/dragPayload' ;

const TYPE = 'application/x-books' ;

/**
 * A `dataTransfer` that keeps what it is given.
 */
const makeTransfer = ( data = {} ) =>
{
    const store = { ...data } ;

    return {
        effectAllowed : 'uninitialized' ,
        getData       : type => store[ type ] ?? '' ,
        setData       : ( type , value ) => { store[ type ] = value ; } ,
        get types ()
        {
            return Object.keys( store ) ;
        } ,
    } ;
} ;

describe( 'startDrag' , () =>
{
    test( 'the values joined under the type, a move by default' , () =>
    {
        const event = { dataTransfer : makeTransfer() } ;

        expect( startDrag( event , TYPE , [ 'a' , 42 , '' , null ] ) ).toBe( true ) ;
        expect( event.dataTransfer.getData( TYPE ) ).toBe( 'a,42' ) ;
        expect( event.dataTransfer.effectAllowed ).toBe( 'move' ) ;
    } ) ;

    test( 'one value, another effect and separator' , () =>
    {
        const event = { dataTransfer : makeTransfer() } ;

        startDrag( event , TYPE , 'x' , { effect : 'copy' , separator : '|' } ) ;

        expect( event.dataTransfer.getData( TYPE ) ).toBe( 'x' ) ;
        expect( event.dataTransfer.effectAllowed ).toBe( 'copy' ) ;
    } ) ;

    test( 'nothing to carry, nothing started' , () =>
    {
        expect( startDrag( { dataTransfer : makeTransfer() } , TYPE , [] ) ).toBe( false ) ;
        expect( startDrag( {} , TYPE , [ 'a' ] ) ).toBe( false ) ;
        expect( startDrag( { dataTransfer : makeTransfer() } , '' , [ 'a' ] ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'carriesType' , () =>
{
    test( 'answers from the types' , () =>
    {
        expect( carriesType( { dataTransfer : makeTransfer( { [ TYPE ] : 'a' } ) } , TYPE ) ).toBe( true ) ;
        expect( carriesType( { dataTransfer : makeTransfer( { Files : '' } ) } , TYPE ) ).toBe( false ) ;
        expect( carriesType( {} , TYPE ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'draggedValues' , () =>
{
    const event = { dataTransfer : makeTransfer( { [ TYPE ] : '12,x7,,34' } ) } ;

    test( 'the values, empty ones left out' , () =>
    {
        expect( draggedValues( event , TYPE ) ).toEqual( [ '12' , 'x7' , '34' ] ) ;
    } ) ;

    test( 'accept as a pattern or a function' , () =>
    {
        expect( draggedValues( event , TYPE , { accept : /^\d+$/ } ) ).toEqual( [ '12' , '34' ] ) ;
        expect( draggedValues( event , TYPE , { accept : value => value.startsWith( 'x' ) } ) ).toEqual( [ 'x7' ] ) ;
    } ) ;

    test( 'none from another type or no event' , () =>
    {
        expect( draggedValues( event , 'text/plain' ) ).toEqual( [] ) ;
        expect( draggedValues( null , TYPE ) ).toEqual( [] ) ;
    } ) ;
} ) ;
