import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { runHook } from '../../support/hook' ;

import EscapeLockToggle   from '../../../src/components/checkboxes/EscapeLockToggle' ;
import FullscreenContext  from '../../../src/contexts/fullscreen/context' ;
import FullscreenProvider from '../../../src/contexts/fullscreen/provider' ;

const GLOBALS = [ 'StorageEvent' , 'document' , 'localStorage' , 'window' ] ;

const before = GLOBALS.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

const settle = () => new Promise( done => { setTimeout( done , 0 ) ; } ) ;

let locks ;
let stored ;

const define = ( target , name , value ) => Object.defineProperty( target , name , { configurable : true , value , writable : true } ) ;

/** A device that keeps things, and a browser that can lock the keyboard. */
beforeEach( () =>
{
    const listeners = new Set() ;

    locks  = [] ;
    stored = new Map() ;

    define( globalThis , 'StorageEvent' , class { constructor( type ) { this.type = type ; } } ) ;
    define( globalThis , 'document' , { fullscreenElement : 'other' } ) ;
    define( globalThis , 'localStorage' , { getItem : key => stored.get( key ) ?? null , setItem : ( key , value ) => { stored.set( key , value ) ; } } ) ;
    define( globalThis , 'window' ,
    {
        addEventListener    : ( _type , run ) => { listeners.add( run ) ; } ,
        dispatchEvent       : event => { for ( const run of [ ...listeners ] ) { run( event ) ; } } ,
        removeEventListener : ( _type , run ) => { listeners.delete( run ) ; } ,
    } ) ;
    define( navigator , 'keyboard' , { lock : async keys => { locks.push( keys ) ; } , unlock : () => { locks.push( null ) ; } } ) ;
} ) ;

afterEach( () =>
{
    for ( const [ name , descriptor ] of before )
    {
        delete globalThis[ name ] ;
        if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
    }
    delete navigator.keyboard ;
} ) ;

const mount = props =>
{
    const provider = runHook( () => FullscreenProvider( { children : null , ...props } ) ) ;

    return {
        /** The ref of the provider holds nothing here : `null` is its own element, on screen. */
        show    : on => { document.fullscreenElement = on ? null : 'other' ; provider.current.props.onFullscreenChange() ; } ,
        unmount : provider.unmount ,
        value   : () => provider.current.props.children.props.value ,
    } ;
} ;

describe( 'FullscreenProvider' , () =>
{
    test( 'locks Escape for the time of the full screen' , async () =>
    {
        const screen = mount( { lockEscape : true } ) ;

        expect( screen.value() ).toMatchObject( { canLockEscape : true , escapeLocked : false , lockEscape : true } ) ;
        expect( locks ).toEqual( [] ) ;

        screen.show( true ) ;
        await settle() ;
        expect( locks ).toEqual( [ [ 'Escape' ] ] ) ;
        expect( screen.value().escapeLocked ).toBe( true ) ;

        screen.show( false ) ;
        await settle() ;
        expect( locks.at( -1 ) ).toBeNull() ;
        expect( screen.value().escapeLocked ).toBe( false ) ;
    } ) ;

    test( 'leaves the key to the browser by default' , async () =>
    {
        const screen = mount() ;

        screen.show( true ) ;
        await settle() ;

        expect( screen.value() ).toMatchObject( { isFullscreen : true , lockEscape : false } ) ;
        expect( locks ).toEqual( [] ) ;
    } ) ;

    test( 'the choice of the reader applies at once, and is kept' , async () =>
    {
        const screen = mount( { storageKey : 'app' } ) ;

        screen.show( true ) ;
        screen.value().setLockEscape( true ) ;
        await settle() ;

        expect( stored.get( 'app:lock-escape' ) ).toBe( 'true' ) ;
        expect( screen.value() ).toMatchObject( { escapeLocked : true , lockEscape : true } ) ;

        screen.value().setLockEscape( false ) ;
        await settle() ;
        expect( screen.value() ).toMatchObject( { escapeLocked : false , lockEscape : false } ) ;
    } ) ;

    test( 'the choice kept on the device wins over the prop' , () =>
    {
        stored.set( 'fullscreen:lock-escape' , 'false' ) ;

        expect( mount( { lockEscape : true } ).value().lockEscape ).toBe( false ) ;
    } ) ;

    test( 'a browser without the API locks nothing, and says so' , async () =>
    {
        delete navigator.keyboard ;

        const screen = mount( { lockEscape : true } ) ;

        screen.show( true ) ;
        await settle() ;

        expect( screen.value() ).toMatchObject( { canLockEscape : false , escapeLocked : false , isFullscreen : true } ) ;
    } ) ;
} ) ;

describe( 'EscapeLockToggle' , () =>
{
    const render = value => renderToStaticMarkup( <FullscreenContext value={ value }><EscapeLockToggle /></FullscreenContext> ) ;

    test( 'shows the setting, where the browser can do it' , () =>
    {
        const html = render( { canLockEscape : true , lockEscape : true , setLockEscape : () => {} } ) ;

        expect( html ).toContain( 'In full screen, Escape closes the open window' ) ;
        expect( html ).toContain( 'checked=""' ) ;
    } ) ;

    test( 'renders nothing elsewhere' , () =>
    {
        expect( render( { canLockEscape : false } ) ).toBe( '' ) ;
    } ) ;
} ) ;
