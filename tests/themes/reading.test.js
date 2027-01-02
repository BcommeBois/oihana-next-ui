import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { compile } from 'tailwindcss' ;

import { TRUNCATE_NAME } from '../../src/themes/typography/textOverflow' ;

const read = path => readFileSync( new URL( `../../${ path }` , import.meta.url ) , 'utf8' ) ;

const theme = read( 'node_modules/tailwindcss/theme.css' ) ;

const styles = async classes => ( await compile( `${ theme } ${ read( 'src/themes/base.css' ) } @tailwind utilities ;` ) ).build( classes ) ;

/** What is between the braces that follow a selector. */
const bodyOf = ( css , selector ) =>
{
    const start = css.indexOf( selector ) ;

    expect( start ).not.toBe( -1 ) ;

    return css.slice( css.indexOf( '{' , start ) + 1 , css.indexOf( '}' , start ) ) ;
} ;

describe( 'more space in the texts' , () =>
{
    test( 'every line of the theme under 1.5 goes to 1.5' , async () =>
    {
        const body = bodyOf( await styles( [] ) , '[data-display-spacing="wide"] {' ) ;

        const names = [ ...theme.matchAll( /(--text-\w+--line-height|--leading-(?:tight|snug)):/g ) ].map( ( [ , name ] ) => name ).filter( name => name !== '--text-base--line-height' ) ;

        expect( names.length ).toBeGreaterThan( 10 ) ;
        expect( names.filter( name => !new RegExp( `${ name }\\s*:\\s*1\\.5\\s*;` ).test( body ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'every spacing between letters goes to 0.12' , async () =>
    {
        const body  = bodyOf( await styles( [] ) , '[data-display-spacing="wide"] {' ) ;
        const names = [ ...theme.matchAll( /(--tracking-\w+):/g ) ].map( ( [ , name ] ) => name ) ;

        expect( names ).toHaveLength( 6 ) ;
        expect( names.filter( name => !new RegExp( `${ name }\\s*:\\s*0\\.12em` ).test( body ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'what is aligned letter by letter keeps its own, and all that is in it' , async () =>
    {
        const css = await styles( [] ) ;

        const listOf = pattern => css.match( pattern )?.[ 1 ].split( ',' ).map( name => name.trim() ) ;

        const spared = listOf( /\[data-display-spacing="wide"\] :not\(([^)]*)\)/ ) ;
        const normal = listOf( /\[data-display-spacing="wide"\] :is\(([^)]*)\)\s*\{\s*letter-spacing\s*:\s*normal/ ) ;

        expect( normal ).toEqual( [ 'svg' , 'pre' , 'code' , 'kbd' , 'samp' , '.font-mono' , '.otp' , '.textLayer' , '[class*="spinner-"]' ] ) ;
        expect( spared.filter( name => !name.endsWith( ' *' ) ) ).toEqual( normal ) ;
        expect( normal.filter( name => name !== 'samp' && !spared.includes( `${ name } *` ) ) ).toEqual( [] ) ;
    } ) ;

    test( '`spaced:` is for these texts alone, `text-longer:` for larger ones too' , async () =>
    {
        const css = await styles( [ 'spaced:hidden' , 'text-longer:hidden' ] ) ;

        expect( css ).toMatch( /spaced\\:hidden[^}]*:is\(\[data-display-spacing="wide"\] \*\)/ ) ;
        expect( css ).toMatch( /text-longer\\:hidden[^}]*data-display-text~="large"\] \*, ?\[data-display-spacing="wide"\] \*/ ) ;
    } ) ;

    test( 'a name takes two lines there' , () =>
    {
        expect( TRUNCATE_NAME ).toContain( 'text-longer:line-clamp-2' ) ;
    } ) ;
} ) ;

describe( 'the font made to be read' , () =>
{
    test( 'takes the place of the fonts of the texts, and not of the one of a code' , async () =>
    {
        const body = bodyOf( await styles( [] ) , 'html[data-display-font="readable"]' ) ;

        expect( [ ...body.matchAll( /(--[\w-]+)\s*:\s*var\(--display-font\)/g ) ].map( ( [ , name ] ) => name ) ).toEqual( [ '--font-sans' , '--font-serif' , '--font-heading' ] ) ;
    } ) ;
} ) ;
