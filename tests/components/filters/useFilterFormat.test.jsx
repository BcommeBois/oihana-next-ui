import '../../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import useFilterFormat from '../../../src/components/filters/useFilterFormat' ;

import { withLocale } from '../../support/locale' ;

const Probe = ( { path , write } ) => write( useFilterFormat( path ) ) ;

const bundle =
{
    components : { filter : { period : { since : 'From {0} on' } } } ,
    app        : { delivery : { since : 'Delivered since {0}' } } ,
} ;

test( 'writes the days and the numbers of the language on screen' , () =>
{
    const read = ( write , path ) => renderToStaticMarkup( withLocale( bundle , <Probe path={ path } write={ write } /> ) ) ;

    expect( read( format => format.formatPeriod( { from : '2026-12-01' } ) ) ).toBe( 'From Dec 1, 2026 on' ) ;
    expect( read( format => format.formatPeriod( { from : '2026-12-01' } ) , 'app.delivery' ) ).toBe( 'Delivered since Dec 1, 2026' ) ;
    expect( read( format => format.formatPeriod( { to : '2026-12-23' } ) ) ).toBe( 'Until Dec 23, 2026' ) ;
    expect( read( format => format.formatPeriod( { to : 'soon' } ) ) ).toBe( 'Until soon' ) ;
    expect( read( format => format.formatRange( { min : 800 , max : 1200 } , { unit : 'px' } ) ) ).toBe( '800 – 1,200\u00a0px' ) ;
    expect( read( format => format.formatRange( { min : '50' } , { number : { style : 'currency' , currency : 'EUR' } } ) ) ).toBe( '≥ €50.00' ) ;
} ) ;

test( 'answers in English outside a LocaleProvider' , () =>
{
    expect( renderToStaticMarkup( <Probe write={ format => format.formatPeriod( { from : '2026-12-01' } ) } /> ) ).toBe( 'Since Dec 1, 2026' ) ;
} ) ;
