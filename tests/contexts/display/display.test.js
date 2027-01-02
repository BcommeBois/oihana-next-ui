import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import applyText        from '../../../src/contexts/display/applyText' ;
import CalmMotion       from '../../../src/contexts/display/CalmMotion' ;
import DisplayContext   from '../../../src/contexts/display/context' ;
import getDisplayScript from '../../../src/contexts/display/getDisplayScript' ;
import keepDisplay      from '../../../src/contexts/display/keepDisplay' ;
import DisplayProvider  from '../../../src/contexts/display/provider' ;

import { markOf , resolveDisplay , TEXT_LEVELS } from '../../../src/contexts/display/textLevels' ;

import prefersReducedMotion    from '../../../src/themes/helpers/prefersReducedMotion' ;
import usePrefersReducedMotion from '../../../src/themes/hooks/usePrefersReducedMotion' ;

import { runHook } from '../../support/hook' ;

const GLOBALS = [ 'document' , 'localStorage' , 'StorageEvent' , 'window' ] ;

/** A device that asks for more contrast, or not. */
const device = Object.assign( new EventTarget() , { matches : false } ) ;

const turnDevice = matches =>
{
    device.matches = matches ;
    device.dispatchEvent( new Event( 'change' ) ) ;
} ;

/** A device that asks for less motion, or not. */
const calm = Object.assign( new EventTarget() , { matches : false } ) ;

const calmDevice = matches =>
{
    calm.matches = matches ;
    calm.dispatchEvent( new Event( 'change' ) ) ;
} ;

const CALM       = { 'data-display-motion' : 'less' } ;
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

    globalThis.document     = { documentElement : { getAttribute : name => page[ name ] ?? null , removeAttribute : erase , setAttribute : write , style : { removeProperty : erase , setProperty : write } } } ;
    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , removeItem : key => stored.delete( key ) , setItem : ( key , value ) => stored.set( key , value ) } ;
    globalThis.StorageEvent = class extends Event {} ;
    globalThis.window       = Object.assign( new EventTarget() , { matchMedia : query => ( query.includes( 'motion' ) ? calm : device ) } ) ;

    calm.matches   = false ;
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

