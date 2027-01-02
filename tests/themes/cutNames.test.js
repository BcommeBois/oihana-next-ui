import { expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { Glob } from 'bun' ;

const SRC = new URL( '../../src/' , import.meta.url ).pathname ;

/** Where the height is counted, or where one line is the point : the name stays on one. */
const ONE_LINE =
[
    'components/LabelBadge.jsx' ,
    'components/grids/CellGrid.jsx' ,
    'components/images/ImageCompare.jsx' ,
    'components/inputs/NumericKeypad.jsx' ,
    'components/recent/RecentChipsBar.jsx' ,
    'components/scheduler/SchedulerEvent.jsx' ,
    'components/scheduler/SchedulerTimeGrid.jsx' ,
    'components/scheduler/SchedulerTimeline.jsx' ,
    'display/ui/Navbar.jsx' ,
    'themes/components/map.js' ,
    'themes/components/scheduler.js' ,
] ;

test( 'a name is cut on one line only where its height is counted : elsewhere, `TRUNCATE_NAME`' , () =>
{
    const found = [ ...new Glob( '{components,display,themes}/**/*.{js,jsx}' ).scanSync( SRC ) ].filter( path => !path.startsWith( 'themes/typography/' ) ).filter( path =>
    {
        // Without the comments, which start a line.
        const code = readFileSync( SRC + path , 'utf8' ).replace( /^\s*\{?\/\*[\s\S]*?\*\//gm , '' ).replace( /^\s*\/\/.*$/gm , '' ) ;

        return /(?<=["' ])truncate(?=["' ])(?! text-longer:)(?=[^"'\n]*["'])/.test( code ) ;
    } ) ;

    expect( found.sort() ).toEqual( ONE_LINE ) ;
} ) ;
