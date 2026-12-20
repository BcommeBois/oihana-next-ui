import { describe , expect , test } from 'bun:test' ;

import { readdirSync , readFileSync } from 'node:fs' ;
import { resolve } from 'node:path' ;

import { ALIASED_DIRS , buildExports , INTERNAL_DIRS , SRC_DIRS } from '../../scripts/generate-exports.js' ;

const ROOT = resolve( import.meta.dir , '../..' ) ;

const folders = readdirSync( resolve( ROOT , 'src' ) , { withFileTypes : true } )
    .filter( entry => entry.isDirectory() )
    .map( entry => entry.name ) ;

describe( 'generate-exports' , () =>
{
    test( 'every folder of src/ is published or said internal' , () =>
    {
        const classified = new Set( [ ...SRC_DIRS , ...Object.values( ALIASED_DIRS ) , ...INTERNAL_DIRS ] ) ;

        expect( folders.filter( name => !classified.has( name ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'the core folder is exported' , () =>
    {
        expect( buildExports()[ './core/*' ] ).toBe( './src/core/*' ) ;
    } ) ;

    test( 'package.json holds what the generator writes' , () =>
    {
        const pkg = JSON.parse( readFileSync( resolve( ROOT , 'package.json' ) , 'utf8' ) ) ;

        expect( pkg.exports ).toEqual( buildExports() ) ;
    } ) ;
} ) ;
