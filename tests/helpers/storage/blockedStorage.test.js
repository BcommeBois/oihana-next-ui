import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import removeStorage from '../../../src/helpers/storage/removeStorage' ;
import writeStorage  from '../../../src/helpers/storage/writeStorage' ;

import getThemeScript from '../../../src/contexts/themes/getThemeScript' ;

const KEYS = [ 'document' , 'localStorage' , 'StorageEvent' , 'window' ] ;

let attributes ;
let cookies ;
let events ;
let saved ;

/** A browser told to keep nothing : reading `localStorage` is enough to throw. */
beforeEach( () =>
{
    attributes = {} ;
    cookies    = [] ;
    events     = [] ;
    saved      = KEYS.map( key => Object.getOwnPropertyDescriptor( globalThis , key ) ) ;

    const define = ( key , descriptor ) => Object.defineProperty( globalThis , key , { configurable : true , ...descriptor } ) ;

    define( 'document' , { value : { set cookie( value ) { cookies.push( value ) ; } , documentElement : { setAttribute : ( name , value ) => { attributes[ name ] = value ; } } } } ) ;
    define( 'localStorage' , { get : () => { throw new Error( 'SecurityError' ) ; } } ) ;
    define( 'StorageEvent' , { value : class { constructor( _type , { key } ) { this.key = key ; } } } ) ;
    define( 'window' , { value : { dispatchEvent : event => events.push( event.key ) , matchMedia : () => ( { matches : true } ) } } ) ;
} ) ;

afterEach( () => KEYS.forEach( ( key , i ) =>
{
    delete globalThis[ key ] ;

    if ( saved[ i ] ) { Object.defineProperty( globalThis , key , saved[ i ] ) ; }
} ) ) ;

describe( 'a storage that is blocked' , () =>
{
    test( 'stops neither a write nor a removal : the cookie and the event go on' , () =>
    {
        writeStorage( 'lang' , 'fr' ) ;
        removeStorage( 'lang' ) ;

        expect( cookies.map( cookie => cookie.split( ';' )[ 0 ] ) ).toEqual( [ 'lang=fr' , 'lang=' ] ) ;
        expect( events ).toEqual( [ 'lang' , 'lang' ] ) ;
    } ) ;

    test( 'leaves the theme of the system' , () =>
    {
        new Function( getThemeScript( { dark : 'night' , light : 'day' } ) )() ;

        expect( attributes ).toEqual( { 'data-dark' : 'true' , 'data-theme' : 'night' } ) ;
    } ) ;
} ) ;
