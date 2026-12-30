import { afterAll , beforeEach , describe , expect , test } from 'bun:test' ;

import insertText  from '../../../src/helpers/inputs/insertText' ;
import replaceText from '../../../src/helpers/inputs/replaceText' ;

const kept = [ 'document' , 'InputEvent' ].map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

afterAll( () => { for ( const [ name , given ] of kept ) { given ? Object.defineProperty( globalThis , name , given ) : delete globalThis[ name ] ; } } ) ;

/** A field that has only what the functions ask of one. */
const createField = ( value , selectionStart = value.length , selectionEnd = selectionStart , props = {} ) =>
{
    const field =
    {
        disabled          : false ,
        dispatchEvent     : () => { field.heard++ ; } ,
        focus             : () => { document.activeElement = field ; } ,
        heard             : 0 ,
        matches           : selector => selector === ':disabled' && field.disabled ,
        maxLength         : -1 ,
        readOnly          : false ,
        selectionDirection : 'none' ,
        selectionEnd ,
        selectionStart ,
        setRangeText      : ( text , start , end ) => { field.value = field.value.slice( 0 , start ) + text + field.value.slice( end ) ; } ,
        setSelectionRange : ( start , end ) => { field.selectionStart = start ; field.selectionEnd = end ; } ,
        value ,
        ...props ,
    } ;

    return field ;
} ;

const state = ( { heard , selectionEnd , selectionStart , value } ) => [ value , selectionStart , selectionEnd , heard ] ;

beforeEach( () =>
{
    globalThis.document   = { activeElement : null } ;
    globalThis.InputEvent = class {} ;
} ) ;

describe( 'insertText' , () =>
{
    test.each
    ( [
        [ 'at the start'   , [ 'abc' , 0 ]     , [ 'X-abc' , 2 , 2 , 1 ] ] ,
        [ 'in the middle'  , [ 'abc' , 1 ]     , [ 'aX-bc' , 3 , 3 , 1 ] ] ,
        [ 'at the end'     , [ 'abc' ]         , [ 'abcX-' , 5 , 5 , 1 ] ] ,
        [ 'over the selection' , [ 'abc' , 1 , 3 ] , [ 'aX-' , 3 , 3 , 1 ] ] ,
    ] )
    ( '%s' , ( _ , given , expected ) =>
    {
        const field = createField( ...given ) ;

        expect( insertText( field , 'X-' ) ).toBe( true ) ;
        expect( state( field ) ).toEqual( expected ) ;
        expect( document.activeElement ).toBe( field ) ;
    } ) ;

    test( 'selects the part to write over' , () =>
    {
        const field = createField( 'a' ) ;

        insertText( field , '\r\n# Title' , { select : 'Title' } ) ;
        expect( state( field ) ).toEqual( [ 'a\n# Title' , 4 , 9 , 1 ] ) ;

        insertText( field , 'xyz' , { select : [ 1 , 2 ] } ) ;
        expect( state( field ) ).toEqual( [ 'a\n# xyz' , 5 , 6 , 2 ] ) ;

        insertText( field , 'b' , { select : 'none' } ) ;
        expect( field.selectionStart ).toBe( 6 ) ;
    } ) ;

    test( 'nothing in a field that is not to be written in' , () =>
    {
        for ( const props of [ { disabled : true } , { readOnly : true } ] )
        {
            const field = createField( 'a' , 1 , 1 , props ) ;

            expect( insertText( field , 'b' ) ).toBe( false ) ;
            expect( state( field ) ).toEqual( [ 'a' , 1 , 1 , 0 ] ) ;
        }

        expect( insertText( null , 'b' ) ).toBe( false ) ;
        expect( insertText( createField( 'a' ) , '' ) ).toBe( false ) ;
    } ) ;

    test( 'no more than the field takes' , () =>
    {
        const field = createField( 'abc' , 1 , 2 , { maxLength : 4 } ) ;

        insertText( field , 'XYZ' ) ;
        expect( field.value ).toBe( 'aXYc' ) ;
    } ) ;

    test( 'lets the browser write it, for Ctrl+Z' , () =>
    {
        const asked = [] ;
        const field = createField( 'a' , 0 , 1 ) ;

        document.execCommand = ( ...given ) => asked.push( given ) > 0 ;

        insertText( field , 'b' ) ;
        field.setSelectionRange( 0 , 1 ) ;
        insertText( field , '' ) ;

        expect( asked ).toEqual( [ [ 'insertText' , false , 'b' ] , [ 'delete' , false , '' ] ] ) ;
        expect( field.heard ).toBe( 0 ) ;
    } ) ;
} ) ;

test( 'never writes in another field than its own' , () =>
{
    const other = createField( 'other' ) ;
    const field = createField( 'a' , 1 , 1 , { focus : () => {} } ) ;

    document.activeElement = other ;
    document.execCommand   = () => { document.activeElement.value += '!' ; return true ; } ;

    insertText( field , 'b' ) ;

    expect( [ field.value , other.value ] ).toEqual( [ 'ab' , 'other' ] ) ;
} ) ;

test( 'replaceText leaves the caret where the reader types' , () =>
{
    const at = ( ...caret ) =>
    {
        const field = createField( 'ab WAIT cd' , ...caret ) ;

        expect( replaceText( field , 'WAIT' , 'x' ) ).toBe( true ) ;

        return [ field.value , field.selectionStart , field.selectionEnd ] ;
    } ;

    expect( at( 1 ) ).toEqual( [ 'ab x cd' , 1 , 1 ] ) ;
    expect( at( 10 ) ).toEqual( [ 'ab x cd' , 7 , 7 ] ) ;
    expect( at( 5 ) ).toEqual( [ 'ab x cd' , 4 , 4 ] ) ;
    expect( replaceText( createField( 'a' ) , 'b' , 'c' ) ).toBe( false ) ;
    expect( replaceText( null , 'b' , 'c' ) ).toBe( false ) ;
} ) ;
