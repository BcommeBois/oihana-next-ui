import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { Glob } from 'bun' ;

import chroma from 'chroma-js' ;

import { compile } from 'tailwindcss' ;

const SRC = new URL( '../../src/' , import.meta.url ).pathname ;

const read = path => readFileSync( SRC + path , 'utf8' ) ;

/** The least contrast of a text on its background. */
const CONTRAST = 4.5 ;

const base = read( 'themes/base.css' ) ;

const themes = read( 'themes/daisyui/oihana.css' ).replace( /\/\*[\s\S]*?\*\//g , '' ).split( '@plugin' ).slice( 1 ).map( block =>
( {
    colors : Object.fromEntries( [ ...block.matchAll( /--color-([\w-]+)\s*:\s*(#\w{6})/g ) ].map( ( [ , key , value ] ) => [ key , value ] ) ) ,
    name   : block.match( /name\s*:\s*"([^"]+)"/ )[ 1 ] ,
} ) ) ;

/** How much of the ink is in the grey. */
const share = Number( /--text-color-muted\s*:[^;]*--color-base-content\)\s*(\d+)%/.exec( base )[ 1 ] ) / 100 ;

/**
 * The greys under 75 % that stay, and how many in each file : a decorative icon or sign, or a
 * control that is disabled. A text is not one of them : it takes `text-muted`.
 */
const KEPT =
{
    'components/ContactBadge.jsx'                 : 1 ,
    'components/checkboxes/CheckMatrix.jsx'       : 1 ,
    'components/filters/FilterChip.jsx'           : 1 ,
    'components/filters/FilterOption.jsx'         : 1 ,
    'components/filters/FilterSettingsButton.jsx' : 1 ,
    'components/filters/OptionFilterPicker.jsx'   : 1 ,
    'components/icons/Flag.jsx'                   : 1 ,
    'components/inputs/SignaturePad.jsx'          : 2 ,
    'components/layouts/FormZone.jsx'             : 1 ,
    'components/lists/IndexRail.jsx'              : 1 ,
    'components/media/FileDropzone.jsx'           : 2 ,
    'components/media/UploadQueue.jsx'            : 1 ,
    'components/panels/GroupBrowser.jsx'          : 1 ,
    'components/players/AudioPlayer.jsx'          : 1 ,
    'components/ranges/DualRangeInput.jsx'        : 1 ,
    'components/recent/RecentChipsBar.jsx'        : 3 ,
    'components/settings/styles.js'               : 1 ,
    'components/tabs/ResponsiveLinkTabs.jsx'      : 1 ,
    'components/trees/PathTree.jsx'               : 2 ,
    'themes/components/calendar.js'               : 2 ,
    'themes/components/emptyState.js'             : 1 ,
    'themes/components/iconTile.js'               : 1 ,
    'themes/components/timePicker.js'             : 1 ,
} ;

describe( 'text-muted' , () =>
{
    test.each( themes )( 'is readable on the page in $name' , ( { colors } ) =>
    {
        for ( const ground of [ 'base-100' , 'base-200' ] )
        {
            const grey = chroma.mix( colors[ ground ] , colors[ 'base-content' ] , share , 'rgb' ) ;

            expect( chroma.contrast( grey , colors[ ground ] ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
        }
    } ) ;

    test( 'is a class of Tailwind, for the texts alone' , async () =>
    {
        const [ block ] = /@theme inline\s*\{[^}]*--text-color-muted[^}]*\}/.exec( base ) ;

        const { build } = await compile( `@theme { --color-base-content : #2E3440 ; } ${ block } @tailwind utilities ;` ) ;

        const css = build( [ 'text-muted' , 'bg-muted' , 'border-muted' ] ) ;

        expect( css ).toContain( 'var(--color-base-content) 75%' ) ;
        expect( css ).not.toContain( '.bg-muted' ) ;
        expect( css ).not.toContain( '.border-muted' ) ;
    } ) ;
} ) ;

test( 'no text of the library is in a paler grey' , () =>
{
    const found = {} ;

    for ( const path of new Glob( '{components,contexts,display,motions,themes}/**/*.{js,jsx}' ).scanSync( SRC ) )
    {
        // Without the comments, which start a line : `'image/*'` is not one. Nor the colour of a pattern, `after:text-base-content/20`.
        const code = read( path ).replace( /^\s*\{?\/\*[\s\S]*?\*\//gm , '' ).replace( /^\s*\/\/.*$/gm , '' ) ;

        const greys = code.match( /(?<!after:)text-base-content\/(?:[1-6]?\d|7[0-4])\b/g ) ;

        if ( greys )
        {
            found[ path ] = greys.length ;
        }
    }

    expect( found ).toEqual( KEPT ) ;
} ) ;
