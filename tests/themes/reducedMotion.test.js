import { expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { Glob } from 'bun' ;

const SRC = new URL( '../../src/' , import.meta.url ).pathname ;

/** What moves, grows or turns. A change of colour or of opacity may stay. */
const MOVES = /(?<![\w:-])(?:transition-(?:all|transform)|transition-\[[^\]]*(?:transform|translate|scale|rotate|width|height|grid|top|left|margin)[^\]]*\]|animate-(?:bounce|ping)|scroll-smooth)(?![\w-])/ ;

const GUARD = /motion-(?:safe|reduce):/ ;

/** Guarded elsewhere than on the line. */
const KEPT =
{
    'components/Status.jsx'                  : 2 , // one guard for all its animations
    'components/links/LinkCard.jsx'          : 1 , // the row : it has no transform
    'components/lists/SwipeableListItem.jsx' : 1 , // the three others read `usePrefersReducedMotion`
    'components/panels/SplitView.jsx'        : 1 ,
    'themes/components/barList.js'           : 1 ,
} ;

test( 'what moves stops when the device asks for less motion' , async () =>
{
    const found = {} ;

    for await ( const file of new Glob( '{components,display,contexts,themes}/**/*.{js,jsx}' ).scan( SRC ) )
    {
        const lines = readFileSync( SRC + file , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ).split( '\n' ).filter( line => !/^\s*\/\//.test( line ) && MOVES.test( line ) && !GUARD.test( line ) ) ;

        if ( lines.length > 0 )
        {
            found[ file ] = lines.length ;
        }
    }

    expect( found ).toEqual( KEPT ) ;
} ) ;
