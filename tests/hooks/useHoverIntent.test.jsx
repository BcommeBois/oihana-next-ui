import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { runHook } from '../support/hook' ;

const NAMES = [ 'document' , 'window' ] ;

let kept ;
let listeners ;
let useHoverIntent ;

const say = ( type , event = {} ) => { for ( const run of listeners[ type ] ) { run( event ) ; } } ;

beforeEach( async () =>
{
    kept      = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;
    listeners = { keydown : [] , pointerdown : [] } ;

    globalThis.document = { addEventListener : ( type , run ) => { listeners[ type ]?.push( run ) ; } } ;
    globalThis.window   = { addEventListener : () => {} , removeEventListener : () => {} } ;

    // The page is listened to once for all : a copy of its own hears this test's document.
    ( { default : useHoverIntent } = await import( `../../src/hooks/useHoverIntent?copy=${ Math.random() }` ) ) ;
} ) ;

afterEach( () =>
{
    for ( const [ name , descriptor ] of kept )
    {
        delete globalThis[ name ] ;
        if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
    }
} ) ;

/** Whether a focus opens the bubble, after what the reader did last. */
const opensAfter = act =>
{
    const hook = runHook( () => useHoverIntent() ) ;

    act() ;
    hook.current.triggerProps.onFocus() ;

    const { isOpen } = hook.current ;

    hook.unmount() ;

    return isOpen ;
} ;

describe( 'the focus and the bubble of useHoverIntent' , () =>
{
    test( 'a move with the keyboard opens it' , () =>
    {
        expect( opensAfter( () => say( 'keydown' , { key : 'Tab' } ) ) ).toBe( true ) ;
        expect( opensAfter( () => say( 'keydown' , { key : 'ArrowRight' } ) ) ).toBe( true ) ;
    } ) ;

    test( 'a dialog that gives the focus back does not' , () =>
    {
        for ( const key of [ 'Escape' , 'Enter' , ' ' ] )
        {
            expect( opensAfter( () => { say( 'keydown' , { key : 'Tab' } ) ; say( 'keydown' , { key } ) ; } ) ).toBe( false ) ;
        }
    } ) ;

    test( 'neither does a pointer' , () =>
    {
        expect( opensAfter( () => { say( 'keydown' , { key : 'Tab' } ) ; say( 'pointerdown' ) ; } ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'the pointer on the bubble' , () =>
{
    const mouse = { pointerType : 'mouse' } ;

    const wait = time => new Promise( done => setTimeout( done , time ) ) ;

    /** An open bubble, in more contrast or not. */
    const opened = async contrasted =>
    {
        const hook = runHook( () => useHoverIntent( { delay : 0 } ) ) ;

        hook.current.anchorRef.current = { closest : () => ( contrasted ? {} : null ) } ;
        hook.current.triggerProps.onPointerEnter( mouse ) ;

        await wait( 5 ) ;

        expect( hook.current.isOpen ).toBe( true ) ;

        return hook ;
    } ;

    test( 'it goes as soon as the pointer leaves its button' , async () =>
    {
        const hook = await opened( false ) ;

        expect( hook.current.bubbleProps ).toEqual( {} ) ;

        hook.current.triggerProps.onPointerLeave() ;

        expect( hook.current.isOpen ).toBe( false ) ;

        hook.unmount() ;
    } ) ;

    test( 'in more contrast, it waits for the pointer and stays under it' , async () =>
    {
        const hook = await opened( true ) ;

        hook.current.triggerProps.onPointerLeave() ;

        expect( hook.current.isOpen ).toBe( true ) ;

        hook.current.bubbleProps.onPointerEnter() ;
        await wait( 400 ) ;

        expect( hook.current.isOpen ).toBe( true ) ;

        hook.current.bubbleProps.onPointerLeave() ;
        await wait( 400 ) ;

        expect( hook.current.isOpen ).toBe( false ) ;

        hook.unmount() ;
    } ) ;
} ) ;
