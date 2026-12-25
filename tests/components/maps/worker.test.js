import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

const WORKER = 'maplibre-gl/dist/maplibre-gl-worker.mjs' ;

const read = path => readFileSync( path , 'utf8' ) ;

describe( 'the worker of the map engine' , () =>
{
    test( 'is named by a literal, that Next reads to serve it' , () =>
    {
        const engine = read( new URL( '../../../src/components/maps/engine/index.js' , import.meta.url ) ) ;

        expect( engine ).toContain( `new URL( '${ WORKER }' , import.meta.url )` ) ;
    } ) ;

    test( 'is a single file : Next would leave behind one it imports' , () =>
    {
        const worker = read( Bun.resolveSync( WORKER , import.meta.dir ) ) ;

        expect( worker.length ).toBeGreaterThan( 100_000 ) ;
        expect( worker ).not.toMatch( /(?:from|import)\s*["']\.{0,2}\// ) ;
    } ) ;
} ) ;
