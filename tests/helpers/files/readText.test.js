import { afterEach , describe , expect , test } from 'bun:test' ;

import decodeText from '../../../src/helpers/files/decodeText' ;
import readText   from '../../../src/helpers/files/readText' ;

const utf8 = text => new TextEncoder().encode( text ) ;

const WINDOWS_SUMMER = [ 0xE9 , 0x74 , 0xE9 ] ; // « été »

describe( 'decodeText' , () =>
{
    test( 'UTF-8, with or without its mark' , () =>
    {
        expect( decodeText( utf8( 'été €' ) ) ).toBe( 'été €' ) ;
        expect( decodeText( new Uint8Array( [ 0xEF , 0xBB , 0xBF , ...utf8( 'été' ) ] ) ) ).toBe( 'été' ) ;
    } ) ;

    test( 'the encoding of Windows, when it is not UTF-8' , () =>
    {
        expect( decodeText( new Uint8Array( [ ...WINDOWS_SUMMER , 0x80 ] ) ) ).toBe( 'été€' ) ;
    } ) ;

    test( 'UTF-16, told by its mark' , () =>
    {
        expect( decodeText( new Uint8Array( [ 0xFF , 0xFE , 0xE9 , 0x00 ] ) ) ).toBe( 'é' ) ;
        expect( decodeText( new Uint8Array( [ 0xFE , 0xFF , 0x00 , 0xE9 ] ) ) ).toBe( 'é' ) ;
    } ) ;

    test( 'one end of line' , () =>
    {
        expect( decodeText( utf8( 'a\r\nb\rc\nd' ) ) ).toBe( 'a\nb\nc\nd' ) ;
    } ) ;

    test( 'cut in the middle of a letter : still UTF-8, without that letter' , () =>
    {
        const cut = utf8( 'aé' ).subarray( 0 , 2 ) ;

        expect( decodeText( cut , { truncated : true } ) ).toBe( 'a' ) ;
    } ) ;
} ) ;

describe( 'readText' , () =>
{
    const { fetch } = globalThis ;

    afterEach( () =>
    {
        globalThis.fetch = fetch ;
    } ) ;

    test( 'a file, up to the limit' , async () =>
    {
        const file = new Blob( [ 'abcdef' ] ) ;

        expect( await readText( file ) ).toEqual( { text : 'abcdef' , truncated : false } ) ;
        expect( await readText( file , { maxBytes : 6 } ) ).toEqual( { text : 'abcdef' , truncated : false } ) ;
        expect( await readText( file , { maxBytes : 4 } ) ).toEqual( { text : 'abcd' , truncated : true } ) ;
    } ) ;

    test( 'an address and its headers ; past the limit, the rest is not asked for' , async () =>
    {
        let asked     = null ;
        let cancelled = false ;
        let pulled    = 0 ;

        const body = new ReadableStream(
        {
            cancel : () => { cancelled = true ; } ,
            pull   : controller => { pulled++ ; controller.enqueue( utf8( 'abc' ) ) ; } ,
        } ) ;

        globalThis.fetch = async ( url , options ) =>
        {
            asked = { headers : options.headers , url } ;
            return new Response( body ) ;
        } ;

        const read = await readText( { headers : { Authorization : 'x' } , url : '/a.txt' } , { maxBytes : 5 } ) ;

        expect( read ).toEqual( { text : 'abcab' , truncated : true } ) ;
        expect( asked ).toEqual( { headers : { Authorization : 'x' } , url : '/a.txt' } ) ;
        expect( cancelled ).toBe( true ) ;
        expect( pulled ).toBeLessThan( 5 ) ;
    } ) ;

    test( 'a refusal keeps its status' , async () =>
    {
        globalThis.fetch = async () => new Response( null , { status : 403 } ) ;

        await expect( readText( '/a.txt' ) ).rejects.toMatchObject( { status : 403 } ) ;
    } ) ;
} ) ;
