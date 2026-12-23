import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Range from '../../../src/components/ranges/Range' ;

const inputs = html => html.match( /<input[^>]*type="range"[^>]*>/g ) ?? [] ;

describe( 'Range' , () =>
{
    test( 'one thumb, with the bounds by default' , () =>
    {
        const [ input , ...others ] = inputs( renderToStaticMarkup( <Range defaultValue={ 30 } id="volume" label="Volume" /> ) ) ;

        expect( others ).toEqual( [] ) ;
        expect( input ).toContain( 'value="30"' ) ;
        expect( input ).toContain( 'min="0"' ) ;
        expect( input ).toContain( 'max="100"' ) ;
        expect( input ).toContain( 'id="volume"' ) ;
    } ) ;

    test( 'what it does not know goes to the field' , () =>
    {
        expect( renderToStaticMarkup( <Range aria-label="Volume" data-kind="sound" /> ) ).toMatch( /<input[^>]*aria-label="Volume"[^>]*data-kind="sound"/ ) ;
    } ) ;

    test( 'two thumbs with `range`' , () =>
    {
        const found = inputs( renderToStaticMarkup( <Range defaultValue={ [ 20 , 60 ] } max={ 80 } range /> ) ) ;

        expect( found ).toHaveLength( 2 ) ;
        expect( found[ 0 ] ).toContain( 'value="20"' ) ;
        expect( found[ 1 ] ).toContain( 'value="60"' ) ;
    } ) ;
} ) ;
