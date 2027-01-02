import { expect , test } from 'bun:test' ;

import { readdirSync , readFileSync } from 'node:fs' ;

const read = path => readFileSync( new URL( `../../src/${ path }` , import.meta.url ) , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

const base = read( 'themes/base.css' ) ;

const SPARED = base.match( /\[data-display-motion="less"\] :not\(([^)]*)\)/ )?.[ 1 ].split( ',' ).map( name => name.trim() ) ;

test( 'less motion spares what says to wait, and what would lose its content' , () =>
{
    expect( SPARED ).toEqual( [ '[class*="spinner-"]' , '[class*="spinner-"] *' , '.animate-spin' , '.progress:indeterminate' , '.text-rotate *' , '.oihana-read-more-guess' ] ) ;
} ) ;

test( 'the rule wins over a style written on an element, and lets the end of a transition be heard' , () =>
{
    const start = base.indexOf( '[data-display-motion="less"] :not(' ) ;
    const rule  = base.slice( start , base.indexOf( '}' , start ) ) ;

    const lines = rule.match( /[\w-]+\s*:\s*[^;{&]+;/g ) ;

    expect( lines ).toHaveLength( 5 ) ;
    expect( lines.filter( line => !line.includes( '!important' ) ) ).toEqual( [] ) ;
    expect( rule ).toMatch( /transition-duration\s*:\s*0\.01ms/ ) ;
    expect( rule ).not.toMatch( /:\s*none/ ) ;
} ) ;

test( 'every spinner has the class that spares it' , () =>
{
    const folder = new URL( '../../src/components/spinners/styles/' , import.meta.url ) ;
    const missed = [] ;

    let count = 0 ;

    for ( const file of readdirSync( folder ).filter( name => name.endsWith( '.css' ) ) )
    {
        const css = read( `components/spinners/styles/${ file }` ).replace( /"[^"]*"/g , '""' ).replace( /@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g , '' ) ;

        for ( const [ , selector , body ] of css.matchAll( /([^{}]+)\{([^{}]*)\}/g ) )
        {
            if ( /animation/.test( body ) )
            {
                count++ ;

                if ( !selector.includes( '.spinner-' ) )
                {
                    missed.push( `${ file } : ${ selector.trim() }` ) ;
                }
            }
        }
    }

    expect( count ).toBeGreaterThan( 30 ) ;
    expect( missed ).toEqual( [] ) ;
} ) ;
