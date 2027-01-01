import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import chroma from 'chroma-js' ;

import { compile } from 'tailwindcss' ;

const read = path => readFileSync( new URL( `../../src/themes/${ path }` , import.meta.url ) , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

const base   = read( 'base.css' ) ;
const oihana = read( 'daisyui/oihana.css' ) ;

const MORE = '[data-display-contrast="more"]' ;

/** The page itself, or a block of it. */
const within = mark => `${ mark }${ MORE } ,\n${ mark } ${ MORE }` ;

/** The colours a rule gives : `--color-base-100` is `base-100`, and `--display-edge` is `edge`. */
const colorsOf = ( css , selector ) =>
{
    const start = css.indexOf( `\n${ selector }\n{` ) ;

    expect( start ).not.toBe( -1 ) ;

    return Object.fromEntries( [ ...css.slice( start , css.indexOf( '}' , start ) ).matchAll( /--(?:color|display)-([\w-]+)\s*:\s*(#\w{6})/g ) ].map( ( [ , key , value ] ) => [ key , value ] ) ) ;
} ;

const themes =
[
    { colors : { ...colorsOf( base , MORE ) , ...colorsOf( oihana , within( '[data-theme="oihana-ui-light"]' ) ) } , name : 'light' } ,
    { colors : { ...colorsOf( base , within( '[data-dark="true"]' ) ) , ...colorsOf( oihana , within( '[data-theme="oihana-ui-dark"]' ) ) } , name : 'dark' } ,
] ;

const COLORS  = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const GROUNDS = [ 'base-100' , 'base-200' , 'base-300' ] ;

describe.each( themes )( 'more contrast, $name' , ( { colors } ) =>
{
    test.each( COLORS )( '%s is readable on the page, and under its text' , key =>
    {
        expect( chroma.contrast( colors[ key ] , colors[ 'base-100' ] ) ).toBeGreaterThanOrEqual( 7 ) ;
        expect( chroma.contrast( colors[ key ] , colors[ 'base-200' ] ) ).toBeGreaterThanOrEqual( 4.5 ) ;
        expect( chroma.contrast( colors[ key ] , colors[ 'base-300' ] ) ).toBeGreaterThanOrEqual( 4.5 ) ;
        expect( chroma.contrast( colors[ key ] , colors[ `${ key }-content` ] ) ).toBeGreaterThanOrEqual( 7 ) ;
    } ) ;

    test.each( GROUNDS )( 'the ink and the edges are seen on %s' , ground =>
    {
        expect( chroma.contrast( colors[ 'base-content' ] , colors[ ground ] ) ).toBeGreaterThanOrEqual( 7 ) ;
        expect( chroma.contrast( colors.edge , colors[ ground ] ) ).toBeGreaterThanOrEqual( 3 ) ;
    } ) ;
} ) ;

test( 'a code has one ink' , () =>
{
    expect( base ).toMatch( /\[data-display-contrast="more"\] pre :is\( \.token , \.linenumber \)\s*\{\s*color : inherit !important ;/ ) ;
} ) ;

test( 'the edges take the stronger colour, and the grounds keep theirs' , async () =>
{
    const colors = '@theme { --color-base-200 : #eee ; --color-base-300 : #ddd ; }' ;

    const { build } = await compile( `${ readFileSync( new URL( '../../node_modules/tailwindcss/theme.css' , import.meta.url ) , 'utf8' ) } ${ colors } ${ base } @tailwind utilities ;` ) ;

    const css = build( [ 'border-base-200' , 'border-base-300' , 'divide-base-300' , 'bg-base-300' , 'contrasted:underline' ] ) ;

    expect( css ).toContain( 'border-color: var(--display-edge, var(--color-base-300))' ) ;
    expect( css ).toContain( 'border-color: var(--display-line, var(--color-base-200))' ) ;
    expect( css ).toMatch( /\.bg-base-300 \{\s*background-color: var\(--color-base-300\)/ ) ;
    expect( css ).toContain( '[data-display-contrast="more"] *' ) ;
} ) ;
