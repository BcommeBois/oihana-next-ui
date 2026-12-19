import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import writeStorage from '../../../src/helpers/storage/writeStorage' ;

let cookies ;
let events ;
let stored ;

beforeEach( () =>
{
    cookies = [] ;
    events  = [] ;
    stored  = new Map() ;

    globalThis.localStorage = { setItem : ( key , value ) => stored.set( key , String( value ) ) } ;
    globalThis.document     = { set cookie( value ) { cookies.push( value ) ; } } ;
    globalThis.window       = { dispatchEvent : event => events.push( event ) } ;
    globalThis.StorageEvent = class { constructor( type , { key } ) { this.type = type ; this.key = key ; } } ;
} ) ;

afterEach( () =>
{
    delete globalThis.localStorage ;
    delete globalThis.document ;
    delete globalThis.window ;
    delete globalThis.StorageEvent ;
} ) ;

const cookieValue = () => decodeURIComponent( cookies[ 0 ].split( ';' )[ 0 ].split( '=' ).slice( 1 ).join( '=' ) ) ;

describe( 'writeStorage' , () =>
{
    test( 'keeps the JSON in local storage and tells the other readers' , () =>
    {
        writeStorage( 'list' , { owner : 'a' , items : [ 1 ] } ) ;

        expect( stored.get( 'list' ) ).toBe( '{"owner":"a","items":[1]}' ) ;
        expect( events.map( event => [ event.type , event.key ] ) ).toEqual( [ [ 'storage' , 'list' ] ] ) ;
    } ) ;

    test( 'writes the JSON of an object or an array in the cookie' , () =>
    {
        writeStorage( 'list' , { owner : 'a' , items : [ 1 ] } ) ;
        expect( cookieValue() ).toBe( '{"owner":"a","items":[1]}' ) ;

        cookies = [] ;
        writeStorage( 'keys' , [ 'x' , 'y' ] ) ;
        expect( cookieValue() ).toBe( '["x","y"]' ) ;
    } ) ;

    test( 'writes a string, a number or a boolean as it is in the cookie' , () =>
    {
        writeStorage( 'mode' , 'grid' ) ;
        writeStorage( 'open' , true ) ;
        writeStorage( 'size' , 14 ) ;

        expect( cookies.map( cookie => cookie.split( ';' )[ 0 ] ) ).toEqual( [ 'mode=grid' , 'open=true' , 'size=14' ] ) ;
    } ) ;

    test( 'writes no cookie when asked not to' , () =>
    {
        writeStorage( 'list' , { items : [] } , { cookie : false } ) ;

        expect( cookies ).toEqual( [] ) ;
        expect( stored.get( 'list' ) ).toBe( '{"items":[]}' ) ;
    } ) ;
} ) ;
