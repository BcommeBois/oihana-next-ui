import '../../support/react' ;

import { readdirSync } from 'node:fs' ;
import { join }        from 'node:path' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

const FOLDER = join( import.meta.dir , '../../../src/components/charts' ) ;

const CHARTS = readdirSync( FOLDER ).filter( name => name.endsWith( 'Chart.jsx' ) ) ;

describe( 'the empty state of every chart' , () =>
{
    test( 'the charts are found' , () => expect( CHARTS.length ).toBeGreaterThan( 10 ) ) ;

    test.each( CHARTS )( '%s passes emptyProps on' , async name =>
    {
        const { default : Chart } = await import( join( FOLDER , name ) ) ;

        const html = renderToStaticMarkup( <Chart ariaLabel="Sales" data={ [] } emptyProps={ { description : 'Another period ?' } } /> ) ;

        expect( html ).toContain( 'Another period ?' ) ;
    } ) ;
} ) ;
