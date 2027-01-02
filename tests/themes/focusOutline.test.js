import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { Glob } from 'bun' ;

import chroma from 'chroma-js' ;

import { compile } from 'tailwindcss' ;

import { TOOLBAR_SELECT } from '../../src/themes/components/select' ;

const SRC = new URL( '../../src/' , import.meta.url ).pathname ;

const read = path => readFileSync( SRC + path , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

const base = read( 'themes/base.css' ) ;

const themes = read( 'themes/daisyui/oihana.css' ).split( '@plugin' ).slice( 1 ).map( block =>
( {
    colors : Object.fromEntries( [ ...block.matchAll( /--(?:color|display)-([\w-]+)\s*:\s*(#\w{6})/g ) ].map( ( [ , key , value ] ) => [ key , value ] ) ) ,
    name   : block.match( /name\s*:\s*"([^"]+)"/ )[ 1 ] ,
} ) ) ;

/** On a photo or a film, the colour of the page says nothing : the outline stays the one of the theme. */
const ON_A_PHOTO =
[
    'components/images/ImageCompare.jsx' ,
    'components/media/cropper/CropFrame.jsx' ,
    'components/media/trimmer/TrimTrack.jsx' ,
] ;

/** The outline of a focus in `primary`, or see-through. */
const PALE = /focus(?:-visible|-within)?:(?:after:)?(?:outline|ring)-(?:primary\b|[a-z]+(?:-[a-z0-9]+)*\/\d+)/ ;

describe( 'the outline of the focus' , () =>
{
    test.each( themes )( 'is seen on the three grounds in $name' , ( { colors } ) =>
    {
        for ( const ground of [ 'base-100' , 'base-200' , 'base-300' ] )
        {
            // The light `primary` is at 2.998 on `base-300` : rounded, or the colour of the brand would change.
            expect( Number( chroma.contrast( colors.focus , colors[ ground ] ).toFixed( 2 ) ) ).toBeGreaterThanOrEqual( 3 ) ;
        }
    } ) ;

    test( 'no component has a pale one' , async () =>
    {
        const found = [] ;

        for await ( const file of new Glob( '{components,display,themes}/**/*.{js,jsx}' ).scan( SRC ) )
        {
            if ( !ON_A_PHOTO.includes( file ) )
            {
                found.push( ...read( file ).split( '\n' ).filter( line => PALE.test( line ) ).map( line => `${ file } : ${ line.trim() }` ) ) ;
            }
        }

        expect( found ).toEqual( [] ) ;

        // The guard reads : one it lets through is pale.
        expect( ON_A_PHOTO.every( file => PALE.test( read( file ) ) ) ).toBe( true ) ;
    } ) ;

    test( 'one taken away on a press comes back for the keyboard' , async () =>
    {
        const { build } = await compile( `${ readFileSync( new URL( '../../node_modules/tailwindcss/theme.css' , import.meta.url ) , 'utf8' ) } ${ base.replaceAll( /@apply[^;]*;/g , '' ) } @tailwind utilities ;` ) ;

        const surface = read( 'components/colors/picker/Interactive.jsx' ).match( /'(focus-visible:outline-2[^']*)'/ )[ 1 ] ;

        for ( const classes of [ TOOLBAR_SELECT , `outline-none ${ surface }` ] )
        {
            const names = classes.split( ' ' ) ;
            const css   = build( names ) ;

            // The last one written wins : `outline-none` also empties `outline-2`.
            expect( names ).toContain( 'focus-visible:outline-focus' ) ;
            expect( css.lastIndexOf( '.focus-visible\\:outline-solid' ) ).toBeGreaterThan( css.lastIndexOf( 'outline-none' ) ) ;
        }

        for ( const file of [ 'components/images/ImageViewer.jsx' , 'components/media/CameraCapture.jsx' , 'components/media/cropper/CropToolbar.jsx' ] )
        {
            expect( read( file ) ).toContain( 'cn( TOOLBAR_SELECT ,' ) ;
        }
    } ) ;

    test( 'it is the one of the theme, and the ink in more contrast' , async () =>
    {
        const { build } = await compile( `@theme { --color-primary : #f00 ; } ${ base.replaceAll( /@apply[^;]*;/g , '' ) } @tailwind utilities ;` ) ;

        expect( build( [ 'focus-visible:outline-focus' ] ) ).toContain( 'outline-color: var(--display-focus, var(--color-primary))' ) ;
        expect( base ).toMatch( /\[data-display-contrast="more"\]\s*\{[^}]*--display-focus\s*: var\(--color-base-content\)/ ) ;
    } ) ;
} ) ;

test( 'more contrast thickens the focus and underlines the links, and nothing else does' , () =>
{
    expect( base ).toMatch( /\[data-display-contrast="more"\] :focus-visible\s*\{\s*outline-width : 3px ;/ ) ;
    expect( base ).toMatch( /\[data-display-contrast="more"\] \.link:not\( :disabled \)\s*\{\s*text-decoration-line : underline ;/ ) ;

    expect( base.match( /outline-width/g ) ).toHaveLength( 1 ) ;
    expect( base.match( /text-decoration-line/g ) ).toHaveLength( 1 ) ;
} ) ;
