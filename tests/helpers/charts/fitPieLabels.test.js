import { describe , expect , test } from 'bun:test' ;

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
const reachOf = ( labels , { side , texts } , width ) => labels.map( ( { angle , key } ) =>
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

        expect( fit( arcs( two , -90 ) ).side ).toBeCloseTo( 40 ) ;
        expect( fit( arcs( two ) ).side ).toBeGreaterThan( 100 ) ;
    } ) ;

    test( 'the circle is not made smaller for a label at the bottom that a smaller one would not let in' , () =>
    {
        const one = [ { angle : Math.PI , key : 'one' , text : 'a rather long product name (100)' } ] ;

        const { side , texts } = fit( one , { height : 340 , width : 340 } ) ;

        expect( side ).toBeCloseTo( 40 ) ;
        expect( texts.get( 'one' ) ).toMatch( /…$/ ) ;
    } ) ;

    test( 'the circle keeps a part of its size, then the texts are shortened' , () =>
    {
        const { side , texts } = fit( arcs( [ [ 'an endless name that nobody would ever read' , 1 ] , [ 'b' , 1 ] ] ) , { height : 300 , width : 300 } ) ;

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
        expect( 82 - fit( labels , { height : 300 , width : 164 } ).side ).toBeCloseTo( MIN_BOX_SHARE * 82 ) ;
    } ) ;

    test( 'a box without room gives no wrong number' , () =>
    {
        const { side } = fit( labels , { height : 60 , width : 60 } ) ;

        expect( Number.isFinite( side ) ).toBe( true ) ;
        expect( side ).toBeGreaterThan( 0 ) ;
    } ) ;
} ) ;
