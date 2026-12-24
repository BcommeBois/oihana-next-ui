import { afterEach , describe , expect , test } from 'bun:test' ;

import preloadTrimmer from '../../../src/helpers/audio/preloadTrimmer' ;

const { window } = globalThis ;

afterEach( () =>
{
    globalThis.window = window ;
} ) ;

describe( 'preloadTrimmer' , () =>
{
    test( 'ready in a page, nothing on a server' , async () =>
    {
        globalThis.window = undefined ;
        expect( await preloadTrimmer() ).toBe( false ) ;

        globalThis.window = {} ;
        expect( await preloadTrimmer() ).toBe( true ) ;
    } ) ;
} ) ;
