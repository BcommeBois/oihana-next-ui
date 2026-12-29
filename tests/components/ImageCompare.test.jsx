import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ImageCompare , { VERTICAL } from '../../src/components/images/ImageCompare' ;

import { findElement , runHook } from '../support/hook' ;

const BEFORE = { alt : 'The room before' , src : '/before.jpg' } ;
const AFTER  = { alt : 'The room after'  , src : '/after.jpg' } ;

const HANDLE = { name : 'handle' } ;

/** The comparison in a frame of 200 by 100, its handle, and what it was told. */
const open = props =>
{
    const changes = [] ;
    const painted = [] ;
    const focused = [] ;

    const view = runHook( () => ImageCompare( { after : AFTER , before : BEFORE , onChange : value => changes.push( value ) , ...props } ) ) ;

    const handle = () => findElement( view.current , element => element.props.role === 'slider' ) ;

    // The frame is behind a callback ref, that merges the one of the caller.
    view.current.props.ref
    ({
        getBoundingClientRect : () => ( { height : 100 , left : 10 , top : 10 , width : 200 } ) ,
        style                 : { setProperty : ( _name , value ) => painted.push( value ) } ,
    }) ;

    handle().props.ref.current = { contains : target => target === HANDLE , focus : () => focused.push( true ) } ;

    /** `place` is in percent of the frame, along both axes. */
    const say = ( type , place , more ) => view.current.props[ type === 'Lost' ? 'onLostPointerCapture' : `onPointer${ type }` ]
    ({
        button        : 0 ,
        clientX       : 10 + place * 2 ,
        clientY       : 10 + place ,
        currentTarget : {} ,
        pointerId     : 1 ,
        target        : null ,
        ...more ,
    }) ;

    const press = ( key , more ) =>
    {
        let prevented = false ;
        handle().props.onKeyDown( { key , preventDefault : () => { prevented = true ; } , ...more } ) ;
        return prevented ;
    } ;

    return { changes , double : () => view.current.props.onDoubleClick( {} ) , focused , handle , painted , press , say , view } ;
} ;

const markup = props => renderToStaticMarkup( <ImageCompare after={ AFTER } before={ BEFORE } { ...props } /> ) ;

