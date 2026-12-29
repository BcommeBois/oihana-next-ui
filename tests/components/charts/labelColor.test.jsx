import '../../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import ChordChart from '../../../src/components/charts/ChordChart' ;
import PieChart   from '../../../src/components/charts/PieChart' ;

import { findElement , runHook } from '../../support/hook' ;

const CHARTS =
[
    [ 'PieChart'   , PieChart   , 'arcLinkLabelsTextColor' , { data : [ { id : 'north' , value : 3 } , { id : 'south' , value : 5 } ] } ] ,
    [ 'ChordChart' , ChordChart , 'labelTextColor'         , { data : [ [ 0 , 3 ] , [ 5 , 0 ] ] , keys : [ 'north' , 'south' ] } ] ,
] ;

// nivo animates this color, and refuses to go from `currentColor` to a hex one.
describe( 'the color of the labels around a chart' , () =>
{
    const kept = Object.getOwnPropertyDescriptor( globalThis , 'window' ) ;

    beforeAll( () => { globalThis.window = { matchMedia : () => ( { addEventListener : () => {} , addListener : () => {} , matches : false , removeEventListener : () => {} , removeListener : () => {} } ) } ; } ) ;

    afterAll( () =>
    {
        delete globalThis.window ;
        if ( kept ) { Object.defineProperty( globalThis , 'window' , kept ) ; }
    } ) ;

    describe.each( CHARTS )( '%s' , ( _ , Chart , name , given ) =>
    {
        const open = props =>
        {
            const { current } = runHook( () => Chart( { ...given , ...props } ) ) ;

            return {
                color : findElement( current , ( { props : own } ) => own.style?.color ).props.style.color ,
                nivo  : findElement( current , ( { props : own } ) => name in own ).props[ name ] ,
            } ;
        } ;

        test( 'nivo is given one that never changes, the theme is in the style' , () =>
        {
            expect( open( { theme : { labels : { text : { fill : '#123456' } } } } ) ).toEqual( { color : '#123456' , nivo : 'currentColor' } ) ;
        } ) ;

        test( 'a theme given to nivo itself has its color too' , () =>
        {
            expect( open( { nivoProps : { theme : { labels : { text : { fill : '#ff0000' } } } } } ).color ).toBe( '#ff0000' ) ;
            expect( open( { nivoProps : { theme : { text : { fontSize : 20 } } } } ).color ).toBe( 'currentColor' ) ;
        } ) ;

        test( 'nivo measures the element around it, which needs a size' , () =>
        {
            const { current } = runHook( () => Chart( given ) ) ;

            expect( findElement( current , ( { props : own } ) => own.style?.color ).props.className ).toBe( 'size-full' ) ;
        } ) ;

        test( 'before the theme is known, the color is the one of the page' , () => expect( open().color ).toBe( 'currentColor' ) ) ;

        test( 'the canvas takes the color of the theme, and a color of your own is kept' , () =>
        {
            expect( open( { renderer : 'canvas' } ).nivo ).toEqual( { theme : 'labels.text.fill' } ) ;
            expect( open( { nivoProps : { [ name ] : '#abcdef' } } ).nivo ).toBe( '#abcdef' ) ;
        } ) ;
    } ) ;
} ) ;
