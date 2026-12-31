import { afterEach , describe , expect , test } from 'bun:test' ;

import inheritedColor from '../../../src/helpers/charts/inheritedColor' ;

const THEME = { labels : { text : { fill : '#333' } } } ;

const DATUM = { color : '#f00' , data : { ink : '#0f0' } } ;

const kept = globalThis.CSS ;

const support = answer => { globalThis.CSS = { supports : () => answer } ; } ;

afterEach( () =>
{
    if ( kept ) { globalThis.CSS = kept ; }
    else { delete globalThis.CSS ; }
} ) ;

describe( 'the color of nivo' , () =>
{
    test( 'is read in each of its forms' , () =>
    {
        const read = config => inheritedColor( config , THEME )( DATUM ) ;

        expect( read( 'red' ) ).toBe( 'red' ) ;
        expect( read( ( { color } ) => color ) ).toBe( '#f00' ) ;
        expect( read( { theme : 'labels.text.fill' } ) ).toBe( '#333' ) ;
        expect( read( { from : 'color' } ) ).toBe( '#f00' ) ;
        expect( read( { from : 'data.ink' , modifiers : [] } ) ).toBe( '#0f0' ) ;
    } ) ;

    test( 'is changed by the browser when it can' , () =>
    {
        const config = { from : 'color' , modifiers : [ [ 'darker' , 1 ] , [ 'opacity' , 0.5 ] ] } ;

        support( true ) ;
        expect( inheritedColor( config , THEME )( DATUM ) ).toBe( 'rgb(from #f00 calc(r * 0.7) calc(g * 0.7) calc(b * 0.7) / 0.5)' ) ;

        support( false ) ;
        expect( inheritedColor( config , THEME ) ).toBeNull() ;
    } ) ;

    test( 'is left to nivo when it is not known' , () =>
    {
        expect( inheritedColor( { theme : 'nowhere' } , THEME ) ).toBeNull() ;
        expect( inheritedColor( undefined , THEME ) ).toBeNull() ;
    } ) ;
} ) ;
