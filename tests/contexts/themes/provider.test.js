import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import ConfigContext  from '../../../src/contexts/config/context' ;
import getThemeScript from '../../../src/contexts/themes/getThemeScript' ;
import ThemesProvider from '../../../src/contexts/themes/provider' ;
import { runHook }    from '../../support/hook' ;

const GLOBALS = [ 'document' , 'getComputedStyle' , 'localStorage' , 'MutationObserver' , 'StorageEvent' , 'window' ] ;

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
    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , removeItem : key => stored.delete( key ) , setItem : ( key , value ) => stored.set( key , value ) } ;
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

describe( 'ThemesProvider , the contrast' , () =>
{
    test( 'the colours are read again when it changes, until the page is left' , () =>
    {
        let paper = PAPER ;
        let seen  = null ;

        globalThis.document.documentElement = {} ;
        globalThis.getComputedStyle         = () => ( { getPropertyValue : name => ( name === '--color-base-100' ? paper : '' ) } ) ;

        globalThis.MutationObserver = class
        {
            constructor( heard ) { this.heard = heard ; }
            disconnect() { seen = null ; }
            observe( _node , { attributeFilter } ) { seen = { attributeFilter , heard : this.heard } ; }
        } ;

        const themes = open() ;

        expect( seen.attributeFilter ).toEqual( [ 'data-display-contrast' ] ) ;

        paper = '#fefefe' ;
        seen.heard() ;

        expect( themes().colors[ 'base-100' ] ).toBe( '#fefefe' ) ;

        mounted.unmount() ;

        expect( seen ).toBeNull() ;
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

describe( 'ThemesProvider , three choices' , () =>
{
    test( 'nothing chosen is the system' , () =>
    {
        expect( open( { dark : true } )() ).toMatchObject( { isDark : true , theme : 'system' } ) ;
    } ) ;

    test( 'light and dark are kept , whatever the system says' , () =>
    {
        const themes = open( { dark : true } ) ;

        themes().setTheme( 'light' ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'false' , 'data-theme' : 'day' } ) ;
        expect( stored.get( 'theme' ) ).toBe( 'false' ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : PAPER } , isDark : false , theme : 'light' } ) ;

        themes().setTheme( 'dark' ) ;
        turnSystem( false ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
        expect( stored.get( 'theme' ) ).toBe( 'true' ) ;
        expect( themes() ).toMatchObject( { isDark : true , theme : 'dark' } ) ;
    } ) ;

    test( 'the system again : the choice is forgotten , and the page follows' , () =>
    {
        const themes = open( { choice : true } ) ;

        themes().setTheme( 'system' ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'false' , 'data-theme' : 'day' } ) ;
        expect( stored.has( 'theme' ) ).toBe( false ) ;
        expect( themes() ).toMatchObject( { colors : { 'base-100' : PAPER } , isDark : false , theme : 'system' } ) ;

        turnSystem( true ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
        expect( themes() ).toMatchObject( { isDark : true , theme : 'system' } ) ;
    } ) ;

    test( 'the button leaves the system for the other theme' , () =>
    {
        const themes = open( { dark : true } ) ;

        themes().toggleIsDark() ;

        expect( themes() ).toMatchObject( { isDark : false , theme : 'light' } ) ;
    } ) ;

    test( 'the system chosen in another tab is followed here' , () =>
    {
        const themes = open( { choice : true } ) ;

        stored.delete( 'theme' ) ;
        window.dispatchEvent( new Event( 'storage' ) ) ;

        expect( attributes ).toEqual( { 'data-dark' : 'false' , 'data-theme' : 'day' } ) ;
        expect( themes() ).toMatchObject( { isDark : false , theme : 'system' } ) ;
    } ) ;

    test( 'another word changes nothing' , () =>
    {
        const themes = open( { choice : true } ) ;

        themes().setTheme( 'sepia' ) ;

        expect( writes ).toBe( 0 ) ;
        expect( themes() ).toMatchObject( { isDark : true , theme : 'dark' } ) ;
    } ) ;
} ) ;

describe( 'getThemeScript' , () =>
{
    const run = options =>
    {
        document.documentElement = document.querySelector( 'html' ) ;
        new Function( getThemeScript( { dark : 'night' , light : 'day' , ...options } ) )() ;
    } ;

    test( 'reads the key of the provider' , () =>
    {
        system.matches = false ;
        stored.set( 'my-theme' , 'true' ) ;

        run() ;
        expect( attributes ).toEqual( { 'data-dark' : 'false' , 'data-theme' : 'day' } ) ;

        run( { storageKey : 'my-theme' } ) ;
        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
    } ) ;
} ) ;
