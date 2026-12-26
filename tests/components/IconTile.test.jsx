import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import IconDrawing from '../../src/components/icons/IconDrawing' ;
import IconTile    from '../../src/components/icons/IconTile' ;

import { getIconTileClassNames , shapes , sizes } from '../../src/themes/components/iconTile' ;

const SRC  = '/icons/house.svg' ;
const TEAL = '#0D9488' ;

const drawing = props => renderToStaticMarkup( <IconDrawing src={ SRC } { ...props } /> ) ;
const tile    = props => renderToStaticMarkup( <IconTile src={ SRC } { ...props } /> ) ;

/** The classes of the outer box. */
const boxOf = html => html.match( /class="([^"]*)"/ )[ 1 ].split( ' ' ) ;

describe( 'IconDrawing' , () =>
{
    test( 'is a mask in the colour of the text, hidden from a screen reader' , () =>
    {
        const html = drawing( { className : 'size-5' , style : { color : 'red' } } ) ;

        expect( html ).toContain( 'mask:url(&quot;/icons/house.svg&quot;)' ) ;
        expect( html ).toContain( 'aria-hidden="true"' ) ;
        expect( html ).toContain( 'color:red' ) ;
        expect( boxOf( html ) ).toEqual( expect.arrayContaining( [ 'bg-current' , 'forced-color-adjust-none' , '[print-color-adjust:exact]' , 'size-5' ] ) ) ;
    } ) ;

    test( 'keeps an address that holds quotes and brackets inside its url' , () =>
    {
        expect( drawing( { src : '/a") red' } ) ).toContain( 'url(&quot;/a\\&quot;) red&quot;)' ) ;
    } ) ;

    test( 'draws nothing without an address' , () =>
    {
        for ( const src of [ undefined , null , '' ] )
        {
            expect( drawing( { src } ) ).toBe( '' ) ;
        }
    } ) ;
} ) ;

describe( 'IconTile' , () =>
{
    test( 'puts the drawing on its colour, in the ink of a drawing' , () =>
    {
        const html = tile( { color : TEAL } ) ;

        expect( html ).toContain( `background-color:${ TEAL };color:#ffffff` ) ;
        expect( html ).toContain( 'mask:url(' ) ;
        expect( boxOf( html ) ).toContain( 'rounded-full' ) ;
        expect( boxOf( html ) ).not.toContain( 'bg-base-300' ) ;
    } ) ;

    test( 'takes the greys of the theme without a colour' , () =>
    {
        const html = tile() ;

        expect( boxOf( html ) ).toEqual( expect.arrayContaining( [ 'bg-base-300' , 'text-base-content/70' ] ) ) ;
        expect( html ).not.toContain( 'background-color' ) ;
    } ) ;

    test( 'shows a dot in the same box without a drawing, dashed without a colour' , () =>
    {
        const colored = tile( { color : TEAL , size : 'lg' , src : null } ) ;
        const empty   = tile( { size : 'lg' , src : '' } ) ;

        for ( const html of [ colored , empty ] )
        {
            expect( html ).not.toContain( 'mask:' ) ;
            expect( boxOf( html ) ).toContain( 'size-8' ) ;
            expect( boxOf( html ) ).not.toContain( 'rounded-full' ) ;
        }

        expect( colored ).toContain( `background-color:${ TEAL }` ) ;
        expect( colored ).not.toContain( 'border-dashed' ) ;
        expect( empty ).toContain( 'border-dashed' ) ;
    } ) ;

    test( 'plain drops the shape and the colour, and keeps the box' , () =>
    {
        const html = tile( { color : TEAL , plain : true , shape : 'hexagon' , size : 'sm' } ) ;

        expect( html ).not.toContain( TEAL ) ;
        expect( boxOf( html ) ).toContain( 'size-5' ) ;
        expect( boxOf( html ) ).not.toContain( 'mask' ) ;
    } ) ;

    test( 'takes the ink it is given' , () =>
    {
        expect( tile( { color : TEAL , ink : '#123456' } ) ).toContain( ';color:#123456' ) ;
        expect( tile( { ink : '#123456' , plain : true } ) ).toContain( 'color:#123456' ) ;
        expect( tile( { ink : '#123456' } ) ).toContain( 'color:#123456' ) ;
    } ) ;

    test( 'falls back to the default shape and size' , () =>
    {
        expect( tile( { shape : 'star' , size : 'huge' } ) ).toBe( tile() ) ;
    } ) ;
} ) ;

describe( 'getIconTileClassNames' , () =>
{
    test( 'gives each shape and each size classes of its own' , () =>
    {
        expect( new Set( shapes.map( shape => getIconTileClassNames( { shape } ) ) ).size ).toBe( shapes.length ) ;
        expect( new Set( sizes.map( size => getIconTileClassNames( { size } ) ) ).size ).toBe( sizes.length ) ;
    } ) ;

    test( 'cuts with a mask, or draws an edge : never both' , () =>
    {
        for ( const shape of shapes )
        {
            const classes = getIconTileClassNames( { shape } ).split( ' ' ) ;
            expect( classes.includes( 'mask' ) ).toBe( !classes.includes( 'ring-inset' ) ) ;
        }

        expect( getIconTileClassNames( { shape : 'hexagon-2' } ) ).toContain( 'mask mask-hexagon-2' ) ;
    } ) ;
} ) ;
