import { expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { Glob } from 'bun' ;

const SRC = new URL( '../../src/' , import.meta.url ).pathname ;

const found = ( folders , pattern ) => [ ...new Glob( `${ folders }/**/*.{js,jsx}` ).scanSync( SRC ) ].flatMap( path =>
{
    // Without the comments, which start a line.
    const code = readFileSync( SRC + path , 'utf8' ).replace( /^\s*\{?\/\*[\s\S]*?\*\//gm , '' ).replace( /^\s*\/\/.*$/gm , '' ) ;

    return [ ...code.matchAll( pattern ) ].map( ( [ match ] ) => `${ path } : ${ match }` ) ;
} ) ;

test( 'no text of the library is in pixels : it would not follow the size the reader chose' , () =>
{
    expect( found( '{components,contexts,display,motions,themes}' , /text-\[[\d.]+px\]/g ) ).toEqual( [] ) ;
} ) ;

test( 'nor is an icon : its size is a `rem`' , () =>
{
    expect( found( '{components,display}' , /<[A-Z]\w*(?:\s[^<>]*)?\ssize=\{ *\d+ *\}/g ) ).toEqual( [] ) ;
} ) ;
