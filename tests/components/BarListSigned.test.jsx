import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import BarList from '../../src/components/metrics/BarList' ;

const CHANGES =
[
    { name : 'small rise' , value : 20 } ,
    { name : 'big fall'   , value : -80 } ,
    { name : 'flat'       , value : 0 } ,
] ;

const widths = html => [ ...html.matchAll( /width:\s*([\d.]+)%/g ) ].map( match => Number( match[ 1 ] ) ) ;

describe( 'BarList signed' , () =>
{
    test( 'sorted and scaled by the size of the move, the sign kept' , () =>
    {
        const html = renderToStaticMarkup( <BarList data={ CHANGES } signed /> ) ;

        expect( html.indexOf( 'big fall' ) ).toBeLessThan( html.indexOf( 'small rise' ) ) ;
        expect( html ).toContain( '\u221280' ) ;
        expect( html ).toContain( '+20' ) ;
        expect( widths( html ) ).toEqual( [ 100 , 25 , 0 ] ) ;
    } ) ;

    test( 'a formatter gets the signed value' , () =>
    {
        const seen = [] ;

        renderToStaticMarkup( <BarList data={ CHANGES } signed valueFormatter={ value => { seen.push( value ) ; return String( value ) ; } } /> ) ;

        expect( seen ).toEqual( [ -80 , 20 , 0 ] ) ;
    } ) ;

    test( 'unsigned, as before : a negative value has no bar' , () =>
    {
        const html = renderToStaticMarkup( <BarList data={ CHANGES } /> ) ;

        expect( html.indexOf( 'small rise' ) ).toBeLessThan( html.indexOf( 'big fall' ) ) ;
        expect( html ).toContain( '-80' ) ;
        expect( widths( html ) ).toEqual( [ 100 , 0 , 0 ] ) ;
    } ) ;
} ) ;
