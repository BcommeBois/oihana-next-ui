import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import readCookie from '../../../src/helpers/storage/readCookie' ;
import readParamOrCookie from '../../../src/helpers/storage/readParamOrCookie' ;
import readStoredCookie , { decodeStoredValue } from '../../../src/helpers/storage/readStoredCookie' ;

/**
 * The cookies of a request, as Next.js hands them : already decoded.
 */
const makeStore = values => ( { get : name => ( name in values ? { name , value : values[ name ] } : undefined ) } ) ;

/**
 * What `writeStorage` puts in the cookie for a value : JSON for an object,
 * the text of anything else.
 */
const written = value => ( value !== null && typeof value === 'object' ? JSON.stringify( value ) : String( value ) ) ;

describe( 'readCookie' , () =>
{
    let saved ;

    beforeEach( () =>
    {
        saved = globalThis.document ;
        globalThis.document = { cookie : `theme=${ encodeURIComponent( 'dark & calm' ) }; empty=; broken=%E0%A4%A; tab=notes` } ;
    } ) ;

    afterEach( () =>
    {
        if ( saved === undefined )
        {
            delete globalThis.document ;
        }
        else
        {
            globalThis.document = saved ;
        }
    } ) ;

    test( 'the value, decoded' , () =>
    {
        expect( readCookie( 'theme' ) ).toBe( 'dark & calm' ) ;
        expect( readCookie( 'tab' ) ).toBe( 'notes' ) ;
        expect( readCookie( 'empty' ) ).toBe( '' ) ;
    } ) ;

    test( 'null without the cookie, or for a value that does not decode' , () =>
    {
        expect( readCookie( 'them' ) ).toBe( null ) ;
        expect( readCookie( 'broken' ) ).toBe( null ) ;
        expect( readCookie( '' ) ).toBe( null ) ;
    } ) ;

    test( 'null on the server' , () =>
    {
        delete globalThis.document ;

        expect( readCookie( 'theme' ) ).toBe( null ) ;
    } ) ;
} ) ;

describe( 'readStoredCookie' , () =>
{
    test( 'every shape writeStorage writes, read back' , () =>
    {
        for ( const value of [ true , false , 42 , 2.5 , 'grid' , { open : [ 'a' , 'b' ] } , [ 1 , 2 ] ] )
        {
            expect( readStoredCookie( makeStore( { key : written( value ) } ) , 'key' ) ).toEqual( value ) ;
        }
    } ) ;

    test( 'a string that looks like JSON text stays a string' , () =>
    {
        expect( decodeStoredValue( '"quoted"' ) ).toBe( '"quoted"' ) ;
        expect( decodeStoredValue( '007' ) ).toBe( '007' ) ;
    } ) ;

    test( 'the default without the cookie, or for a value refused' , () =>
    {
        const store = makeStore( { display : 'table' , empty : '' } ) ;

        expect( readStoredCookie( store , 'missing' , { defaultValue : 'grid' } ) ).toBe( 'grid' ) ;
        expect( readStoredCookie( store , 'empty' , { defaultValue : 'grid' } ) ).toBe( 'grid' ) ;
        expect( readStoredCookie( store , 'display' , { defaultValue : 'grid' , accept : value => [ 'grid' , 'list' ].includes( value ) } ) ).toBe( 'grid' ) ;
        expect( readStoredCookie( store , 'missing' ) ).toBe( null ) ;
    } ) ;

    test( 'a boolean kept as a boolean only' , () =>
    {
        const isBoolean = value => typeof value === 'boolean' ;

        expect( readStoredCookie( makeStore( { open : 'false' } ) , 'open' , { defaultValue : true , accept : isBoolean } ) ).toBe( false ) ;
        expect( readStoredCookie( makeStore( { open : 'yes' } ) , 'open' , { defaultValue : true , accept : isBoolean } ) ).toBe( true ) ;
    } ) ;

    test( 'no store, no key : the default' , () =>
    {
        expect( readStoredCookie( null , 'open' , { defaultValue : 1 } ) ).toBe( 1 ) ;
        expect( readStoredCookie( makeStore( {} ) , '' , { defaultValue : 1 } ) ).toBe( 1 ) ;
    } ) ;
} ) ;

describe( 'readParamOrCookie' , () =>
{
    const store = makeStore( { filters__books__year : '2025' } ) ;

    test( 'the address first' , () =>
    {
        expect( readParamOrCookie( { year : '2026' } , 'year' , store , 'filters__books__year' ) ).toBe( '2026' ) ;
    } ) ;

    test( 'an empty or missing parameter leaves the cookie to speak' , () =>
    {
        expect( readParamOrCookie( { year : '' } , 'year' , store , 'filters__books__year' ) ).toBe( '2025' ) ;
        expect( readParamOrCookie( {} , 'year' , store , 'filters__books__year' ) ).toBe( '2025' ) ;
    } ) ;

    test( 'nothing from either : an empty string' , () =>
    {
        expect( readParamOrCookie( {} , 'year' , store , 'filters__books__month' ) ).toBe( '' ) ;
        expect( readParamOrCookie( {} , 'year' , store ) ).toBe( '' ) ;
        expect( readParamOrCookie( undefined , 'year' ) ).toBe( '' ) ;
    } ) ;
} ) ;
