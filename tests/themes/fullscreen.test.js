import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { compile } from 'tailwindcss' ;

const read = path => readFileSync( new URL( `../../${ path }` , import.meta.url ) , 'utf8' ) ;

/** The styles an application gets from `base.css` for some classes. */
const styles = async classes => ( await compile( `${ read( 'node_modules/tailwindcss/theme.css' ) } ${ read( 'src/themes/base.css' ) } @tailwind utilities ;` ) ).build( classes ) ;

/** What is out of every layer : it wins over the utilities, whatever they say. */
const unlayered = css =>
{
    let depth = 0 , layer = null , rest = '' ;

    for ( const part of css.split( /(?<=[{}])/ ) )
    {
        if ( part.endsWith( '{' ) )
        {
            depth += 1 ;
            layer ??= /@layer/.test( part ) ? depth : null ;
        }

        rest += layer === null ? part : '' ;

        if ( part.endsWith( '}' ) )
        {
            layer  = layer === depth ? null : layer ;
            depth -= 1 ;
        }
    }

    return rest ;
} ;

describe( 'the full screen' , () =>
{
    test( 'a component keeps its own background' , async () =>
    {
        const css = await styles( [ 'bg-black' ] ) ;

        expect( css ).toContain( ':fullscreen' ) ;
        expect( unlayered( css ) ).not.toContain( ':fullscreen' ) ;
    } ) ;

    test( 'the player has a black background and square corners' , async () =>
    {
        const [ , frame ] = read( 'src/components/players/VideoPlayer.jsx' ).match( /const PLAYER_FRAME = '([^']+)'/ ) ;

        const css = await styles( frame.split( ' ' ) ) ;

        expect( css ).toContain( '.bg-black' ) ;
        expect( css ).toMatch( /:fullscreen \{\s*border-radius: 0/ ) ;
    } ) ;
} ) ;
