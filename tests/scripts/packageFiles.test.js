import { describe , expect , test } from 'bun:test' ;

import { existsSync , readdirSync , readFileSync , statSync } from 'node:fs' ;
import { dirname , join , relative , resolve } from 'node:path' ;

import { INTERNAL_DIRS } from '../../scripts/generate-exports.js' ;

const ROOT = resolve( import.meta.dir , '../..' ) ;

const { files } = JSON.parse( readFileSync( join( ROOT , 'package.json' ) , 'utf8' ) ) ;

const LEFT_OUT = files.filter( entry => entry.startsWith( '!' ) ).map( entry => entry.slice( 1 ) ) ;

const isLeftOut = path => LEFT_OUT.some( out => path === out || path.startsWith( `${ out }/` ) ) ;

const CODE = /\.(js|jsx|mjs)$/ ;

const walk = dir => readdirSync( join( ROOT , dir ) , { withFileTypes : true } ).flatMap( entry =>
{
    const path = `${ dir }/${ entry.name }` ;

    if ( isLeftOut( path ) )
    {
        return [] ;
    }

    return entry.isDirectory() ? walk( path ) : CODE.test( entry.name ) ? [ path ] : [] ;
} ) ;

const IMPORTS = /^\s*(?:import|export)\s(?:[^'";]*?from\s*)?['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/gm ;

const withoutComments = source => source.replace( /\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm , '' ) ;

const EXTENSIONS = [ '' , '.js' , '.jsx' , '.mjs' , '/index.js' , '/index.jsx' ] ;

const isFile = path => existsSync( path ) && statSync( path ).isFile() ;

describe( 'the files of the npm package' , () =>
{
    const published = walk( 'src' ) ;

    test( 'the showcase stays out' , () =>
    {
        expect( INTERNAL_DIRS.every( dir => isLeftOut( `src/${ dir }` ) ) ).toBe( true ) ;
        expect( LEFT_OUT.every( path => existsSync( join( ROOT , path ) ) ) ).toBe( true ) ;
        expect( published.length ).toBeGreaterThan( 1000 ) ;
    } ) ;

    test( 'what is published imports nothing that is left out' , () =>
    {
        const broken = [] ;

        for ( const file of published )
        {
            for ( const [ , from , dynamic ] of withoutComments( readFileSync( join( ROOT , file ) , 'utf8' ) ).matchAll( IMPORTS ) )
            {
                const specifier = from ?? dynamic ;

                if ( specifier.startsWith( '@/' ) )
                {
                    broken.push( `${ file } → ${ specifier }` ) ;
                    continue ;
                }

                if ( !specifier.startsWith( '.' ) )
                {
                    continue ;
                }

                const base  = resolve( ROOT , dirname( file ) , specifier ) ;
                const found = EXTENSIONS.map( extension => base + extension ).find( isFile ) ;

                if ( !found || isLeftOut( relative( ROOT , found ) ) )
                {
                    broken.push( `${ file } → ${ specifier }` ) ;
                }
            }
        }

        expect( broken ).toEqual( [] ) ;
    } ) ;
} ) ;
