import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { createDetector , preloadScanner } from '../../../src/components/barcodes/engine' ;

const FILE = readFileSync( new URL( '../../../node_modules/zxing-wasm/dist/reader/zxing_reader.wasm' , import.meta.url ) ) ;

const missing = () => new Response( 'Not found' , { status : 404 } ) ;
const served  = () => new Response( FILE , { headers : { 'content-type' : 'application/wasm' } } ) ;

describe( 'the WebAssembly reader' , () =>
{
    const { fetch }  = globalThis ;
    const { error }  = console ;
    const hadWindow  = 'window' in globalThis ;

    let answer ;
    let asked ;

    beforeEach( () =>
    {
        asked = [] ;

        globalThis.fetch = async url =>
        {
            asked.push( String( url ) ) ;
            return answer() ;
        } ;

        // The module says each failed load in the console.
        console.error = () => null ;

        if ( !hadWindow )
        {
            globalThis.window = globalThis ;
        }
    } ) ;

    afterEach( () =>
    {
        globalThis.fetch = fetch ;
        console.error    = error ;

        if ( !hadWindow )
        {
            delete globalThis.window ;
        }
    } ) ;

    // One test : the reader is loaded once for the page, the order is the subject.
    test( 'says that its file is missing, then loads it when it is there, once' , async () =>
    {
        answer = missing ;

        await expect( createDetector( [ 'qr_code' ] , { engine : 'zxing' } ) ).rejects.toThrow() ;
        expect( asked[ 0 ] ).toMatch( /^\/zxing\/\d+\.\d+\.\d+\/zxing_reader\.wasm$/ ) ;
        expect( await preloadScanner( { force : true } ) ).toBe( false ) ;

        answer = served ;
        asked  = [] ;

        const { detector , engine } = await createDetector( [ 'qr_code' ] , { engine : 'zxing' } ) ;

        expect( engine ).toBe( 'zxing' ) ;
        expect( typeof detector.detect ).toBe( 'function' ) ;
        expect( await preloadScanner( { force : true } ) ).toBe( true ) ;
        expect( asked ).toHaveLength( 1 ) ;
    } ) ;
} ) ;
