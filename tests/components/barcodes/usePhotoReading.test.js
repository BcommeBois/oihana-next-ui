import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import usePhotoReading , { PHOTO } from '../../../src/components/barcodes/hooks/usePhotoReading' ;

import { PHOTO_CHOICE , PHOTO_NONE , PHOTO_READING , IDLE } from '../../../src/components/barcodes/scannerStatus' ;

import { runHook } from '../../support/hook' ;

const NAMES = [ 'BarcodeDetector' , 'createImageBitmap' , 'document' ] ;

const FILE = new Blob( [ 'photo' ] ) ;

const LARGE = { height : 3000 , width : 4000 } ;
const SMALL = { height : 700 , width : 500 } ;

const corners = [ { x : 0 , y : 0 } , { x : 100 , y : 0 } , { x : 100 , y : 50 } , { x : 0 , y : 50 } ] ;

const code = ( rawValue , format = 'ean_13' ) => ( { boundingBox : {} , cornerPoints : corners , format , rawValue } ) ;

describe( 'usePhotoReading' , () =>
{
    const before = NAMES.map( name => globalThis[ name ] ) ;

    let codes ;
    let given ;
    let size ;

    const run = options => runHook( () => usePhotoReading
    ({
        engine   : 'native' ,
        formats  : [ 'ean_13' , 'qr_code' ] ,
        onDetect : reading => given.push( reading ) ,
        ...options ,
    }) ) ;

    beforeEach( () =>
    {
        codes = [] ;
        given = [] ;
        size  = LARGE ;

        globalThis.createImageBitmap = async () => ( { ...size , close : () => null } ) ;

        globalThis.document = { createElement : () => ( { getContext : () => new Proxy( {} , { get : () => () => null } ) } ) } ;

        globalThis.BarcodeDetector = class
        {
            static getSupportedFormats = async () => [ 'ean_13' , 'qr_code' ] ;
            async detect() { return codes ; }
        } ;
    } ) ;

    afterEach( () =>
    {
        NAMES.forEach( ( name , rank ) => { globalThis[ name ] = before[ rank ] ; } ) ;
    } ) ;

    test( 'one code is given at once, and the camera is back' , async () =>
    {
        codes = [ code( '4006381333931' ) ] ;

        const hook = run() ;

        const reading = hook.current.read( FILE ) ;

        expect( hook.current.status ).toBe( PHOTO_READING ) ;

        await reading ;

        expect( given ).toMatchObject( [ { source : PHOTO , value : '4006381333931' } ] ) ;
        expect( hook.current.status ).toBe( IDLE ) ;
    } ) ;

    test( 'several codes are left to the user' , async () =>
    {
        codes = [ code( 'A' ) , code( 'B' ) ] ;

        const hook = run() ;

        await hook.current.read( FILE ) ;

        expect( given ).toEqual( [] ) ;
        expect( hook.current ).toMatchObject( { small : false , status : PHOTO_CHOICE } ) ;

        hook.current.choose( hook.current.codes[ 1 ] ) ;

        expect( given ).toMatchObject( [ { source : PHOTO , value : 'B' } ] ) ;
        expect( hook.current.status ).toBe( IDLE ) ;
    } ) ;

    test( 'a linear code of a small image is checked by the user, a QR code is not' , async () =>
    {
        size  = SMALL ;
        codes = [ code( '4006381333931' ) ] ;

        const hook = run() ;

        await hook.current.read( FILE ) ;

        expect( given ).toEqual( [] ) ;
        expect( hook.current ).toMatchObject( { small : true , status : PHOTO_CHOICE } ) ;

        codes = [ code( 'https://example.com' , 'qr_code' ) ] ;

        await hook.current.read( FILE ) ;

        expect( given ).toMatchObject( [ { value : 'https://example.com' } ] ) ;
    } ) ;

    test( 'no code, no engine, no image : it says which' , async () =>
    {
        const hook = run() ;

        await hook.current.read( FILE ) ;
        expect( hook.current.status ).toBe( PHOTO_NONE ) ;

        globalThis.createImageBitmap = async () => { throw new Error( 'No' ) ; } ;

        await hook.current.read( FILE ) ;
        expect( hook.current.status ).toBe( 'unreadable' ) ;

        delete globalThis.BarcodeDetector ;

        await hook.current.read( FILE ) ;
        expect( hook.current.status ).toBe( 'noEngine' ) ;

        await hook.current.read( undefined ) ;
        expect( hook.current.status ).toBe( 'noEngine' ) ;
        expect( given ).toEqual( [] ) ;
    } ) ;

    test( 'left before the end, the photo gives nothing' , async () =>
    {
        codes = [ code( 'A' ) ] ;

        const hook = run() ;

        const reading = hook.current.read( FILE ) ;

        hook.current.reset() ;

        await reading ;

        expect( given ).toEqual( [] ) ;
        expect( hook.current.status ).toBe( IDLE ) ;
    } ) ;
} ) ;
