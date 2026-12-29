import { describe , expect , test } from 'bun:test' ;

import fitPieLabels , { MIN_BOX_SHARE , MIN_SHARE } from '../../../src/helpers/charts/fitPieLabels' ;

const margin = { bottom : 40 , left : 72 , right : 72 , top : 40 } ;

const LINE = { diagonal : 10 , flat : 18 , gap : 4 , grow : 8 } ;

/** Six pixels a letter. */
const measure = text => text.length * 6 ;

const fit = ( items , options ) => fitPieLabels( { ...LINE , height : 600 , items , margin , measure , width : 600 , ...options } ) ;

const arcs = ( ...given ) => given.map( ( [ text , value ] ) => ( { id : text , text , value } ) ) ;

/** Where each text ends, from the center, once its arc has grown. */
const reachOf = ( items , { side , texts } , width , startAngle = 0 ) =>
{
    const total = items.reduce( ( sum , { value } ) => sum + value , 0 ) ;

    let angle = startAngle ;

    return items.map( ( { id , value } ) =>
    {
        const middle = ( angle + value / total * 180 ) * Math.PI / 180 ;

        angle += value / total * 360 ;

        return ( width / 2 - side + LINE.diagonal + LINE.grow ) * Math.abs( Math.sin( middle ) ) + LINE.flat + measure( texts.get( id ) ) ;
    } ) ;
} ;

describe( 'fitPieLabels' , () =>
{
    const items = arcs( [ 'python (339)' , 339 ] , [ 'css (53)' , 53 ] , [ 'sass (525)' , 525 ] , [ 'php (61)' , 61 ] , [ 'erlang (223)' , 223 ] ) ;

    test.each( [ 260 , 343 , 592 , 900 ] )( 'no label goes over the edge of a box of %d px' , width =>
    {
        const result = fit( items , { height : width , width } ) ;

        for ( const reach of reachOf( items , result , width ) )
        {
            expect( reach ).toBeLessThanOrEqual( width / 2 ) ;
        }
    } ) ;

    test( 'a label at the top or at the bottom takes no room on the sides' , () =>
    {
        const name = 'a very long name indeed' ;

        expect( fit( arcs( [ name , 1 ] , [ `${ name } too` , 1 ] ) , { startAngle : -90 } ).side ).toBeCloseTo( 40 ) ;
        expect( fit( arcs( [ name , 1 ] , [ `${ name } too` , 1 ] ) ).side ).toBeGreaterThan( 100 ) ;
    } ) ;

    test( 'the circle keeps a part of its size, then the texts are shortened' , () =>
    {
        const long = arcs( [ 'an endless name that nobody would ever read' , 1 ] , [ 'b' , 1 ] ) ;

        const result = fit( long , { height : 300 , width : 300 } ) ;

        expect( 150 - result.side ).toBeCloseTo( MIN_SHARE * 78 ) ;
        expect( result.texts.get( long[ 0 ].id ) ).toMatch( /^an end.*…$/ ) ;
        expect( result.texts.get( 'b' ) ).toBe( 'b' ) ;
    } ) ;

    test( 'in a very narrow box, the circle keeps a part of the box' , () =>
    {
        expect( 82 - fit( items , { height : 300 , width : 164 } ).side ).toBeCloseTo( MIN_BOX_SHARE * 82 ) ;
    } ) ;

    test( 'an arc under the angle to skip has no label, and takes no room' , () =>
    {
        const { side , texts } = fit( arcs( [ 'a' , 50 ] , [ 'a tiny arc with a long long long name' , 0.5 ] , [ 'b' , 50 ] ) , { skipAngle : 10 , startAngle : 270 } ) ;

        expect( texts.size ).toBe( 2 ) ;
        expect( side ).toBeLessThan( 72 ) ;
    } ) ;

    test( 'a box without room, or arcs without value, give no wrong number' , () =>
    {
        for ( const result of [ fit( items , { height : 60 , width : 60 } ) , fit( arcs( [ 'a' , 0 ] , [ 'b' , 0 ] ) ) ] )
        {
            expect( Number.isFinite( result.side ) ).toBe( true ) ;
            expect( result.side ).toBeGreaterThan( 0 ) ;
        }
    } ) ;
} ) ;
