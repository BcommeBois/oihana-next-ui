import '../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import { useNormalizedData , usePieArcs } from '@nivo/pie' ;

import PieChart from '../../src/components/charts/PieChart' ;

import { findElement , runHook } from '../support/hook' ;

const DATA = [ { id : 'north' , value : 30 } , { id : 'south' , value : 50 } , { id : 'east' , value : 20 } ] ;

const NAMES = [ 'window' , 'document' , 'getComputedStyle' ] ;

/** An element of a size, as the page gives it to the ref. */
const makeElement = ( clientWidth , clientHeight ) =>
({
    append        : () => {} ,
    clientHeight ,
    clientWidth ,
    ownerDocument : { createElement : () => ( { remove : () => {} , style : {} } ) } ,
}) ;

describe( 'the labels around a PieChart' , () =>
{
    const kept = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

    beforeAll( () =>
    {
        globalThis.window = { matchMedia : () => ( { addEventListener : () => {} , addListener : () => {} , matches : false , removeEventListener : () => {} , removeListener : () => {} } ) } ;
        globalThis.document = { createElement : () => ( {} ) } ;
        globalThis.getComputedStyle = () => ( { fontFamily : 'sans-serif' , fontSize : '10px' , fontWeight : '400' } ) ;
    } ) ;

    afterAll( () =>
    {
        for ( const [ name , descriptor ] of kept )
        {
            delete globalThis[ name ] ;
            if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
        }
    } ) ;

    /** What nivo is given, in a box of that size. There is no `ResizeObserver` here. */
    const open = ( props , width = 340 , height = 300 ) =>
    {
        const page = runHook( () => PieChart( { data : DATA , ...props } ) ) ;

        findElement( page.current , ( { props : own } ) => own.className === 'size-full' ).props.ref( makeElement( width , height ) ) ;

        const redraw = () => findElement( page.current , ( { props : own } ) => 'arcLinkLabel' in own ).props ;

        const given = redraw() ;

        /** The arcs nivo makes. Its legend may hide some. */
        const arcs = ( ...hiddenIds ) =>
        {
            const { data , padAngle } = given ;

            const { current } = runHook( () => usePieArcs( { activeId : null , data : useNormalizedData( { data } ) , endAngle : 360 , hiddenIds , innerRadius : 0 , outerRadius : 90 , padAngle , sortByValue : false , startAngle : 0 } ) ) ;

            return current.dataWithArc ;
        } ;

        const texts = ( ...hiddenIds ) => arcs( ...hiddenIds ).map( given.arcLinkLabel ) ;

        return { arcs , given , redraw , texts } ;
    } ;

    test( 'the circle makes room, and the label is the name and the value' , () =>
    {
        const { given , texts } = open() ;

        expect( given.margin.left ).toBe( given.margin.right ) ;
        expect( texts() ).toEqual( [ 'north (30)' , 'south (50)' , 'east (20)' ] ) ;
    } ) ;

    test( 'a label of your own reads the arc and its color' , () =>
    {
        const arcLinkLabel = ( { arc , color , id } ) => `${ id } ${ Math.round( arc.angleDeg / 3.6 ) }% ${ typeof color }` ;

        expect( open( { arcLinkLabel } , 700 ).texts() ).toEqual( [ 'north 30% string' , 'south 50% string' , 'east 20% string' ] ) ;
        expect( open( { arcLinkLabel : 'arc.index' } ).texts() ).toEqual( [ '0' , '1' , '2' ] ) ;
    } ) ;

    test( 'it is not asked for an arc too small to have one' , () =>
    {
        const asked = new Set() ;

        open( { arcLinkLabel : ( { id } ) => { asked.add( id ) ; return id ; } , data : [ ...DATA , { id : 'tiny' , value : 1 } ] } ) ;

        expect( [ ...asked ] ).toEqual( [ 'north' , 'south' , 'east' ] ) ;
    } ) ;

    test( 'a value that is missing takes nothing from the others' , () =>
    {
        for ( const value of [ undefined , null , Number.NaN , 'abc' ] )
        {
            const { given , texts } = open( { data : [ ...DATA , { id : 'x' , value } ] } ) ;

            expect( texts().slice( 0 , 3 ) ).toEqual( [ 'north (30)' , 'south (50)' , 'east (20)' ] ) ;
            expect( Number.isFinite( given.margin.left ) ).toBe( true ) ;
        }
    } ) ;

    test( 'a prop that is `undefined` is the same as a prop that is not given' , () =>
    {
        const { given } = open( { arcLinkLabelsDiagonalLength : undefined , nivoProps : { arcLinkLabelsStraightLength : undefined , margin : undefined } } ) ;

        expect( given.arcLinkLabelsDiagonalLength ).toBe( 10 ) ;
        expect( given.margin ).toEqual( open().given.margin ) ;
    } ) ;

    test( 'two arcs of the same name each keep their value' , () =>
    {
        const { texts } = open( { data : [ { id : 'other' , value : 30 } , { id : 'other' , value : 50 } ] } ) ;

        expect( texts() ).toEqual( [ 'other (30)' , 'other (50)' ] ) ;
    } ) ;

    test( 'once the legend hides an arc, the others say what they are now' , () =>
    {
        const arcLinkLabel = ( { arc , id } ) => `${ id } ${ Math.round( arc.angleDeg / 3.6 ) }%` ;

        expect( open( { arcLinkLabel } ).texts( 'south' ) ).toEqual( [ 'north 60%' , 'east 40%' ] ) ;

        const { texts } = open( { data : [ { id : 'b' , value : 30 } , { id : 'other' , value : 50 } , { id : 'other' , value : 20 } ] } ) ;

        expect( texts( 'b' ) ).toEqual( [ 'other (50)' , 'other (20)' ] ) ;
    } ) ;

    test( 'the circle takes back the room of an arc its legend hides, and the caller still hears of it' , () =>
    {
        const heard = [] ;

        const { given , redraw } = open( { data : [ ...DATA , { id : 'a very long name for an arc' , value : 40 } ] , nivoProps : { forwardLegendData : legend => heard.push( legend.length ) } } ) ;

        given.forwardLegendData( [ { hidden : false , id : 'north' } , { hidden : true , id : 'a very long name for an arc' } ] ) ;

        expect( redraw().margin.left ).toBeLessThan( given.margin.left ) ;
        expect( heard ).toEqual( [ 2 ] ) ;
    } ) ;

    test( 'a part of a circle makes room too' , () =>
    {
        const { margin } = open( { data : [ { id : 'a rather long name' , value : 1 } , { id : 'b' , value : 1 } ] , endAngle : 90 , startAngle : -90 } , 500 ).given ;

        expect( margin.left ).toBeGreaterThan( 72 ) ;
    } ) ;

    test( 'a margin of your own keeps its size, and shortens the labels' , () =>
    {
        const data = [ { id : 'a very long name for an arc' , value : 1 } , { id : 'b' , value : 1 } ] ;

        for ( const props of [ { margin : { left : 60 , right : 60 } } , { nivoProps : { margin : { left : 60 , right : 60 } } } ] )
        {
            const { given , texts } = open( { data , ...props } ) ;

            expect( [ given.margin.left , given.margin.right ] ).toEqual( [ 60 , 60 ] ) ;
            expect( texts()[ 0 ] ).toMatch( /^a.*…/ ) ;
        }
    } ) ;

    test( 'without the room for a few letters, the line goes with the label' , () =>
    {
        const data  = [ { id : 'agriculture' , value : 1 } , { id : 'b' , value : 1 } ] ;
        const props = { data , margin : { left : 60 , right : 10 } } ;

        const { given , texts } = open( props ) ;

        expect( texts() ).toEqual( [ '' , 'b (1)' ] ) ;

        const drawn = label => given.arcLinkLabelComponent( { datum : {} , label , style : {} } ) ;

        expect( drawn( '' ) ).toBeNull() ;
        expect( drawn( 'b (1)' ) ).not.toBeNull() ;

        // The arcs nivo makes, with the color of each one.
        const canvas = open( { ...props , renderer : 'canvas' } ) ;

        expect( canvas.arcs().map( canvas.given.arcLinkLabelsColor ) ).toEqual( [ 'transparent' , canvas.arcs()[ 1 ].color ] ) ;
    } ) ;

    test( 'a font chosen by the reader is measured, even when it was there already' , () =>
    {
        const observed = [] ;

        let width = 6 ;
        let tell ;

        document.createElement = () => ( { getContext : () => ( { measureText : text => ( { width : text.length * width } ) } ) } ) ;

        globalThis.MutationObserver = class
        {
            constructor( callback ) { tell = callback ; }
            disconnect() {}
            observe( _ , options ) { observed.push( options.attributeFilter ) ; }
        } ;

        try
        {
            const { given , redraw } = open() ;

            width = 9 ;
            tell() ;

            expect( observed ).toEqual( [ [ 'data-display-font' ] ] ) ;
            expect( redraw().margin.left ).toBeGreaterThan( given.margin.left ) ;
        }
        finally
        {
            delete globalThis.MutationObserver ;
            document.createElement = () => ( {} ) ;
        }
    } ) ;

    test( 'a label that is not a text is left to nivo' , () =>
    {
        const node = { type : 'tspan' } ;

        expect( open( { arcLinkLabel : () => node } ).texts()[ 0 ] ).toBe( node ) ;
    } ) ;

    test( 'without labels, or with a margin of your own, the margin is left alone' , () =>
    {
        const { margin } = open( { margin : { left : 20 , right : 20 } } ).given ;

        expect( [ margin.left , margin.right ] ).toEqual( [ 20 , 20 ] ) ;
        expect( open( { nivoProps : { enableArcLinkLabels : false } } ).given.margin ).toEqual( open( {} , 0 , 0 ).given.margin ) ;
    } ) ;
} ) ;
