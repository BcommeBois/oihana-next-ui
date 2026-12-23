import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import ConfigContext  from '../../../src/contexts/config/context' ;
import ThemesProvider from '../../../src/contexts/themes/provider' ;
import { runHook }    from '../../support/hook' ;

const GLOBALS = [ 'document' , 'getComputedStyle' , 'localStorage' , 'StorageEvent' , 'window' ] ;

const PAPER = '#ffffff' ;
const INK   = '#101010' ;

const config = { light : 'day' , dark : 'night' } ;

// `usePrefersDark` keeps the first list it is given.
const system = Object.assign( new EventTarget() , { matches : false } ) ;

const turnSystem = matches =>
{
    system.matches = matches ;
    system.dispatchEvent( new Event( 'change' ) ) ;
} ;

let attributes ;
let before ;
let mounted ;
let stored ;
let writes ;

/** The page as the startup script leaves it. */
const open = ( { choice = null , dark = false , props = {} , theme } = {} ) =>
{
    system.matches = dark ;

    if ( choice !== null )
    {
        stored.set( 'theme' , JSON.stringify( choice ) ) ;
    }

    const isDark = choice ?? dark ;

    attributes[ 'data-theme' ] = theme ?? ( isDark ? 'night' : 'day' ) ;
    attributes[ 'data-dark' ]  = String( isDark ) ;

    mounted = runHook( () => ThemesProvider( { children : null , ...props } ) , new Map( [ [ ConfigContext , { config } ] ] ) ) ;

    return () => mounted.current.props.value ;
} ;

beforeEach( () =>
{
    before     = Object.fromEntries( GLOBALS.map( name => [ name , globalThis[ name ] ] ) ) ;
    attributes = {} ;
    stored     = new Map() ;
    writes     = 0 ;

    const root =
    {
        setAttribute : ( name , value ) =>
        {
            attributes[ name ] = value ;
            writes += 1 ;
        } ,
    } ;

    globalThis.document     = { querySelector : selector => ( selector === 'html' || selector === ':root' ? root : null ) } ;
    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , setItem : ( key , value ) => stored.set( key , value ) } ;
    globalThis.StorageEvent = class extends Event {} ;
    globalThis.window       = Object.assign( new EventTarget() , { matchMedia : () => system } ) ;

    globalThis.getComputedStyle = () =>
    ( {
        getPropertyValue : name => ( name === '--color-base-100' ? ( attributes[ 'data-theme' ] === 'night' ? INK : PAPER ) : '' ) ,
    } ) ;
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

describe( 'ThemesProvider , no theme chosen' , () =>
{
    test( 'the page and its colours follow the system' , () =>
    {
        const themes = open() ;

        expect( themes() ).toMatchObject( { colors : { 'base-100' : PAPER } , isDark : false } ) ;

        turnSystem( true ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : INK } , isDark : true } ) ;

        turnSystem( false ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'false' , 'data-theme' : 'day' } ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : PAPER } , isDark : false } ) ;
    } ) ;

    test( 'a page opened in the dark is never turned light by the first draw' , () =>
    {
        const themes = open( { dark : true } ) ;

        expect( writes ).toBe( 0 ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : INK } , isDark : true } ) ;
    } ) ;

    test( 'a theme the page sets by itself is left alone at the start' , () =>
    {
        open( { theme : 'custom' } ) ;

        expect( attributes[ 'data-theme' ] ).toBe( 'custom' ) ;
    } ) ;
} ) ;

describe( 'ThemesProvider , a theme chosen' , () =>
{
    test( 'the system does not change it' , () =>
    {
        const themes = open( { choice : false } ) ;

        turnSystem( true ) ;

        expect( writes ).toBe( 0 ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : PAPER } , isDark : false } ) ;
    } ) ;

    test( 'the button changes the page and its colours' , () =>
    {
        const themes = open() ;

        themes().toggleIsDark() ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : INK } , isDark : true } ) ;
    } ) ;

    test( 'a choice made in another tab changes this one too' , () =>
    {
        const themes = open( { choice : false } ) ;

        stored.set( 'theme' , 'true' ) ;
        window.dispatchEvent( new Event( 'storage' ) ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : INK } , isDark : true } ) ;
    } ) ;
} ) ;
