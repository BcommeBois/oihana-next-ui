import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import chroma from 'chroma-js' ;

const read = path => readFileSync( new URL( `../../${ path }` , import.meta.url ) , 'utf8' ) ;

const base = read( 'src/themes/base.css' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

/** The rule whose selector starts a line with these words. */
const ruleOf = selector =>
{
    const start = base.search( new RegExp( `^\\s*${ selector.replace( /[.*+?^${}()|[\]\\]/g , '\\$&' ) }` , 'm' ) ) ;

    expect( start ).not.toBe( -1 ) ;

    return base.slice( start , base.indexOf( '}' , start ) ) ;
} ;

describe( 'the edge of a field' , () =>
{
    test( 'is the one of daisyUI without a theme that gives it' , () =>
    {
        const edge = /--input-color:\s*color-mix\(in oklab, var\(--color-base-content\) 20%, #0000\)/ ;

        for ( const name of [ 'input' , 'select' , 'textarea' , 'fileinput' ] )
        {
            expect( read( `node_modules/daisyui/components/${ name }.css` ) ).toMatch( edge ) ;
        }

        expect( ruleOf( ':is( .input , .select' ) ).toContain( 'var(--field-edge, color-mix( in oklab , var(--color-base-content) 20% , transparent ))' ) ;
        expect( ruleOf( ':is( .checkbox , .radio )' ) ).toContain( 'var(--input-color, var(--field-edge, color-mix( in oklab , currentColor 20% , transparent )))' ) ;
    } ) ;

    test( 'in more contrast, is the one of more contrast' , () =>
    {
        expect( ruleOf( '[data-display-contrast="more"] :is( .input , .select' ) ).toContain( '--input-color : var(--display-edge)' ) ;
        expect( ruleOf( '[data-display-contrast="more"] :is( .checkbox' ) ).not.toContain( '--field-edge' ) ;
    } ) ;

    // The two values of `wiki/accessibility/standards.md`.
    test.each( [ [ 'oihana-ui-light' , 0.6 ] , [ 'oihana-ui-dark' , 0.5 ] ] )( 'documented for %s holds 3:1' , ( name , share ) =>
    {
        const oihana = read( 'src/themes/daisyui/oihana.css' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;
        const theme  = oihana.slice( oihana.search( new RegExp( `name\\s*:\\s*"?${ name }` ) ) ) ;

        const colorOf = key => chroma( new RegExp( `--color-${ key }\\s*:\\s*([^;]+?)\\s*;` ).exec( theme )[ 1 ] ) ;

        for ( const ground of [ 'base-100' , 'base-200' , 'base-300' ] )
        {
            const edge = chroma.mix( colorOf( ground ) , colorOf( 'base-content' ) , share , 'rgb' ) ;

            expect( chroma.contrast( edge , colorOf( ground ) ) ).toBeGreaterThanOrEqual( 3 ) ;
        }
    } ) ;
} ) ;

describe( 'what takes the focus' , () =>
{
    test( 'is scrolled out from under the bars that stay' , () =>
    {
        expect( ruleOf( ':focus-visible' ) ).toContain( 'scroll-margin-block : var(--focus-room-top, 0px) var(--focus-room-bottom, 0px)' ) ;
        expect( ruleOf( '.drawer-content:has( > .navbar:is( .sticky , .fixed ) )' ) ).toContain( '--focus-room-top : 4.5rem' ) ;
    } ) ;

    test( 'has no such room in a window, which scrolls over them, nor in the bar itself' , () =>
    {
        expect( ruleOf( 'dialog , [popover] , .drawer-content > .navbar' ) ).toMatch( /--focus-room-bottom : 0px ;\s*--focus-room-top\s+: 0px/ ) ;
    } ) ;
} ) ;
