import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useBarcodeScanner from '../../../src/components/barcodes/hooks/useBarcodeScanner' ;

import { runHook } from '../../support/hook' ;

const wait = ( delay = 5 ) => new Promise( resolve => setTimeout( resolve , delay ) ) ;

const NAMES = [ 'BarcodeDetector' , 'document' , 'isSecureContext' , 'navigator' ] ;

const refusal = name => Object.assign( new Error( name ) , { name } ) ;

const makeStream = torch =>
{
    const track = Object.assign( new EventTarget() ,
    {
        applied          : [] ,
        applyConstraints : async function( constraints ) { this.applied.push( constraints ) ; } ,
        getCapabilities  : () => ( { torch } ) ,
        stopped          : false ,
        stop() { this.stopped = true ; } ,
    } ) ;

    return { getTracks : () => [ track ] , getVideoTracks : () => [ track ] , track } ;
} ;

describe( 'useBarcodeScanner' , () =>
{
    const before = NAMES.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

    const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

    const running = [] ;

    let asked ;
    let codes ;
    let page ;
    let video ;

    const run = options =>
    {
        const calls    = { codes : [] , errors : [] , ready : [] } ;
        const videoRef = { current : video } ;

        const hook = runHook( () => useBarcodeScanner
        ({
            interval : 1 ,
            onDetect : ( { value } ) => calls.codes.push( value ) ,
            onError  : ( error , status ) => calls.errors.push( [ error.name , status ] ) ,
            onReady  : ( { engine } ) => calls.ready.push( engine ) ,
            videoRef ,
            ...options ,
        }) ) ;

        running.push( hook ) ;

        return { calls , hook } ;
    } ;

    beforeEach( () =>
    {
        asked = [] ;
        codes = [] ;
        page  = Object.assign( new EventTarget() , { visibilityState : 'visible' } ) ;
        video = { play : async () => null , readyState : 4 , srcObject : null } ;

        put( 'BarcodeDetector' , class
        {
            static async getSupportedFormats() { return [ 'qr_code' ] ; }
            async detect() { return codes ; }
        } ) ;

        put( 'document' , page ) ;
        put( 'isSecureContext' , true ) ;
        put( 'navigator' , { mediaDevices : { getUserMedia : constraints => new Promise( ( give , refuse ) => asked.push( { constraints , give , refuse } ) ) } } ) ;
    } ) ;

    afterEach( () =>
    {
        for ( const hook of running.splice( 0 ) )
        {
            hook.unmount() ;
        }

        NAMES.forEach( ( name , index ) =>
        {
            if ( before[ index ] )
            {
                Object.defineProperty( globalThis , name , before[ index ] ) ;
            }
            else
            {
                delete globalThis[ name ] ;
            }
        } ) ;
    } ) ;

    const QR = { formats : [ 'qr_code' ] } ;

    test( 'films, says it is ready once, and reports a code held in view one time' , async () =>
    {
        const { calls , hook } = run( QR ) ;

        expect( hook.current.status ).toBe( 'starting' ) ;
        expect( asked ).toHaveLength( 1 ) ;
        expect( asked[ 0 ].constraints.video.facingMode ).toEqual( { ideal : 'environment' } ) ;

        codes = [ { format : 'qr_code' , rawValue : 'HELLO' } ] ;

        const stream = makeStream() ;
        asked[ 0 ].give( stream ) ;
        await wait( 30 ) ;

        expect( hook.current.status ).toBe( 'scanning' ) ;
        expect( video.srcObject ).toBe( stream ) ;
        expect( calls ).toEqual( { codes : [ 'HELLO' ] , errors : [] , ready : [ 'native' ] } ) ;

        hook.unmount() ;
        running.pop() ;

        expect( stream.track.stopped ).toBe( true ) ;
        expect( video.srcObject ).toBeNull() ;
    } ) ;

    test( 'reports a code again once it has left the view' , async () =>
    {
        const { calls } = run( { ...QR , dedupeDelay : 15 } ) ;

        codes = [ { format : 'qr_code' , rawValue : 'A' } ] ;
        asked[ 0 ].give( makeStream() ) ;
        await wait( 20 ) ;
        codes = [] ;
        await wait( 40 ) ;
        codes = [ { format : 'qr_code' , rawValue : 'A' } ] ;
        await wait( 15 ) ;

        expect( calls.codes ).toEqual( [ 'A' , 'A' ] ) ;
    } ) ;

    test( 'says why the camera is not there, and opens it again on demand' , async () =>
    {
        const { calls , hook } = run( QR ) ;

        asked[ 0 ].refuse( refusal( 'NotAllowedError' ) ) ;
        await wait() ;
        expect( hook.current.status ).toBe( 'denied' ) ;

        hook.current.retry() ;
        asked[ 1 ].refuse( refusal( 'NotReadableError' ) ) ;
        await wait() ;
        expect( hook.current.status ).toBe( 'noCamera' ) ;
        expect( calls.errors ).toEqual( [ [ 'NotAllowedError' , 'denied' ] , [ 'NotReadableError' , 'noCamera' ] ] ) ;

        hook.current.retry() ;
        asked[ 2 ].give( makeStream() ) ;
        await wait() ;
        expect( hook.current.status ).toBe( 'scanning' ) ;
    } ) ;

    test( 'closes the camera when the engine cannot start, and starts both over' , async () =>
    {
        const Detector = globalThis.BarcodeDetector ;
        const stream   = makeStream() ;

        delete globalThis.BarcodeDetector ;

        const { calls , hook } = run( { ...QR , engine : 'native' } ) ;

        asked[ 0 ].give( stream ) ;
        await wait() ;

        expect( hook.current.status ).toBe( 'noEngine' ) ;
        expect( stream.track.stopped ).toBe( true ) ;
        expect( calls.errors ).toEqual( [ [ 'Error' , 'noEngine' ] ] ) ;

        put( 'BarcodeDetector' , Detector ) ;
        hook.current.retry() ;
        asked.at( -1 ).give( makeStream() ) ;
        await wait() ;

        expect( hook.current.status ).toBe( 'scanning' ) ;
    } ) ;

    test( 'asks for nothing without HTTPS, nor while it is not active' , async () =>
    {
        expect( run( { ...QR , active : false } ).hook.current.status ).toBe( 'idle' ) ;

        put( 'isSecureContext' , false ) ;
        const { calls , hook } = run( { ...QR , engine : 'native' } ) ;
        await wait() ;

        expect( hook.current.status ).toBe( 'insecure' ) ;
        expect( calls.errors ).toEqual( [] ) ;
        expect( asked ).toHaveLength( 0 ) ;
    } ) ;

    test( 'closes the camera of a hidden page, and says when it is unplugged' , async () =>
    {
        const { hook } = run( QR ) ;
        const stream   = makeStream() ;

        asked[ 0 ].give( stream ) ;
        await wait() ;

        page.visibilityState = 'hidden' ;
        page.dispatchEvent( new Event( 'visibilitychange' ) ) ;
        expect( hook.current.status ).toBe( 'idle' ) ;
        expect( stream.track.stopped ).toBe( true ) ;

        page.visibilityState = 'visible' ;
        page.dispatchEvent( new Event( 'visibilitychange' ) ) ;
        const again = makeStream() ;
        asked[ 1 ].give( again ) ;
        await wait() ;
        expect( hook.current.status ).toBe( 'scanning' ) ;

        again.track.dispatchEvent( new Event( 'ended' ) ) ;
        await wait() ;
        expect( hook.current.status ).toBe( 'noCamera' ) ;
    } ) ;

    test( 'lights the torch where there is one' , async () =>
    {
        const { hook } = run( QR ) ;
        const stream   = makeStream( true ) ;

        asked[ 0 ].give( stream ) ;
        await wait() ;
        expect( hook.current.torch ).toEqual( { available : true , on : false } ) ;

        await hook.current.toggleTorch() ;
        expect( hook.current.torch.on ).toBe( true ) ;
        expect( stream.track.applied ).toEqual( [ { advanced : [ { torch : true } ] } ] ) ;
    } ) ;
} ) ;
