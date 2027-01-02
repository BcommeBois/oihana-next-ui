import { afterEach , beforeEach , expect , test } from 'bun:test' ;

import { runHook } from '../support/hook' ;

const before = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;

let keys ;
let shown ;
let useTooltipEscape ;

/** What holds a bubble : its attributes, and the events it hears. */
class Trigger extends EventTarget
{
    attributes = new Map() ;

    hasAttribute( name ) { return this.attributes.has( name ) ; }

    removeAttribute( name ) { this.attributes.delete( name ) ; }

    setAttribute( name , value ) { this.attributes.set( name , value ) ; }
}

const press = key => { for ( const run of keys ) { run( { key } ) ; } } ;

const isClosed = trigger => trigger.hasAttribute( 'data-tip-closed' ) ;

beforeEach( async () =>
{
    keys  = [] ;
    shown = [ new Trigger() ] ;

    globalThis.document = { addEventListener : ( ...[ , run ] ) => keys.push( run ) , querySelectorAll : () => shown } ;

    // The page is listened to once for all : a copy of its own hears this test's document.
    ( { default : useTooltipEscape } = await import( `../../src/hooks/useTooltipEscape?copy=${ Math.random() }` ) ) ;
} ) ;

afterEach( () =>
{
    delete globalThis.document ;
    if ( before ) { Object.defineProperty( globalThis , 'document' , before ) ; }
} ) ;

test( 'one listener, whatever the number of bubbles' , () =>
{
    runHook( () => useTooltipEscape() ) ;
    runHook( () => useTooltipEscape() ) ;

    expect( keys ).toHaveLength( 1 ) ;
} ) ;

test.each( [ 'pointerenter' , 'focusin' ] )( 'Escape closes the bubble, until %s' , type =>
{
    const [ trigger ] = shown ;

    runHook( () => useTooltipEscape() ) ;

    press( 'a' ) ;
    expect( isClosed( trigger ) ).toBe( false ) ;

    press( 'Escape' ) ;
    press( 'Escape' ) ;
    expect( isClosed( trigger ) ).toBe( true ) ;

    trigger.dispatchEvent( new Event( type ) ) ;
    expect( isClosed( trigger ) ).toBe( false ) ;
} ) ;
