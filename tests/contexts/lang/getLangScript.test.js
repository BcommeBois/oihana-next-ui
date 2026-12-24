import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , jest , test } from 'bun:test' ;

import dayjs from 'dayjs' ;

import getLangScript from '../../../src/contexts/lang/getLangScript' ;
import LANG_PENDING  from '../../../src/contexts/lang/langPending' ;
import LangProvider  from '../../../src/contexts/lang/provider' ;

import { runHook } from '../../support/hook' ;

const GLOBALS = [ 'document' , 'localStorage' , 'StorageEvent' , 'window' ] ;

const languages = [ 'fr' , 'en' ] ;

let attributes ;
let before ;
let mounted ;
let shown ;
let stored ;

const isHidden = () => attributes.has( LANG_PENDING ) ;

/** Runs the script as the page does, then says whether it is hidden. */
const start = ( options = {} ) =>
{
    new Function( getLangScript( { lang : 'fr' , languages , ...options } ) )() ;

    return isHidden() ;
} ;

beforeEach( () =>
{
    before     = Object.fromEntries( GLOBALS.map( name => [ name , globalThis[ name ] ] ) ) ;
    attributes = new Map() ;
    shown      = [] ;
    stored     = new Map() ;

    const documentElement =
    {
        lang            : 'fr' ,
        removeAttribute : name =>
        {
            shown.push( mounted?.lang ) ;
            attributes.delete( name ) ;
        } ,
        setAttribute : ( name , value ) => attributes.set( name , value ) ,
    } ;

    globalThis.document     = { cookie : '' , documentElement } ;
    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , setItem : ( key , value ) => stored.set( key , value ) } ;
    globalThis.StorageEvent = class extends Event {} ;
    globalThis.window       = new EventTarget() ;

    jest.useFakeTimers() ;
} ) ;

afterEach( () =>
{
    mounted?.hook?.unmount() ;
    mounted = null ;

    jest.useRealTimers() ;
    dayjs.locale( 'en' ) ;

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

/** The provider over a page served in French ; `lang` is the one of its last draw. */
const mount = () =>
{
    mounted = {} ;

    mounted.hook = runHook( () =>
    {
        const tree = LangProvider( { children : null , defaultLang : 'fr' , initialLang : 'fr' , languages } ) ;

        mounted.lang = tree.props.value.lang ;

        return tree ;
    } ) ;
} ;

describe( 'getLangScript' , () =>
{
    test( 'hides the page for a reader of another language, and for nobody else' , () =>
    {
        expect( start() ).toBe( false ) ;

        for ( const value of [ '"fr"' , '"it"' , 'null' , '{' , '["en"]' ] )
        {
            stored.set( 'lang' , value ) ;
            expect( start() ).toBe( false ) ;
        }

        stored.set( 'lang' , '"en"' ) ;
        expect( start( { storageKey : 'other' } ) ).toBe( false ) ;
        expect( start() ).toBe( true ) ;
    } ) ;

    test( 'a storage that is closed leaves the page as it is' , () =>
    {
        globalThis.localStorage = { getItem : () => { throw new Error( 'denied' ) ; } } ;

        expect( start() ).toBe( false ) ;
    } ) ;

    test( 'the page is back on its own when nothing starts' , () =>
    {
        stored.set( 'lang' , '"en"' ) ;
        start( { timeout : 500 } ) ;

        jest.advanceTimersByTime( 499 ) ;
        expect( isHidden() ).toBe( true ) ;

        jest.advanceTimersByTime( 1 ) ;
        expect( isHidden() ).toBe( false ) ;
    } ) ;

    test( 'the provider shows it once the language is in place, never before' , () =>
    {
        stored.set( 'lang' , '"en"' ) ;
        start() ;
        mount() ;

        expect( isHidden() ).toBe( false ) ;
        expect( shown ).toEqual( [ 'en' ] ) ;
        expect( document.documentElement.lang ).toBe( 'en' ) ;
    } ) ;
} ) ;
