import { describe , expect , test } from 'bun:test' ;

import { spawnSync } from 'node:child_process' ;
import { mkdirSync , mkdtempSync , readFileSync , writeFileSync } from 'node:fs' ;
import { tmpdir } from 'node:os' ;
import { join , resolve } from 'node:path' ;

const SCRIPT = resolve( import.meta.dir , '../../scripts/inject-version.js' ) ;

/**
 * Runs the injector in a throwaway application holding only what it reads and writes.
 */
const inject = pwa =>
{
    const root = mkdtempSync( join( tmpdir() , 'inject-' ) ) ;
    mkdirSync( join( root , 'src' ) ) ;
    mkdirSync( join( root , 'public' ) ) ;
    writeFileSync( join( root , 'package.json' ) , JSON.stringify( { pwa , version : '1.2.3' } ) ) ;
    const run = spawnSync( 'bun' , [ SCRIPT ] , { cwd : root , encoding : 'utf-8' , env : { ...process.env , SOURCE_COMMIT : 'abc123' } } ) ;
    return { root , run , sw : run.status === 0 ? readFileSync( join( root , 'public/sw.js' ) , 'utf-8' ) : null } ;
} ;

/**
 * Runs a worker against a stand-in for its global scope, and tells which requests it answers and which pages it keeps.
 */
const start = sw =>
{
    const listeners = {} ;
    const kept      = [] ;
    const origin    = 'https://app.test' ;

    const cache  = { match : async () => undefined , put : async request => kept.push( request.url ?? request ) } ;
    const caches = { match : async () => undefined , open : async () => cache } ;
    const fetch  = async () => ( { clone : () => ( {} ) , headers : new Headers( { 'content-type' : 'text/html' } ) , ok : true , redirected : false } ) ;
    const self   = { addEventListener : ( type , listener ) => { listeners[ type ] = listener ; } , location : { origin } } ;

    new Function( 'self' , 'caches' , 'fetch' , sw )( self , caches , fetch ) ;

    return {
        kept ,

        answers : async ( path , { destination = '' , mode = 'navigate' } = {} ) =>
        {
            let answer = null ;
            listeners.fetch( { request : { destination , method : 'GET' , mode , url : new URL( path , origin ).href } , respondWith : response => { answer = response ; } } ) ;
            await answer ;
            await Bun.sleep( 0 ) ;
            return answer !== null ;
        } ,

        keep : async path =>
        {
            let work = null ;
            listeners.message( { data : { type : 'CACHE_PAGE' , url : path } , waitUntil : promise => { work = promise ; } } ) ;
            await work ;
        } ,
    } ;
} ;

describe( 'oihana-inject-version' , () =>
{
    test( 'the offline worker gets the shell, its cache name and no placeholder left' , () =>
    {
        const { sw } = inject( { cachePrefix : 'wms' , offline : true , offlineShell : '/offline' } ) ;
        expect( sw ).toContain( "const CACHE_NAME = 'wms-v1.2.3' ;" ) ;
        expect( sw ).toContain( "const OFFLINE_SHELL = '/offline' ;" ) ;
        expect( sw ).not.toMatch( /__[A-Z_]+__/ ) ;
    } ) ;

    test( 'without a shell, the constant is empty and the worker writes its own page' , () =>
    {
        const { root , sw } = inject( { offline : true } ) ;
        expect( sw ).toContain( "const OFFLINE_SHELL = '' ;" ) ;
        expect( JSON.parse( readFileSync( join( root , 'public/version.json' ) , 'utf-8' ) ) ).toEqual( { commit : 'abc123' , version : '1.2.3' } ) ;
    } ) ;

    test( 'a shell that is not a path of the application is refused' , () =>
    {
        const { run } = inject( { offline : true , offlineShell : 'https://elsewhere.test/offline' } ) ;
        expect( run.status ).not.toBe( 0 ) ;
        expect( run.stderr ).toContain( 'pwa.offlineShell' ) ;
    } ) ;

    test( 'the worker stays out of the excluded paths and of what is under them, and keeps the rest' , async () =>
    {
        const worker = start( inject( { excludedPaths : [ '/share' ] , offline : true } ).sw ) ;

        expect( await worker.answers( '/share' ) ).toBe( false ) ;
        expect( await worker.answers( '/share/abc?folder=2' ) ).toBe( false ) ;
        expect( await worker.answers( '/share/abc/files/1' , { destination : 'image' , mode : 'no-cors' } ) ).toBe( false ) ;
        await worker.keep( '/share/abc' ) ;
        expect( worker.kept ).toEqual( [] ) ;

        expect( await worker.answers( '/shared' ) ).toBe( true ) ;
        await worker.keep( '/orders' ) ;
        expect( worker.kept ).toEqual( [ 'https://app.test/shared' , 'https://app.test/orders' ] ) ;
    } ) ;

    test( 'without excluded paths, every page is kept as before' , async () =>
    {
        const { sw } = inject( { offline : true } ) ;
        const worker = start( sw ) ;

        expect( sw ).toContain( 'const EXCLUDED_PATHS = [] ;' ) ;
        expect( await worker.answers( '/share/abc' ) ).toBe( true ) ;
        expect( worker.kept ).toEqual( [ 'https://app.test/share/abc' ] ) ;
    } ) ;

    test( 'excluded paths that are not a list of paths are refused, and so is a shell among them' , () =>
    {
        for ( const excludedPaths of [ '/share' , [ 'share' ] , [ '/' ] , [ '/share/' ] , [ 3 ] ] )
        {
            const { run } = inject( { excludedPaths , offline : true } ) ;
            expect( run.status ).not.toBe( 0 ) ;
            expect( run.stderr ).toContain( 'pwa.excludedPaths' ) ;
        }

        const { run } = inject( { excludedPaths : [ '/share' ] , offline : true , offlineShell : '/share/offline' } ) ;
        expect( run.status ).not.toBe( 0 ) ;
        expect( run.stderr ).toContain( 'pwa.excludedPaths' ) ;
    } ) ;
} ) ;