describe( 'less motion' , () =>
{
    const choice = { motion : 'less' } ;

    /** The page the script opens, for what the reader chose and what the device asks. */
    const opened = ( chosen , matches , options ) =>
    {
        page         = {} ;
        calm.matches = matches ;
        choose( chosen ) ;
        start( options ) ;

        return page ;
    } ;

    test( 'the script opens the page calm for who chose it, or whose device asks' , () =>
    {
        for ( const chosen of [ null , {} , { motion : 'more' } , { motion : true } ] )
        {
            expect( opened( chosen , false ) ).toEqual( {} ) ;
            expect( opened( chosen , true ) ).toEqual( CALM ) ;
        }

        expect( opened( choice , false ) ).toEqual( CALM ) ;
        expect( opened( choice , true , { motion : false } ) ).toEqual( {} ) ;
    } ) ;

    test( 'the script is silent when the storage is blocked, and the device still heard' , () =>
    {
        globalThis.localStorage = { getItem : () => { throw new Error( 'blocked' ) ; } } ;
        calm.matches = true ;

        start() ;

        expect( page ).toEqual( CALM ) ;
    } ) ;

    test( 'is chosen, kept with the rest, then forgotten' , () =>
    {
        choose( { text : 150 } ) ;

        const display = open() ;

        expect( display() ).toMatchObject( { canCalm : true , isCalm : false , isCalmByDevice : false } ) ;

        display().setCalm( true ) ;

        expect( display().isCalm ).toBe( true ) ;
        expect( page ).toMatchObject( CALM ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { motion : 'less' , text : 150 } ) ;

        display().setCalm( false ) ;

        expect( display().isCalm ).toBe( false ) ;
        expect( page ).not.toHaveProperty( 'data-display-motion' ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { text : 150 } ) ;
    } ) ;

    test( 'the device is followed, and no choice goes against it' , () =>
    {
        const display = open() ;

        calmDevice( true ) ;

        expect( display() ).toMatchObject( { isCalm : true , isCalmByDevice : true } ) ;
        expect( page ).toEqual( CALM ) ;

        display().setCalm( false ) ;
        display().reset() ;

        expect( page ).toEqual( CALM ) ;

        calmDevice( false ) ;

        expect( display().isCalm ).toBe( false ) ;
        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'reset forgets it, and another tab is followed' , () =>
    {
        choose( choice ) ;

        const display = open() ;

        display().reset() ;

        expect( page ).toEqual( {} ) ;

        choose( choice ) ;
        window.dispatchEvent( Object.assign( new Event( 'storage' ) , { key : 'display' } ) ) ;

        expect( display().isCalm ).toBe( true ) ;
        expect( page ).toEqual( CALM ) ;
    } ) ;

    test( 'off, there is nothing to choose and the page is left to the device' , () =>
    {
        choose( choice ) ;
        calm.matches = true ;

        const display = open( { motion : false } ) ;

        display().setCalm( true ) ;

        expect( display() ).toMatchObject( { canCalm : false , isCalm : false , isCalmByDevice : false } ) ;
        expect( page ).toEqual( {} ) ;
    } ) ;

    test( 'what animates by itself hears the choice and the device, with or without a provider' , () =>
    {
        const read = isCalm =>
        {
            const { current , unmount } = runHook( usePrefersReducedMotion , new Map( isCalm === undefined ? [] : [ [ DisplayContext , { isCalm } ] ] ) ) ;

            unmount() ;

            return current ;
        } ;

        expect( [ read() , read( false ) , read( true ) , prefersReducedMotion() ] ).toEqual( [ false , false , true , false ] ) ;

        page = { ...CALM } ;

        expect( prefersReducedMotion() ).toBe( true ) ;

        page         = {} ;
        calm.matches = true ;

        expect( [ read() , read( false ) , prefersReducedMotion() ] ).toEqual( [ true , true , true ] ) ;
    } ) ;

    test( '`motion` follows the reader first, the application next' , () =>
    {
        const told = ( display , reducedMotion ) =>
        {
            const { current , unmount } = runHook( () => CalmMotion( { children : null , reducedMotion } ) , new Map( [ [ DisplayContext , display ] ] ) ) ;

            unmount() ;

            return current.props.reducedMotion ;
        } ;

        expect( told( { canCalm : true  , isCalm : true  } , 'never' ) ).toBe( 'always' ) ;
        expect( told( { canCalm : true  , isCalm : false } , 'never' ) ).toBe( 'never' ) ;
        expect( told( { canCalm : false , isCalm : false } ) ).toBe( 'user' ) ;
    } ) ;

    test( '`motion` is told from the first render, where React does not know the choice yet' , () =>
    {
        page = { ...CALM } ;

        const told = canCalm =>
        {
            const renders = [] ;

            runHook( () =>
            {
                const drawn = CalmMotion( { children : null } ) ;

                renders.push( drawn.props.reducedMotion ) ;

                return drawn ;
            }
            , new Map( [ [ DisplayContext , { canCalm , isCalm : false } ] ] ) ).unmount() ;

            return [ renders[ 0 ] , renders.at( -1 ) ] ;
        } ;

        expect( told( true ) ).toEqual( [ 'always' , 'user' ] ) ;
        expect( told( false ) ).toEqual( [ 'user' , 'user' ] ) ;
    } ) ;
} ) ;

describe( 'more space, and another font' , () =>
{
    const FONT   = 'var(--font-readable)' ;
    const SPACED = { 'data-display-spacing' : 'wide' } ;
    const READ   = { 'data-display-font' : 'readable' , '--display-font' : FONT } ;
    const BOTH   = { font : 'readable' , spacing : 'wide' } ;

    const opened = ( chosen , options ) =>
    {
        page = {} ;
        choose( chosen ) ;
        start( options ) ;

        return page ;
    } ;

    test( 'the script writes what was chosen, and nothing that is not offered' , () =>
    {
        expect( opened( BOTH , { font : FONT } ) ).toEqual( { ...SPACED , ...READ } ) ;
        expect( opened( BOTH ) ).toEqual( SPACED ) ;
        expect( opened( BOTH , { font : FONT , spacing : false } ) ).toEqual( READ ) ;

        for ( const chosen of [ null , {} , { font : 'other' , spacing : 'narrow' } , { font : true , spacing : true } ] )
        {
            expect( opened( chosen , { font : FONT } ) ).toEqual( {} ) ;
        }
    } ) ;

    test( 'each is chosen alone, kept with the rest, then forgotten' , () =>
    {
        choose( { text : 150 } ) ;

        const display = open( { font : FONT } ) ;

        expect( display() ).toMatchObject( { canChangeFont : true , canSpace : true , isReadable : false , isSpaced : false } ) ;

        display().setSpaced( true ) ;

        expect( display() ).toMatchObject( { isReadable : false , isSpaced : true } ) ;
        expect( page ).toMatchObject( SPACED ) ;

        display().setReadable( true ) ;

        expect( page ).toMatchObject( { ...SPACED , ...READ } ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { ...BOTH , text : 150 } ) ;

        display().setSpaced( false ) ;
        display().setReadable( false ) ;

        expect( Object.keys( page ).sort() ).toEqual( [ '--display-text' , 'data-display-text' ] ) ;
        expect( JSON.parse( stored.get( 'display' ) ) ).toEqual( { text : 150 } ) ;
    } ) ;

    test( 'reset forgets both, and another tab is followed' , () =>
    {
        choose( BOTH ) ;

        const display = open( { font : FONT } ) ;

        display().reset() ;

        expect( page ).toEqual( {} ) ;

        choose( BOTH ) ;
        window.dispatchEvent( Object.assign( new Event( 'storage' ) , { key : 'display' } ) ) ;

        expect( display() ).toMatchObject( { isReadable : true , isSpaced : true } ) ;
        expect( page ).toEqual( { ...SPACED , ...READ } ) ;
    } ) ;

    test( 'what the application does not offer cannot be chosen' , () =>
    {
        choose( BOTH ) ;

        const display = open( { spacing : false } ) ;

        display().setReadable( true ) ;
        display().setSpaced( true ) ;

        expect( display() ).toMatchObject( { canChangeFont : false , canSpace : false , isReadable : false , isSpaced : false } ) ;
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
