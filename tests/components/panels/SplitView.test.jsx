import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { findElement , runHook } from '../../support/hook' ;

import SplitView , { VERTICAL } from '../../../src/components/panels/SplitView' ;

const KEY = 'tests.split' ;

const NAMES = [ 'StorageEvent' , 'cancelAnimationFrame' , 'document' , 'getComputedStyle' , 'localStorage' , 'requestAnimationFrame' , 'window' ] ;

const before = Object.fromEntries( NAMES.map( name => [ name , globalThis[ name ] ] ) ) ;

const stored = new Map() ;

let calm      = false ;
let direction = 'ltr' ;

beforeEach( () =>
{
    stored.clear() ;
    calm      = false ;
    direction = 'ltr' ;

    globalThis.StorageEvent          = class extends Event {} ;
    globalThis.cancelAnimationFrame  = () => {} ;
    globalThis.document              = { body : { style : {} } } ;
    globalThis.getComputedStyle      = () => ( { direction } ) ;
    globalThis.requestAnimationFrame = () => 0 ;
    globalThis.window                = Object.assign( new EventTarget() , { matchMedia : () => ( { addEventListener : () => {} , matches : calm , removeEventListener : () => {} } ) } ) ;
    globalThis.localStorage          =
    {
        getItem    : key => stored.get( key ) ?? null ,
        removeItem : key => stored.delete( key ) ,
        setItem    : ( key , value ) => stored.set( key , value ) ,
    } ;
} ) ;

afterEach( async () =>
{
    // A release swallows the click that follows for one turn.
    await new Promise( done => setTimeout( done , 1 ) ) ;

    for ( const name of NAMES )
    {
        // Not set to `undefined` : a library may ask whether the name is there.
        if ( before[ name ] === undefined )
        {
            delete globalThis[ name ] ;
        }
        else
        {
            globalThis[ name ] = before[ name ] ;
        }
    }
} ) ;

/** A view of 1000 pixels, its separator of 10 taken in. */
const open = ( props = {} ) =>
{
    const view    = runHook( () => SplitView( { end : 'end' , minEnd : 200 , minStart : 100 , start : 'start' , ...props } ) ) ;
    const painted = [] ;

    const box = pixels => ( { getBoundingClientRect : () => ( { height : pixels() , width : pixels() } ) } ) ;

    const size  = () => Number.parseFloat( view.current.props.style[ '--split-size' ] ) ;
    const first = () => size() * 10 ;

    view.current.props.ref.current =
    {
        children : [ box( first ) , box( () => 10 ) , box( () => 990 - first() ) ] ,
        style    : { setProperty : ( _name , value ) => painted.push( value ) } ,
    } ;

    const bar  = () => findElement( view.current , ( { props : { role } } ) => role === 'separator' ).props ;
    const fold = () => findElement( view.current , ( { type } ) => type === 'button' )?.props ;

    return {
        bar ,
        fold ,
        key   : ( key , shiftKey = false ) => bar().onKeyDown( { key , preventDefault : () => {} , shiftKey } ) ,
        painted ,
        press : ( x , y = 0 ) => bar().onPointerDown( { button : 0 , clientX : x , clientY : y , currentTarget : {} , pointerId : 1 , pointerType : 'mouse' } ) ,
        send  : ( type , x , y = 0 ) => window.dispatchEvent( Object.assign( new Event( type ) , { clientX : x , clientY : y , pointerId : 1 } ) ) ,
        root  : ( part = 'node' ) => ( part === 'props' ? view.current.props : view.current.props.ref.current ) ,
        size ,
    } ;
} ;

