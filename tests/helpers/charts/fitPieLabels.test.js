import { describe , expect , test } from 'bun:test' ;

import { computeArcBoundingBox } from '@nivo/arcs' ;

import fitPieLabels , { MIN_BOX_SHARE , MIN_SHARE } from '../../../src/helpers/charts/fitPieLabels' ;

const margin = { bottom : 40 , left : 72 , right : 72 , top : 40 } ;

const LINE = { diagonal : 10 , flat : 18 , gap : 4 , grow : 8 } ;

/** Six pixels a letter. */
const measure = text => text.length * 6 ;

const fit = ( labels , options ) => fitPieLabels( { ...LINE , height : 600 , labels , margin , measure , width : 600 , ...options } ) ;

/** One label in the middle of each arc, from the top. */
const arcs = ( given , startAngle = 0 ) =>
{
    const total = given.reduce( ( sum , [ , value ] ) => sum + value , 0 ) ;

    let turn = startAngle / 360 ;

    return given.map( ( [ text , value , tail ] ) =>
    {
        const angle = ( turn + value / total / 2 ) * 2 * Math.PI ;

        turn += value / total ;

        return { angle , key : text , tail , text } ;
    } ) ;
} ;

/** Where each text ends, from the center, once its arc has grown. */
const reachOf = ( labels , { left : side , texts } , width ) => labels.map( ( { angle , key } ) =>
    ( width / 2 - side + LINE.diagonal + LINE.grow ) * Math.abs( Math.sin( angle ) ) + LINE.flat + measure( texts.get( key ) ) ) ;

