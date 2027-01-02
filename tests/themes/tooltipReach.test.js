import { expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

const base = readFileSync( new URL( '../../src/themes/base.css' , import.meta.url ) , 'utf8' ).replace( /\/\*[\s\S]*?\*\//g , '' ) ;

/** What a rule holds, the rules inside it too. */
const ruleOf = selector =>
{
    const start = base.indexOf( `${ selector }\n` ) ;

    expect( start ).not.toBe( -1 ) ;

    let depth = 0 ;

    for ( let index = base.indexOf( '{' , start ) ; index < base.length ; index++ )
    {
        depth += { '{' : 1 , '}' : -1 }[ base[ index ] ] ?? 0 ;

        if ( depth === 0 )
        {
            return base.slice( start , index ) ;
        }
    }

    return '' ;
} ;

test( 'the pointer reaches a bubble in more contrast only, and once it is shown' , () =>
{
    const reach = ruleOf( '[data-display-contrast="more"] .tooltip' ) ;

    expect( reach ).toMatch( /pointer-events\s*:\s*auto/ ) ;
    expect( reach ).toMatch( /clip-path\s*:\s*inset\( 50% \)/ ) ;
    expect( base.match( /pointer-events\s*:\s*auto/g ) ).toHaveLength( 1 ) ;
} ) ;

test( 'it still waits for the pointer with less motion' , () =>
{
    expect( base ).toMatch( /transition-delay\s*:\s*0\.5s , 0\.3s , 0\.3s !important/ ) ;
} ) ;

test( 'a bubble closed with Escape is gone, unless it is held open' , () =>
{
    const closed = ruleOf( '.tooltip[data-tip-closed]:not( .tooltip-open )' ) ;

    expect( closed ).toMatch( /opacity\s*:\s*0 ;/ ) ;
    expect( closed ).toMatch( /transition\s*:\s*none/ ) ;
} ) ;
