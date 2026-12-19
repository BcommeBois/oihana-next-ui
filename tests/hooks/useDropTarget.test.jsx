import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import useDropTarget from '../../src/hooks/useDropTarget' ;

const TYPE = 'application/x-books' ;

/**
 * Renders the hook and hands its return to `onRead`.
 */
const Probe = ( { onRead , options } ) =>
{
    onRead( useDropTarget( options ) ) ;
    return null ;
} ;

/**
 * The hook's return, read once from a server render : its handlers read the
 * options through a ref, enough to drive them here.
 */
const readTarget = options =>
{
    let target ;

    renderToStaticMarkup( <Probe onRead={ value => { target = value ; } } options={ options } /> ) ;

    return target ;
} ;

/**
 * A drag event carrying `data`, counting what the handlers do to it.
 */
const makeEvent = ( data = {} ) =>
{
    const event =
    {
        dataTransfer :
        {
            dropEffect : 'none' ,
            getData    : type => data[ type ] ?? '' ,
            types      : Object.keys( data ) ,
        } ,
        prevented       : 0 ,
        stopped         : 0 ,
        preventDefault  : () => { event.prevented += 1 ; } ,
        stopPropagation : () => { event.stopped += 1 ; } ,
    } ;

    return event ;
} ;

describe( 'useDropTarget' , () =>
{
    test( 'a drag of its type is taken while it hovers' , () =>
    {
        const { dropProps } = readTarget( { type : TYPE , onDrop : () => {} } ) ;

        const event = makeEvent( { [ TYPE ] : '1' } ) ;

        dropProps.onDragOver( event ) ;

        expect( event.prevented ).toBe( 1 ) ;
        expect( event.dataTransfer.dropEffect ).toBe( 'move' ) ;
    } ) ;

    test( 'another type, files included, is left alone' , () =>
    {
        const { dropProps } = readTarget( { type : TYPE , onDrop : () => {} } ) ;

        const event = makeEvent( { Files : '' } ) ;

        dropProps.onDragOver( event ) ;
        dropProps.onDrop( event ) ;

        expect( event.prevented ).toBe( 0 ) ;
        expect( event.stopped ).toBe( 0 ) ;
    } ) ;

    test( 'the drop gives the values accepted, and stops there' , () =>
    {
        const got = [] ;

        const { dropProps } = readTarget( { type : TYPE , accept : /^\d+$/ , effect : 'copy' , onDrop : values => got.push( values ) } ) ;

        const event = makeEvent( { [ TYPE ] : '12,x,34' } ) ;

        dropProps.onDrop( event ) ;

        expect( got ).toEqual( [ [ '12' , '34' ] ] ) ;
        expect( event.stopped ).toBe( 1 ) ;
    } ) ;

    test( 'an empty drop calls nothing' , () =>
    {
        const got = [] ;

        const { dropProps } = readTarget( { type : TYPE , accept : /^\d+$/ , onDrop : values => got.push( values ) } ) ;

        dropProps.onDrop( makeEvent( { [ TYPE ] : 'x,y' } ) ) ;

        expect( got ).toEqual( [] ) ;
    } ) ;

    test( 'disabled, or without onDrop, it takes nothing' , () =>
    {
        for ( const options of [ { type : TYPE , onDrop : () => {} , disabled : true } , { type : TYPE } ] )
        {
            const { dropProps , over } = readTarget( options ) ;

            const event = makeEvent( { [ TYPE ] : '1' } ) ;

            dropProps.onDragOver( event ) ;
            dropProps.onDrop( event ) ;

            expect( event.prevented ).toBe( 0 ) ;
            expect( over ).toBe( false ) ;
        }
    } ) ;

    test( 'leaving for a child does not throw nor count' , () =>
    {
        const { dropProps } = readTarget( { type : TYPE , onDrop : () => {} } ) ;

        const child = {} ;

        expect( () => dropProps.onDragLeave( { currentTarget : { contains : node => node === child } , relatedTarget : child } ) ).not.toThrow() ;
        expect( () => dropProps.onDragLeave( { relatedTarget : null } ) ).not.toThrow() ;
    } ) ;
} ) ;
