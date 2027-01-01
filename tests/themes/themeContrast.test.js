import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import chroma from 'chroma-js' ;

/** The least contrast of a text on its background. */
const CONTRAST = 4.5 ;

const PAIRS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;

const css = readFileSync( new URL( '../../src/themes/daisyui/oihana.css' , import.meta.url ) , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

const themes = css.split( '@plugin' ).slice( 1 ).map( block =>
( {
    colors : Object.fromEntries( [ ...block.matchAll( /--color-([\w-]+)\s*:\s*(#\w{6})/g ) ].map( ( [ , key , value ] ) => [ key , value ] ) ) ,
    name   : block.match( /name\s*:\s*"([^"]+)"/ )[ 1 ] ,
} ) ) ;

test( 'the two themes are read' , () =>
{
    expect( themes.map( ( { name } ) => name ) ).toEqual( [ 'oihana-ui-light' , 'oihana-ui-dark' ] ) ;
} ) ;

describe.each( themes )( '$name' , ( { colors } ) =>
{
    test.each( PAIRS )( 'the text on %s is readable' , key =>
    {
        expect( chroma.contrast( colors[ key ] , colors[ `${ key }-content` ] ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;

    test.each( [ 'info' , 'success' , 'warning' , 'error' ] )( '%s is readable as a text on the page' , key =>
    {
        expect( chroma.contrast( colors[ key ] , colors[ 'base-100' ] ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;

    test.each( [ 'base-100' , 'base-200' , 'base-300' ] )( 'the text of the page is readable on %s' , key =>
    {
        expect( chroma.contrast( colors[ 'base-content' ] , colors[ key ] ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;
} ) ;