describe( 'fitPieLabels' , () =>
{
    const labels = arcs( [ [ 'python (339)' , 339 ] , [ 'css (53)' , 53 ] , [ 'sass (525)' , 525 ] , [ 'php (61)' , 61 ] , [ 'erlang (223)' , 223 ] ] ) ;

    test.each( [ 260 , 343 , 592 , 900 ] )( 'no label goes over the edge of a box of %d px' , width =>
    {
        for ( const reach of reachOf( labels , fit( labels , { height : width , width } ) , width ) )
        {
            expect( reach ).toBeLessThanOrEqual( width / 2 ) ;
        }
    } ) ;

    test( 'a label at the top or at the bottom takes no room on the sides' , () =>
    {
        const name = 'a very long name indeed' ;
        const two  = [ [ name , 1 ] , [ `${ name } too` , 1 ] ] ;

        expect( fit( arcs( two , -90 ) ).left ).toBeCloseTo( 40 ) ;
        expect( fit( arcs( two ) ).left ).toBeGreaterThan( 100 ) ;
    } ) ;

    test( 'the circle is not made smaller for a label at the bottom that a smaller one would not let in' , () =>
    {
        const one = [ { angle : Math.PI , key : 'one' , text : 'a rather long product name (100)' } ] ;

        const { left : side , texts } = fit( one , { height : 340 , width : 340 } ) ;

        expect( side ).toBeCloseTo( 40 ) ;
        expect( texts.get( 'one' ) ).toMatch( /…$/ ) ;
    } ) ;

    test( 'the circle keeps a part of its size, then the texts are shortened' , () =>
    {
        const { left : side , texts } = fit( arcs( [ [ 'an endless name that nobody would ever read' , 1 ] , [ 'b' , 1 ] ] ) , { height : 300 , width : 300 } ) ;

        expect( 150 - side ).toBeCloseTo( MIN_SHARE * 78 ) ;
        expect( texts.get( 'an endless name that nobody would ever read' ) ).toMatch( /^an end.*…$/ ) ;
        expect( texts.get( 'b' ) ).toBe( 'b' ) ;
    } ) ;

    test( 'the value after a name is whole, or not there' , () =>
    {
        const shortened = ( text , tail , width ) => fit( [ { angle : Math.PI / 2 , key : 'a' , tail , text } ] , { height : 300 , width } ).texts.get( 'a' ) ;

        expect( shortened( 'the north of the country' , ' (900000)' , 400 ) ).toMatch( /^the.*… \(900000\)$/ ) ;
        expect( shortened( 'the north of the country' , ' (900000)' , 270 ) ).toMatch( /^the[^(]*…$/ ) ;
        expect( shortened( 'north' , ' (900000)' , 600 ) ).toBe( 'north (900000)' ) ;
    } ) ;

    test( 'a number in a text of your own is never cut in the middle' , () =>
    {
        for ( let width = 120 ; width < 400 ; width += 2 )
        {
            expect( fit( [ { angle : Math.PI / 2 , key : 'a' , text : 'margin (900,000)' } ] , { height : 300 , width } ).texts.get( 'a' ) ).toMatch( /^(|m[a-z]*…|margin \(900,000\))$/ ) ;
        }
    } ) ;

    test( 'in a very narrow box, the circle keeps a part of the box' , () =>
    {
        expect( 82 - fit( labels , { height : 300 , width : 164 } ).left ).toBeCloseTo( MIN_BOX_SHARE * 82 ) ;
    } ) ;

    test( 'a box without room gives no wrong number' , () =>
    {
        const { left : side } = fit( labels , { height : 60 , width : 60 } ) ;

        expect( Number.isFinite( side ) ).toBe( true ) ;
        expect( side ).toBeGreaterThan( 0 ) ;
    } ) ;

    describe.each( [ [ -90 , 90 , true ] , [ 0 , 90 , true ] , [ 0 , 180 , true ] , [ -120 , 45 , true ] , [ 45 , 135 , true ] , [ 90 , 180 , true ] , [ 90 , -90 , true ] , [ -90 , 90 , false ] , [ 0 , 360 , true ] ] )( 'a pie from %d to %d degrees, fit %p' , ( startAngle , endAngle , fitted ) =>
    {
        const names = [ 'a rather long name' , 'python' , 'php' , 'another name' ] ;
        const turn  = ( endAngle - startAngle ) / names.length ;

        const slices = names.map( ( text , index ) => ( { angle : ( startAngle + ( index + 0.5 ) * turn ) * Math.PI / 180 , key : text , tail : ' (12)' , text } ) ) ;

        /** What is left between each label and the edge, on the pie nivo draws with these margins. */
        const leftOver = ( { left , right , texts } , width , height ) =>
        {
            const inner = width - left - right ;
            const tall  = height - margin.top - margin.bottom ;

            let radius = Math.min( inner , tall ) / 2 ;
            let center = inner / 2 ;

            if ( fitted )
            {
                const box   = computeArcBoundingBox( center , tall / 2 , radius , startAngle - 90 , endAngle - 90 ) ;
                const ratio = Math.min( inner / box.width , tall / box.height ) ;

                center  = ( center - box.x ) * ratio + ( inner - box.width * ratio ) / 2 ;
                radius *= ratio ;
            }

            // Without a letter, there is nothing to cut.
            return slices.filter( ( { key } ) => texts.get( key ) ).map( ( { angle , key } ) =>
            {
                const x = left + center + Math.sin( angle ) * ( radius + LINE.grow + LINE.diagonal ) ;
                return ( Math.sin( angle ) < 0 ? x : width - x ) - LINE.flat - measure( texts.get( key ) ) ;
            } ) ;
        } ;

        const part = { endAngle , fit : fitted , startAngle } ;

        test.each( [ [ 700 , 300 ] , [ 400 , 400 ] , [ 340 , 300 ] , [ 260 , 500 ] ] )( 'no label goes over the edge of a box of %d by %d px' , ( width , height ) =>
        {
            for ( const extra of [ {} , { keep : true } , { keep : true , margin : { ...margin , left : 20 , right : 60 } } ] )
            {
                const result = fit( slices , { height , part , width , ...extra } ) ;

                expect( Math.min( ...leftOver( result , width , height ) ) ).toBeGreaterThanOrEqual( 0 ) ;
                expect( extra.keep || result.texts.get( 'python' ) ).toBeTruthy() ;
            }
        } ) ;

        test( 'with room, every name is whole' , () =>
        {
            expect( [ ...fit( slices , { height : 300 , part , width : 900 } ).texts.values() ] ).toEqual( names.map( name => `${ name } (12)` ) ) ;
        } ) ;
    } ) ;

    test.each( [ [ 45 , 135 ] , [ 90 , 180 ] , [ 0 , 180 ] , [ -180 , 0 ] ] )( 'from %d to %d degrees, a narrow box makes the circle smaller, and keeps its labels' , ( startAngle , endAngle ) =>
    {
        const slices = [ 1 , 3 , 5 ].map( rank => ( { angle : ( startAngle + rank * ( endAngle - startAngle ) / 6 ) * Math.PI / 180 , key : rank , tail : ' (153)' , text : 'Agriculture' } ) ) ;
        const part   = { endAngle , startAngle } ;

        const [ narrow , wide ] = [ 220 , 340 ].map( width =>
        {
            const { left , texts } = fit( slices , { height : 300 , part , width } ) ;
            return { inner : width - 2 * left , texts : [ ...texts.values() ] } ;
        } ) ;

        expect( narrow.inner ).toBeLessThanOrEqual( wide.inner ) ;
        expect( narrow.texts.every( Boolean ) ).toBe( true ) ;
    } ) ;

    test( 'a margin that is kept is given back as it was' , () =>
    {
        const { left , right } = fit( labels , { keep : true , margin : { ...margin , left : 20 , right : 60 } , width : 300 } ) ;

        expect( [ left , right ] ).toEqual( [ 20 , 60 ] ) ;
    } ) ;
} ) ;
