import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import applyText        from '../../../src/contexts/display/applyText' ;
import DisplayContext   from '../../../src/contexts/display/context' ;
import getDisplayScript from '../../../src/contexts/display/getDisplayScript' ;
import keepDisplay      from '../../../src/contexts/display/keepDisplay' ;
import DisplayProvider  from '../../../src/contexts/display/provider' ;

import { markOf , resolveDisplay , TEXT_LEVELS } from '../../../src/contexts/display/textLevels' ;

import { runHook } from '../../support/hook' ;

const GLOBALS = [ 'document' , 'localStorage' , 'StorageEvent' , 'window' ] ;

/** A device that asks for more contrast, or not. */
const device = Object.assign( new EventTarget() , { matches : false } ) ;

const turnDevice = matches =>
{
    device.matches = matches ;
    device.dispatchEvent( new Event( 'change' ) ) ;
} ;

const CONTRASTED = { 'data-display-contrast' : 'more' } ;

let before ;
let mounted ;
let page ;
let stored ;

const choose = value => stored.set( 'display' , JSON.stringify( value ) ) ;

const start = options => new Function( getDisplayScript( options ) )() ;

const open = props =>
{
    mounted = runHook( () => DisplayProvider( { children : null , ...props } ) ) ;

    return () => mounted.current.props.value ;
} ;

beforeEach( () =>
{
    before = Object.fromEntries( GLOBALS.map( name => [ name , globalThis[ name ] ] ) ) ;
    page   = {} ;
    stored = new Map() ;

    const write = ( name , value ) => { page[ name ] = value ; } ;
    const erase = name => { delete page[ name ] ; } ;

    globalThis.document     = { documentElement : { removeAttribute : erase , setAttribute : write , style : { removeProperty : erase , setProperty : write } } } ;
    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , removeItem : key => stored.delete( key ) , setItem : ( key , value ) => stored.set( key , value ) } ;
    globalThis.StorageEvent = class extends Event {} ;
    globalThis.window       = Object.assign( new EventTarget() , { matchMedia : () => device } ) ;

    device.matches = false ;
} ) ;

