import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import MapFrame     from '../../../src/components/maps/MapFrame' ;
import MapLegend    from '../../../src/components/maps/MapLegend' ;
import MetricLegend from '../../../src/components/metrics/MetricLegend' ;

const Icon = props => <svg { ...props } /> ;

const ITEMS = [ { color : 'error' , name : 'Warehouse' } ] ;

const frame = props => renderToStaticMarkup( <MapFrame ariaLabel="Sites" { ...props }><i /></MapFrame> ) ;

describe( 'the legend of a map' , () =>
{
    test( 'marks each entry in its own way' , () =>
    {
        const html = renderToStaticMarkup( <MapLegend items={ [
            { color : 'error'   , Icon , name : 'Warehouse' } ,
            { color : '#000000' , iconSrc : '/house.svg' , name : 'House' } ,
            { color : '#b45309' , marker : 'line' , name : 'North' } ,
            { color : 'warning' , marker : 'square' , name : 'Area' } ,
        ] } /> ) ;

        const [ warehouse , house , north , area ] = html.split( '<li' ).slice( 1 ) ;

        expect( warehouse ).toContain( 'bg-error' ) ;
        expect( warehouse ).toContain( '<svg' ) ;
        expect( house ).toContain( 'background:#000000' ) ;
        expect( house ).toContain( 'mask:url(' ) ;
        expect( north ).toContain( 'h-1 w-4' ) ;
        expect( north ).toContain( 'background-color:#b45309' ) ;
        expect( area ).toContain( 'rounded-xs' ) ;
    } ) ;

    test( 'an entry without a shape of its own keeps the one of the list' , () =>
    {
        expect( renderToStaticMarkup( <MetricLegend items={ ITEMS } marker="square" /> ) ).toContain( 'rounded-xs' ) ;
    } ) ;

    test( 'stands outside the box, before or after it' , () =>
    {
        const under = frame( { legend : ITEMS } ) ;

        expect( under.indexOf( '</section>' ) ).toBeLessThan( under.indexOf( 'Warehouse' ) ) ;
        expect( under ).toContain( 'aria-label="Legend"' ) ;

        const left = frame( { legend : { items : ITEMS , position : 'left' } } ) ;

        expect( left.indexOf( 'Warehouse' ) ).toBeLessThan( left.indexOf( '<section' ) ) ;
        expect( left ).toContain( 'sm:flex-row' ) ;
    } ) ;

    test( 'shares a height given in percent with the map' , () =>
    {
        const [ around , box ] = frame( { height : '100%' , legend : ITEMS } ).match( /<(?:div|section)[^>]*>/g ) ;

        expect( around ).toContain( 'style="height:100%"' ) ;
        expect( box ).not.toContain( 'style=' ) ;
        expect( box ).toContain( 'min-h-0' ) ;

        for ( const props of [ { height : 500 } , { aspect : 1 } ] )
        {
            expect( frame( { ...props , legend : ITEMS , maxHeight : '100%' } ) ).toMatch( /^<div class="[^"]*" style="[^"]*max-height:100%"><section(?![^>]*style=)/ ) ;
        }

        // The box keeps a height of its own.
        expect( frame( { height : 300 , legend : ITEMS } ) ).toMatch( /^<div class="[^"]*"><section[^>]*style="height:300px"/ ) ;
        expect( frame( { height : '100%' } ) ).toMatch( /^<section[^>]*style="height:100%"/ ) ;
    } ) ;

    test( 'is not there without a map, and changes nothing without entries' , () =>
    {
        expect( frame( { empty : true , legend : ITEMS } ) ).not.toContain( 'Warehouse' ) ;
        expect( frame( { legend : [] } ) ).not.toContain( '<ul' ) ;
        expect( frame() ).toStartWith( '<section' ) ;
    } ) ;
} ) ;