describe( 'the pointer on ImageCompare' , () =>
{
    test( 'a press on the images brings the handle there' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Up'   , 30 ) ;

        expect( compare.changes ).toEqual( [ 30 ] ) ;
        expect( compare.focused ).toHaveLength( 1 ) ;
    } ) ;

    test( 'a drag follows the pointer, and says its place once released' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Move' , 60 ) ;
        compare.say( 'Move' , 140 ) ;

        expect( compare.painted ).toEqual( [ '60%' , '100%' ] ) ;
        expect( compare.changes ).toEqual( [] ) ;

        compare.say( 'Up' , 80 ) ;

        expect( compare.changes ).toEqual( [ 80 ] ) ;
    } ) ;

    test( 'the handle does not jump under the pointer that takes it by its side' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 54 , { target : HANDLE } ) ;
        compare.say( 'Move' , 64 ) ;
        compare.say( 'Up'   , 64 ) ;

        expect( compare.changes ).toEqual( [ 60 ] ) ;
    } ) ;

    test( 'a press on the handle leaves it there, a double one puts it back' , () =>
    {
        const compare = open( { defaultValue : 40 } ) ;

        const tap = ( place , target ) =>
        {
            compare.say( 'Down' , place , { target } ) ;
            compare.say( 'Up'   , place , { target } ) ;
        } ;

        tap( 70 ) ;
        tap( 71 , HANDLE ) ;
        compare.double() ;

        expect( compare.changes ).toEqual( [ 70 ] ) ;

        tap( 71 , HANDLE ) ;
        compare.double() ;

        expect( compare.changes ).toEqual( [ 70 , 40 ] ) ;
    } ) ;

    test( 'a finger that scrolls the page never moves the handle' , () =>
    {
        const compare = open() ;

        compare.say( 'Down'   , 30 , { clientY : 20 , pointerType : 'touch' } ) ;
        compare.say( 'Move'   , 31 , { clientY : 26 , pointerType : 'touch' } ) ;
        compare.say( 'Move'   , 33 , { clientY : 40 , pointerType : 'touch' } ) ;
        compare.say( 'Cancel' , 33 , { clientY : 40 , pointerType : 'touch' } ) ;
        compare.say( 'Move'   , 90 , { pointerType : 'touch' } ) ;

        expect( compare.painted.filter( place => place !== '50%' ) ).toEqual( [] ) ;
        expect( compare.changes ).toEqual( [] ) ;
    } ) ;

    test( 'a mouse takes the handle along, whatever it does the other way' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 , { clientY : 20 , pointerType : 'mouse' } ) ;
        compare.say( 'Move' , 35 , { clientY : 60 , pointerType : 'mouse' } ) ;

        expect( compare.painted ).toEqual( [ '35%' ] ) ;
    } ) ;

    test( 'a second finger zooms the page : the handle goes back' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Move' , 40 ) ;
        compare.say( 'Down' , 90 , { pointerId : 2 } ) ;
        compare.say( 'Move' , 20 ) ;
        compare.say( 'Up'   , 20 ) ;

        expect( compare.painted ).toEqual( [ '40%' , '50%' ] ) ;
        expect( compare.changes ).toEqual( [] ) ;
    } ) ;

    test( 'a release that nobody heard ends the drag' , () =>
    {
        const frame = {} ;

        for ( const [ type , more ] of [ [ 'Lost' , { currentTarget : frame , target : frame } ] , [ 'Move' , { buttons : 0 } ] ] )
        {
            const compare = open() ;

            compare.say( 'Down' , 30 ) ;
            compare.say( 'Move' , 40 , { buttons : 1 } ) ;
            compare.say( type   , 70 , more ) ;
            compare.say( 'Move' , 80 , { buttons : 0 } ) ;

            expect( compare.painted ).toEqual( [ '40%' , '50%' ] ) ;

            compare.say( 'Down' , 30 ) ;
            compare.say( 'Up'   , 30 ) ;

            expect( compare.changes ).toEqual( [ 30 ] ) ;
        }
    } ) ;

    test( 'an element inside that lets the finger go to the frame ends nothing' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Lost' , 30 , { target : HANDLE } ) ;
        compare.say( 'Move' , 60 ) ;

        expect( compare.painted ).toEqual( [ '60%' ] ) ;
    } ) ;

    test( 'a press with Ctrl opens a menu, and leaves the handle there' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 , { ctrlKey : true } ) ;
        compare.say( 'Up'   , 30 , { ctrlKey : true } ) ;

        expect( compare.changes ).toEqual( [] ) ;
    } ) ;

    test( 'the handlers of the page are called, and may keep the event' , () =>
    {
        const heard   = [] ;
        const compare = open( { onPointerDown : ( { defaultPrevented } ) => heard.push( defaultPrevented ) , onPointerUp : () => heard.push( 'up' ) } ) ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Up'   , 30 ) ;
        compare.say( 'Down' , 70 , { defaultPrevented : true } ) ;
        compare.say( 'Up'   , 70 ) ;

        expect( heard ).toEqual( [ undefined , 'up' , true , 'up' ] ) ;
        expect( compare.changes ).toEqual( [ 30 ] ) ;
    } ) ;

    test( 'led by the page, a double press goes back to the first place' , () =>
    {
        const compare = open( { value : 25 } ) ;

        for ( let turn = 0 ; turn < 2 ; turn++ )
        {
            compare.say( 'Down' , 25 , { target : HANDLE } ) ;
            compare.say( 'Up'   , 25 , { target : HANDLE } ) ;
        }

        compare.double() ;

        expect( compare.changes ).toEqual( [] ) ;
        expect( open( { defaultValue : 60 , value : 25 } ).handle().props[ 'aria-valuenow' ] ).toBe( 25 ) ;
    } ) ;

    test( 'another button and another finger do nothing' , () =>
    {
        const compare = open() ;

        compare.say( 'Down' , 30 , { button : 2 } ) ;
        compare.say( 'Up'   , 30 ) ;
        compare.say( 'Down' , 30 ) ;
        compare.say( 'Down' , 90 , { pointerId : 2 } ) ;
        compare.say( 'Up'   , 90 , { pointerId : 2 } ) ;

        expect( compare.changes ).toEqual( [] ) ;
    } ) ;

    test( 'vertical : the height counts' , () =>
    {
        const compare = open( { orientation : VERTICAL } ) ;

        compare.say( 'Down' , 0 , { clientY : 85 } ) ;
        compare.say( 'Up'   , 0 , { clientY : 85 } ) ;

        expect( compare.changes ).toEqual( [ 75 ] ) ;
    } ) ;

    test( 'a page that refuses the new place keeps its own' , () =>
    {
        const compare = open( { value : 20 } ) ;

        compare.say( 'Down' , 30 ) ;
        compare.say( 'Move' , 60 ) ;
        compare.say( 'Up'   , 60 ) ;

        expect( compare.changes ).toEqual( [ 60 ] ) ;
        expect( compare.painted.at( -1 ) ).toBe( '20%' ) ;
        expect( compare.handle().props[ 'aria-valuenow' ] ).toBe( 20 ) ;
    } ) ;
} ) ;

