import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import watchAddress from '../../../src/helpers/images/watchAddress' ;

const now  = performance.now ;
const real = globalThis.Image ;

let asked = [] ;
let clock = 0 ;
let rank  = 0 ;

/** An address no test has used : what is known of one lasts as long as the page. */
const fresh = () => `/icon-${ rank++ }.svg` ;

beforeEach( () =>
{
    asked = [] ;
    clock = 0 ;

    performance.now  = () => clock ;
    globalThis.Image = class { constructor() { asked.push( this ) ; } } ;
} ) ;

afterEach( () =>
{
    performance.now  = now ;
    globalThis.Image = real ;
} ) ;

const listen = src =>
{
    const heard = [] ;

    return { heard , stop : watchAddress( src , status => heard.push( status ) ) } ;
} ;

describe( 'the reading of an address' , () =>
{
    test( 'is done once for everyone, the way a mask is asked for' , () =>
    {
        const src = fresh() ;
        const a   = listen( src ) ;
        const b   = listen( src ) ;

        expect( asked ).toHaveLength( 1 ) ;
        expect( asked[ 0 ].src ).toBe( src ) ;
        expect( asked[ 0 ].crossOrigin ).toBe( 'anonymous' ) ;

        clock = 500 ;
        asked[ 0 ].onload() ;

        expect( a.heard ).toEqual( [ 'waiting' , 'arrived' ] ) ;
        expect( b.heard ).toEqual( [ 'waiting' , 'arrived' ] ) ;

        // Whoever comes later finds it there.
        expect( listen( src ).heard ).toEqual( [ 'ready' ] ) ;
        expect( asked ).toHaveLength( 1 ) ;
    } ) ;

    test( 'a file of the cache is ready, at once or almost' , () =>
    {
        const quick = listen( fresh() ) ;

        clock = 20 ;
        asked[ 0 ].onload() ;
        expect( quick.heard ).toEqual( [ 'waiting' , 'ready' ] ) ;

        globalThis.Image = class { complete = true ; naturalWidth = 24 ; } ;
        expect( listen( fresh() ).heard ).toEqual( [ 'ready' ] ) ;
    } ) ;

    test( 'one that failed is read again once nobody shows it' , () =>
    {
        const src = fresh() ;
        const a   = listen( src ) ;

        asked[ 0 ].onerror() ;
        expect( a.heard ).toEqual( [ 'waiting' , 'failed' ] ) ;

        const b = listen( src ) ;
        expect( b.heard ).toEqual( [ 'failed' ] ) ;

        a.stop() ;
        b.stop() ;

        expect( listen( src ).heard ).toEqual( [ 'waiting' ] ) ;
        expect( asked ).toHaveLength( 2 ) ;
    } ) ;

    test( 'whoever left hears nothing more' , () =>
    {
        const a = listen( fresh() ) ;

        a.stop() ;
        asked[ 0 ].onload() ;

        expect( a.heard ).toEqual( [ 'waiting' ] ) ;
    } ) ;
} ) ;
