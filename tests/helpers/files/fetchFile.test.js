import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import fetchFile from '../../../src/helpers/files/fetchFile' ;

const { fetch , location } = globalThis ;

beforeEach( () =>
{
    globalThis.location = { href : 'https://example.org/page' } ;
    globalThis.fetch    = async address => new Response( 'sound' , { headers : { 'content-type' : 'audio/mpeg' } , status : address.includes( 'missing' ) ? 404 : 200 } ) ;
} ) ;

afterEach( () =>
{
    globalThis.fetch    = fetch ;
    globalThis.location = location ;
} ) ;

describe( 'fetchFile' , () =>
{
    test( 'named after its address, or as asked' , async () =>
    {
        const file = await fetchFile( '/sounds/old%20harbour.mp3?v=2' ) ;

        expect( file.name ).toBe( 'old harbour.mp3' ) ;
        expect( file.type ).toBe( 'audio/mpeg' ) ;
        expect( ( await fetchFile( 'https://example.org/' , { name : 'sound' } ) ).name ).toBe( 'sound' ) ;
    } ) ;

    test( 'rejected when nothing comes back' , () =>
    {
        expect( fetchFile( '/missing.mp3' ) ).rejects.toThrow( '404' ) ;
    } ) ;
} ) ;
