import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import StatBand , { statBandColumns } from '../../../src/components/stats/StatBand' ;
import StatTile from '../../../src/components/stats/StatTile' ;

const Glyph = props => <svg data-glyph { ...props } /> ;

describe( 'StatTile' , () =>
{
    test( 'a plain tile : its title, its glyph, its figure' , () =>
    {
        const html = renderToStaticMarkup( <StatTile icon={ Glyph } title="Visits">12 480</StatTile> ) ;

        expect( html.startsWith( '<div' ) ).toBe( true ) ;
        expect( html ).toContain( 'Visits' ) ;
        expect( html ).toContain( 'data-glyph' ) ;
        expect( html ).toContain( 'shrink-0' ) ;
        expect( html ).toContain( '12 480' ) ;
        expect( html ).not.toContain( 'hover:bg-base-200/60' ) ;
    } ) ;

    test( 'with href, the whole tile is the link' , () =>
    {
        const html = renderToStaticMarkup( <StatTile href="/reports/visits" title="Visits">12 480</StatTile> ) ;

        expect( html.startsWith( '<a' ) ).toBe( true ) ;
        expect( html ).toContain( 'href="/reports/visits"' ) ;
        expect( html ).toContain( 'hover:bg-base-200/60' ) ;
    } ) ;
} ) ;

describe( 'StatBand' , () =>
{
    test( 'the columns follow the count of tiles' , () =>
    {
        expect( statBandColumns( 1 ) ).toEqual( { base : 1 } ) ;
        expect( statBandColumns( 2 ) ).toEqual( { base : 1 , sm : 2 } ) ;
        expect( statBandColumns( 3 ) ).toEqual( { base : 1 , sm : 2 , lg : 3 } ) ;
        expect( statBandColumns( 6 ) ).toEqual( { base : 1 , sm : 2 , lg : 4 } ) ;
    } ) ;

    test( 'the hairline grid, tiles left out not counted' , () =>
    {
        const html = renderToStaticMarkup(
            <StatBand>
                <StatTile title="A">1</StatTile>
                { false }
                <StatTile title="B">2</StatTile>
                <StatTile title="C">3</StatTile>
            </StatBand> ,
        ) ;

        expect( html ).toContain( 'gap-px' ) ;
        expect( html ).toContain( 'border-base-300' ) ;
        expect( html ).toContain( 'lg:grid-cols-3' ) ;
        expect( html ).not.toContain( 'lg:grid-cols-4' ) ;
    } ) ;

    test( 'columns set, no frame' , () =>
    {
        const html = renderToStaticMarkup( <StatBand bordered={ false } columns={ { base : 2 , sm : 3 , xl : 6 } }><StatTile title="A">1</StatTile></StatBand> ) ;

        expect( html ).toContain( 'grid-cols-2' ) ;
        expect( html ).toContain( 'sm:grid-cols-3' ) ;
        expect( html ).toContain( 'xl:grid-cols-6' ) ;
        expect( html ).not.toContain( ' border ' ) ;
    } ) ;

    test( 'nothing without a tile' , () =>
    {
        expect( renderToStaticMarkup( <StatBand>{ null }</StatBand> ) ).toBe( '' ) ;
    } ) ;
} ) ;
