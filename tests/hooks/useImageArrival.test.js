import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useImageArrival from '../../src/hooks/useImageArrival' ;

import { runHook } from '../support/hook' ;

const now = performance.now ;

let clock = 0 ;

beforeEach( () => { clock = 0 ; performance.now = () => clock ; } ) ;
afterEach( () => { performance.now = now ; } ) ;

/** An `<img>` on its way, or already ended. */
const imageOf = ( { complete = false , naturalWidth = 0 } = {} ) => Object.assign( new EventTarget() , { complete , naturalWidth } ) ;

const follow = ( image , options ) =>
{
    const imageRef = { current : image } ;

    return runHook( () => useImageArrival( '/a.png' , { imageRef , ...options } ) ) ;
} ;

const after = ( ms , image , event ) => { clock += ms ; image.dispatchEvent( new Event( event ) ) ; } ;

describe( 'the arrival of an <img>' , () =>
{
    test( 'an image that was there before anyone listened is ready' , () =>
    {
        expect( follow( imageOf( { complete : true , naturalWidth : 10 } ) ).current ).toBe( 'ready' ) ;
    } ) ;

    test( 'one that ended with nothing has failed' , () =>
    {
        expect( follow( imageOf( { complete : true } ) ).current ).toBe( 'failed' ) ;
    } ) ;

    test( 'waits, then arrives' , () =>
    {
        const image = imageOf() ;
        const hook  = follow( image ) ;

        expect( hook.current ).toBe( 'waiting' ) ;

        after( 500 , image , 'load' ) ;
        expect( hook.current ).toBe( 'arrived' ) ;
    } ) ;

    test( 'a very short wait is the one of the cache : nothing to announce' , () =>
    {
        const image = imageOf() ;
        const hook  = follow( image ) ;

        after( 20 , image , 'load' ) ;
        expect( hook.current ).toBe( 'ready' ) ;
    } ) ;

    test( 'waits, then fails' , () =>
    {
        const image = imageOf() ;
        const hook  = follow( image ) ;

        after( 500 , image , 'error' ) ;
        expect( hook.current ).toBe( 'failed' ) ;
    } ) ;

    test( 'says nothing when it is not asked, or without an element' , () =>
    {
        expect( follow( imageOf() , { enabled : false } ).current ).toBeNull() ;
        expect( follow( null ).current ).toBeNull() ;
    } ) ;

    test( 'another source starts again, and the late answer of the first is ignored' , () =>
    {
        const imageRef = { current : imageOf() } ;
        const first    = imageRef.current ;

        let source = '/a.png' ;
        let again ;

        const hook = runHook( () =>
        {
            again = React.useState( 0 )[ 1 ] ;
            return useImageArrival( source , { imageRef } ) ;
        } ) ;

        after( 500 , first , 'load' ) ;
        expect( hook.current ).toBe( 'arrived' ) ;

        source           = '/b.png' ;
        imageRef.current = imageOf() ;
        again( 1 ) ;

        expect( hook.current ).toBe( 'waiting' ) ;

        after( 500 , first , 'error' ) ;
        expect( hook.current ).toBe( 'waiting' ) ;
    } ) ;
} ) ;