afterEach( () =>
{
    mounted?.unmount() ;
    mounted = null ;

    for ( const name of GLOBALS )
    {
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

describe( 'the sizes' , () =>
{
    test( 'nothing is marked at 100, then large from 150 and larger at 200' , () =>
    {
        expect( TEXT_LEVELS.map( markOf ) ).toEqual( [ null , '' , 'large' , 'large larger' ] ) ;
    } ) ;

    test( 'are sorted, and the ones out of 100 to 200 are left out' , () =>
    {
        expect( resolveDisplay( { levels : [ 150 , 100 , 300 , 50 , 150 , '125' ] } ).levels ).toEqual( [ 100 , 150 ] ) ;
        expect( resolveDisplay( { levels : [ 300 ] } ).levels ).toEqual( [ ...TEXT_LEVELS ] ) ;
    } ) ;

    test( 'a default size that is not offered gives the first one' , () =>
    {
        expect( resolveDisplay( { defaultText : 110 } ).defaultText ).toBe( 100 ) ;
        expect( resolveDisplay( { defaultText : 125 } ).defaultText ).toBe( 125 ) ;
    } ) ;

    test( '`true` is the options as they come' , () =>
    {
        expect( resolveDisplay( true ) ).toEqual( resolveDisplay() ) ;
    } ) ;
} ) ;

describe( 'getDisplayScript' , () =>
{
    test( 'writes the page as the provider does, at every size' , () =>
    {
        for ( const text of TEXT_LEVELS )
        {
            page = {} ;
            choose( { text } ) ;
            start() ;

            const opened = page ;

            page = {} ;
            applyText( text ) ;

            expect( opened ).toEqual( page ) ;
        }
    } ) ;

    test( 'leaves the page alone when nothing, or nothing valid, is stored' , () =>
    {
        start() ;

        for ( const value of [ 150 , { text : 300 } , { text : '150' } , [] , 'large' ] )
        {
            choose( value ) ;
            start() ;
        }

        stored.set( 'display' , '{ broken' ) ;
        start() ;

        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'opens at the default size when the storage is blocked' , () =>
    {
        globalThis.localStorage = { getItem : () => { throw new Error( 'blocked' ) ; } } ;

        start( { defaultText : 125 } ) ;

        expect( page ).toEqual( { 'data-display-text' : '' , '--display-text' : '1.25' } ) ;
    } ) ;

    test( 'reads the key it is given' , () =>
    {
        stored.set( 'mine' , '{"text":200}' ) ;

        start( { storageKey : 'mine' } ) ;

        expect( page ).toEqual( { 'data-display-text' : 'large larger' , '--display-text' : '2' } ) ;
    } ) ;
} ) ;

describe( 'getDisplayScript , the contrast' , () =>
{
    const opened = ( stored , matches , options ) =>
    {
        page           = {} ;
        device.matches = matches ;
        choose( stored ) ;
        start( options ) ;

        return page ;
    } ;

    test( 'is the one of the device until one is chosen' , () =>
    {
        for ( const stored of [ null , {} , { contrast : 'system' } , { contrast : 'loud' } ] )
        {
            expect( opened( stored , false ) ).toEqual( {} ) ;
            expect( opened( stored , true ) ).toEqual( CONTRASTED ) ;
        }

        expect( opened( { contrast : 'normal' } , true ) ).toEqual( {} ) ;
        expect( opened( { contrast : 'more' } , false ) ).toEqual( CONTRASTED ) ;
    } ) ;

    test( 'does nothing when the application does not want it' , () =>
    {
        expect( opened( { contrast : 'more' } , true , { contrast : false } ) ).toEqual( {} ) ;
    } ) ;

    test( 'goes with the size' , () =>
    {
        expect( opened( { contrast : 'more' , text : 150 } , false ) ).toEqual( { ...CONTRASTED , 'data-display-text' : 'large' , '--display-text' : '1.5' } ) ;
    } ) ;

    test( 'a browser that knows no media query opens as usual' , () =>
    {
        globalThis.window = {} ;

        start() ;

        expect( page ).toEqual( {} ) ;
    } ) ;
} ) ;

describe( 'DisplayProvider , the contrast' , () =>
{
    test( 'follows the device while none is chosen' , () =>
    {
        const display = open() ;

        expect( display() ).toMatchObject( { contrast : 'system' , contrasts : [ 'system' , 'normal' , 'more' ] , isContrasted : false } ) ;
        expect( page ).toEqual( {} ) ;

        turnDevice( true ) ;

        expect( display().isContrasted ).toBe( true ) ;
        expect( page ).toEqual( CONTRASTED ) ;

        turnDevice( false ) ;

        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'a choice is applied, kept with the size, and the device no longer counts' , () =>
    {
        choose( { text : 150 } ) ;

        const display = open() ;

        display().setContrast( 'more' ) ;

        expect( display() ).toMatchObject( { contrast : 'more' , isContrasted : true , text : 150 } ) ;
        expect( page ).toMatchObject( CONTRASTED ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { contrast : 'more' , text : 150 } ) ;

        display().setContrast( 'normal' ) ;
        turnDevice( true ) ;

        expect( display() ).toMatchObject( { contrast : 'normal' , isContrasted : false } ) ;
        expect( page ).not.toHaveProperty( 'data-display-contrast' ) ;

        display().setContrast( 'system' ) ;

        expect( page ).toMatchObject( CONTRASTED ) ;
    } ) ;

    test( 'an unknown one changes nothing' , () =>
    {
        open()().setContrast( 'loud' ) ;

        expect( stored.size ).toBe( 0 ) ;
    } ) ;

    test( 'reset goes back to the one of the device' , () =>
    {
        choose( { contrast : 'more' } ) ;

        const display = open() ;

        display().reset() ;

        expect( display() ).toMatchObject( { contrast : 'system' , isContrasted : false } ) ;
        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'one chosen in another tab is followed' , () =>
    {
        const display = open() ;

        choose( { contrast : 'more' } ) ;
        window.dispatchEvent( Object.assign( new Event( 'storage' ) , { key : 'display' } ) ) ;

        expect( display().contrast ).toBe( 'more' ) ;
        expect( page ).toEqual( CONTRASTED ) ;
    } ) ;

    test( 'off, there is nothing to choose and the device does not count' , () =>
    {
        choose( { contrast : 'more' } ) ;
        device.matches = true ;

        const display = open( { contrast : false } ) ;

        display().setContrast( 'more' ) ;

        expect( display() ).toMatchObject( { contrast : 'system' , contrasts : [] , isContrasted : false } ) ;
        expect( page ).toEqual( {} ) ;
    } ) ;
} ) ;

describe( 'DisplayProvider' , () =>
{
    test( 'starts at the size of the browser' , () =>
    {
        const display = open() ;

        expect( display() ).toMatchObject( { levels : [ ...TEXT_LEVELS ] , scale : 1 , text : 100 } ) ;
        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'a size is applied, kept and given back as a ratio' , () =>
    {
        const display = open() ;

        display().setText( 150 ) ;

        expect( display() ).toMatchObject( { scale : 1.5 , text : 150 } ) ;
        expect( page ).toEqual( { 'data-display-text' : 'large' , '--display-text' : '1.5' } ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { text : 150 } ) ;
    } ) ;

    test( 'a size that is not offered changes nothing' , () =>
    {
        const display = open( { levels : [ 100 , 150 ] } ) ;

        display().setText( 200 ) ;

        expect( display().text ).toBe( 100 ) ;
        expect( stored.size ).toBe( 0 ) ;
    } ) ;

    test( 'the other settings under the same key are kept' , () =>
    {
        choose( { contrast : 'more' , text : 125 } ) ;

        open()().setText( 200 ) ;

        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { contrast : 'more' , text : 200 } ) ;
    } ) ;

    test( 'reset forgets the choice and goes back to the default size' , () =>
    {
        choose( { text : 200 } ) ;

        const display = open( { defaultText : 125 } ) ;

        expect( display().text ).toBe( 200 ) ;

        display().reset() ;

        expect( display().text ).toBe( 125 ) ;
        expect( page ).toEqual( { 'data-display-text' : '' , '--display-text' : '1.25' } ) ;
        expect( stored.size ).toBe( 0 ) ;
    } ) ;

    test( 'a size chosen in another tab is followed' , () =>
    {
        const display = open() ;

        choose( { text : 150 } ) ;
        window.dispatchEvent( Object.assign( new Event( 'storage' ) , { key : 'display' } ) ) ;

        expect( display().text ).toBe( 150 ) ;
        expect( page[ '--display-text' ] ).toBe( '1.5' ) ;
    } ) ;

    test( 'without a provider, there is one size and nothing to choose' , () =>
    {
        expect( DisplayContext._currentValue ).toMatchObject( { contrasts : [] , isContrasted : false , levels : [ 100 ] , scale : 1 , text : 100 } ) ;
    } ) ;
} ) ;

describe( 'keepDisplay' , () =>
{
    test( 'off, the options are the same' , () =>
    {
        const options = { keepLocal : [ 'mine' ] } ;

        expect( keepDisplay( options , false ) ).toBe( options ) ;
        expect( keepDisplay( undefined , false ) ).toBeUndefined() ;
    } ) ;

    test( 'on, the choice is kept with the rest' , () =>
    {
        expect( keepDisplay( undefined , true ).keepLocal ).toEqual( [ 'lang' , 'theme' , 'display' ] ) ;
        expect( keepDisplay( { keepLocal : [ 'mine' ] , storageKey : 'v' } , { storageKey : 'size' } ) ).toEqual( { keepLocal : [ 'mine' , 'size' ] , storageKey : 'v' } ) ;
    } ) ;
} ) ;