describe( 'the keyboard on ImageCompare' , () =>
{
    test( 'the arrows, farther with Shift, and the edges' , () =>
    {
        const compare = open() ;

        compare.press( 'ArrowRight' ) ;
        compare.press( 'ArrowUp' ) ;
        compare.press( 'ArrowLeft' , { shiftKey : true } ) ;
        compare.press( 'End' ) ;
        compare.press( 'ArrowRight' ) ;
        compare.press( 'Home' ) ;

        expect( compare.changes ).toEqual( [ 52 , 54 , 44 , 100 , 0 ] ) ;
    } ) ;

    test( 'vertical : the arrows go the way of the handle' , () =>
    {
        const compare = open( { orientation : VERTICAL } ) ;

        compare.press( 'ArrowDown' ) ;
        compare.press( 'ArrowUp' , { shiftKey : true } ) ;

        expect( compare.changes ).toEqual( [ 52 , 42 ] ) ;
    } ) ;

    test( 'a shortcut of the browser stays its own' , () =>
    {
        const compare = open() ;

        expect( compare.press( 'ArrowLeft' , { altKey : true } ) ).toBe( false ) ;
        expect( compare.press( 'a' ) ).toBe( false ) ;
        expect( compare.press( 'ArrowLeft' ) ).toBe( true ) ;
        expect( compare.changes ).toEqual( [ 48 ] ) ;
    } ) ;
} ) ;

describe( 'what ImageCompare shows and says' , () =>
{
    test( 'both images are read, and the handle says its place in words' , () =>
    {
        const html = markup( { defaultValue : 30 } ) ;

        expect( html ).toContain( 'alt="The room before"' ) ;
        expect( html ).toContain( 'alt="The room after"' ) ;
        expect( html ).toContain( 'aria-label="Compare the two images"' ) ;
        expect( html ).toContain( 'aria-valuetext="Before: 30%"' ) ;
        expect( html ).toContain( '--image-compare:30%' ) ;
    } ) ;

    test( 'an image without `alt` is read by its name, an empty one stays empty' , () =>
    {
        const html = markup( { after : { alt : '' , src : '/after.jpg' } , before : { src : '/before.jpg' } } ) ;

        expect( html ).toContain( 'alt="Before"' ) ;
        expect( html ).toContain( 'alt=""' ) ;
        expect( html ).not.toContain( 'alt="After"' ) ;
    } ) ;

    test( 'the names are written on demand, in the words of the page' , () =>
    {
        expect( markup() ).not.toContain( 'badge' ) ;

        const html = markup( { before : { ...BEFORE , label : 'Beige' } , showLabels : true } ) ;

        expect( html ).toContain( '>Beige</span>' ) ;
        expect( html ).toContain( '>After</span>' ) ;
    } ) ;

    test( 'a place out of the frame is brought back to its edge' , () =>
    {
        expect( markup( { value : 140 } ) ).toContain( '--image-compare:100%' ) ;
        expect( markup( { value : -5 } ) ).toContain( '--image-compare:0%' ) ;
    } ) ;

    test( 'a place that is not a number is the one it starts from' , () =>
    {
        expect( markup( { value : Number.NaN } ) ).toContain( '--image-compare:50%' ) ;
        expect( markup( { defaultValue : 30 , value : null } ) ).toContain( '--image-compare:30%' ) ;
        expect( markup( { defaultValue : Number.NaN } ) ).toContain( '--image-compare:50%' ) ;
    } ) ;

    test( 'an image wholly covered at first is loaded all the same' , () =>
    {
        const lazy = props => markup( props ).match( /loading="lazy"/g )?.length ?? 0 ;

        expect( [ lazy() , lazy( { defaultValue : 0 } ) , lazy( { value : 100 } ) ] ).toEqual( [ 2 , 1 , 1 ] ) ;
        expect( lazy( { before : { ...BEFORE , loading : 'lazy' } , defaultValue : 0 } ) ).toBe( 2 ) ;
    } ) ;

    test( 'the page can still be scrolled with a finger, and zoomed with two' , () =>
    {
        expect( markup() ).toContain( 'touch-pan-y touch-pinch-zoom' ) ;
        expect( markup( { orientation : VERTICAL } ) ).toContain( 'touch-pan-x touch-pinch-zoom' ) ;
    } ) ;
} ) ;