describe( 'SplitView' , () =>
{
    test( 'names its separator and gives its place' , () =>
    {
        const html = renderToStaticMarkup( <SplitView defaultSize={ 35.4 } end="end" start="start" /> ) ;
        const tag  = html.match( /<div[^>]*role="separator"[^>]*>/ )[ 0 ] ;

        expect( tag ).toContain( 'aria-valuenow="35"' ) ;
        expect( tag ).toContain( 'aria-orientation="vertical"' ) ;
        expect( tag ).toContain( 'aria-label="Separator between the two areas"' ) ;
        expect( html ).toContain( `id="${ tag.match( /aria-controls="([^"]*)"/ )[ 1 ] }"` ) ;
        expect( html ).not.toContain( '<button' ) ;
    } ) ;

    test( 'is moved by the keys, between the least sizes' , () =>
    {
        const told = [] ;
        const view = open( { onChange : size => told.push( size ) } ) ;

        view.key( 'ArrowRight' ) ;
        view.key( 'ArrowLeft' , true ) ;
        view.key( 'Home' ) ;
        view.key( 'Home' ) ;
        view.key( 'End' ) ;
        view.key( 'ArrowUp' ) ;
        view.key( 'a' ) ;

        expect( told ).toEqual( [ 52 , 42 , 10 , 79 ] ) ;
        expect( view.size() ).toBe( 79 ) ;
    } ) ;

    test( 'follows the way of reading, and the other axis' , () =>
    {
        const column = open( { orientation : VERTICAL } ) ;

        column.key( 'ArrowRight' ) ;
        expect( column.size() ).toBe( 50 ) ;

        column.key( 'ArrowDown' ) ;
        expect( column.size() ).toBe( 52 ) ;

        direction = 'rtl' ;

        const row = open() ;

        row.key( 'ArrowRight' ) ;
        expect( row.size() ).toBe( 48 ) ;
    } ) ;

    test( 'is dragged without a render, and tells its size once' , () =>
    {
        const told = [] ;
        const view = open( { onChange : size => told.push( size ) } ) ;

        view.press( 500 ) ;
        view.send( 'pointermove' , 510 ) ;
        view.send( 'pointermove' , 560 ) ;
        view.send( 'pointermove' , 950 ) ;

        expect( view.painted ).toEqual( [ '56%' , '79%' ] ) ;
        expect( view.size() ).toBe( 50 ) ;
        expect( told ).toEqual( [] ) ;

        view.send( 'pointerup' , 950 ) ;

        expect( told ).toEqual( [ 79 ] ) ;
        expect( view.size() ).toBe( 79 ) ;
    } ) ;

    test( 'goes back when the gesture is given up, or refused by its parent' , () =>
    {
        const told = [] ;
        const view = open( { onChange : size => told.push( size ) , size : 50 } ) ;

        view.press( 500 ) ;
        view.send( 'pointermove' , 600 ) ;
        window.dispatchEvent( Object.assign( new Event( 'keydown' ) , { key : 'Escape' } ) ) ;

        expect( told ).toEqual( [] ) ;
        expect( view.painted.at( -1 ) ).toBe( '50%' ) ;

        view.press( 500 ) ;
        view.send( 'pointermove' , 600 ) ;
        view.send( 'pointerup' , 600 ) ;

        expect( told ).toEqual( [ 60 ] ) ;
        expect( view.painted.at( -1 ) ).toBe( '50%' ) ;
    } ) ;

    test( 'gives its first size back on a double click' , () =>
    {
        const view = open( { defaultSize : 40 } ) ;

        view.key( 'End' ) ;
        view.bar().onDoubleClick() ;

        expect( view.size() ).toBe( 40 ) ;
    } ) ;

    test( 'folds its first zone, which stays mounted' , () =>
    {
        const told = [] ;
        const view = open( { collapsible : true , onCollapsedChange : collapsed => told.push( collapsed ) } ) ;

        view.fold().onClick() ;

        expect( view.bar()[ 'aria-valuenow' ] ).toBe( 0 ) ;
        expect( view.fold()[ 'aria-label' ] ).toBe( 'Unfold the first area' ) ;

        view.key( 'End' ) ;
        view.press( 0 ) ;
        view.send( 'pointermove' , 300 ) ;

        expect( view.size() ).toBe( 50 ) ;
        expect( view.painted ).toEqual( [] ) ;

        view.key( 'Enter' ) ;

        expect( told ).toEqual( [ true , false ] ) ;

        const html = renderToStaticMarkup( <SplitView collapsible defaultCollapsed end="end" start="kept" /> ) ;

        expect( html ).toContain( 'md:hidden' ) ;
        expect( html ).not.toContain( 'inset-y-0' ) ; // Nothing left to separate : no line.
        expect( html ).toContain( 'kept' ) ;
    } ) ;

    test( 'slides when it is folded, and goes back from where it was' , () =>
    {
        const view = open( { collapsible : true } ) ;
        const root = view.root() ;
        const zone = root.children[ 0 ] ;

        const slides = [] ;

        const animate = ( frames ) =>
        {
            const slide = { cancel : () => { slide.playState = 'idle' ; } , effect : { getComputedTiming : () => ( { progress : 0.25 } ) } , frames , playState : 'running' } ;

            slides.push( slide ) ;

            return slide ;
        } ;

        zone.animate = animate ;
        zone.style   = {} ;
        root.animate = animate ;
        root.getBoundingClientRect = () => ( { height : zone.style.display === 'none' ? 100 : 300 } ) ;

        const last = rank => slides.at( rank ).frames ;

        view.fold().onClick() ;

        expect( last( -2 ).map( frame => frame.marginInlineStart ) ).toEqual( [ '0px' , '-500px' ] ) ;
        expect( last( -1 ) ).toEqual( [ { height : '300px' } , { height : '100px' } ] ) ;
        expect( view.root( 'props' ).className ).toContain( 'overflow-clip' ) ;

        view.fold().onClick() ;

        expect( last( -2 ).map( frame => frame.marginInlineStart ) ).toEqual( [ '-125px' , '0px' ] ) ;
        expect( last( -1 ) ).toEqual( [ { height : '250px' } , { height : '300px' } ] ) ;

        slides.at( -2 ).onfinish() ;

        expect( view.root( 'props' ).className ).not.toContain( 'overflow-clip' ) ;
        expect( slides.every( ( { playState } ) => playState === 'idle' ) ).toBe( true ) ;
        expect( slides ).toHaveLength( 4 ) ;

        calm = true ;

        const still = open( { collapsible : true } ) ;

        still.root().children[ 0 ].animate = animate ;
        still.fold().onClick() ;

        expect( slides ).toHaveLength( 4 ) ;
    } ) ;

    test( 'keeps its size and its fold on the device' , () =>
    {
        open( { storageKey : KEY } ).key( 'End' ) ;

        expect( JSON.parse( stored.get( KEY ) ) ).toEqual( { collapsed : false , size : 79 } ) ;
        expect( open( { storageKey : KEY } ).size() ).toBe( 79 ) ;
        expect( open( { size : 30 , storageKey : KEY } ).size() ).toBe( 30 ) ;

        stored.set( KEY , '"broken"' ) ;

        expect( open( { storageKey : KEY } ).size() ).toBe( 50 ) ;
    } ) ;
} ) ;
