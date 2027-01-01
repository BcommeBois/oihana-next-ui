import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { compile } from 'tailwindcss' ;

import { TEXT_LEVELS } from '../../src/contexts/display/textLevels' ;

const read = path => readFileSync( new URL( `../../${ path }` , import.meta.url ) , 'utf8' ) ;

const styles = async ( classes , theme = '' ) => ( await compile( `${ read( 'node_modules/tailwindcss/theme.css' ) } ${ theme } ${ read( 'src/themes/base.css' ) } @tailwind utilities ;` ) ).build( classes ) ;

/** Every size of the theme, in rem : `{ '2xl' : { base , rate } }`, without a rate when it grows like the texts. */
const sizes = async theme =>
{
    const css = await styles( [] , theme ) ;

    const scale = Object.fromEntries( [ ...read( 'node_modules/tailwindcss/theme.css' ).matchAll( /--text-(\w+): ([\d.]+)rem/g ) ].map( ( [ , name , base ] ) => [ name , { base : Number( base ) , rate : 0 } ] ) ) ;

    for ( const [ , name , base , rate ] of css.matchAll( /--text-(\w+)\s*:\s*calc\(\s*([\d.]+)rem \* \(\s*1 - var\(--display-grown\) \* ([\d.]+)/g ) )
    {
        scale[ name ] = { base : Number( base ) , rate : Number( rate ) } ;
    }

    return scale ;
} ;

const drawn = ( { base , rate } , level ) => base * ( level / 100 ) * ( 1 - ( level / 100 - 1 ) * rate ) ;

describe( 'the size of the texts' , () =>
{
    test( 'the titles grow less than the texts' , async () =>
    {
        const scale = await sizes() ;

        expect( Object.keys( scale ).filter( name => scale[ name ].rate > 0 ) ).toEqual( [ '2xl' , '3xl' , '4xl' , '5xl' , '6xl' , '7xl' , '8xl' , '9xl' ] ) ;
    } ) ;

    test( 'a bigger title stays bigger, at every size' , async () =>
    {
        const scale = Object.values( await sizes() ) ;

        for ( const level of TEXT_LEVELS )
        {
            const all = scale.map( size => drawn( size , level ) ) ;

            expect( all ).toEqual( [ ...new Set( all ) ].sort( ( a , b ) => a - b ) ) ;
        }
    } ) ;

    test( 'no title is smaller at the next size' , async () =>
    {
        for ( const size of Object.values( await sizes() ) )
        {
            const all = TEXT_LEVELS.map( level => drawn( size , level ) ) ;

            expect( all.every( ( value , rank ) => rank === 0 || value > all[ rank - 1 ] - 1e-9 ) ).toBe( true ) ;
        }
    } ) ;

    test( 'the titles of the application are the ones that grow' , async () =>
    {
        expect( ( await sizes( '@theme { --text-4xl : 2.5rem ; }' ) )[ '4xl' ].base ).toBe( 2.5 ) ;
    } ) ;

    test( 'the page is in percent, so the size set in the browser counts' , async () =>
    {
        expect( await styles( [] ) ).toMatch( /html\[data-display-text\]\s*\{[^}]*font-size\s*:\s*calc\(\s*100% \* var\(--display-text, 1\)/ ) ;
    } ) ;

    test( '`text-large:` and `text-larger:` read what the page is marked with' , async () =>
    {
        const css = await styles( [ 'text-large:hidden' , 'text-larger:hidden' ] ) ;

        expect( css ).toContain( '[data-display-text~="large"] *' ) ;
        expect( css ).toContain( '[data-display-text~="larger"] *' ) ;
    } ) ;
} ) ;
