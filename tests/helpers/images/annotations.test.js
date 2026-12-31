import { describe , expect , test } from 'bun:test' ;

import annotationShapes , { ANNOTATION_TYPES , STAMP_LOOKS , inDrawingOrder , outlineOn } from '../../../src/helpers/images/annotations/annotationShapes' ;
import { boundsOf , drawingGripOf , extendStroke , gripsOf , holdText , moveAnnotation , nextNumber , pullAnnotation , settleAnnotation , turnStamp } from '../../../src/helpers/images/annotations/editAnnotation' ;
import resolveView , { BOARD_MARGIN , WHOLE_VIEW , panView , revealView , zoomView } from '../../../src/helpers/images/annotations/boardView' ;
import drawAnnotations from '../../../src/helpers/images/annotations/drawAnnotations' ;
import hiddenTones from '../../../src/helpers/images/annotations/hiddenTones' ;

const { ARROW , ELLIPSE , HIDE , LINE , MARKER , PEN , RECTANGLE , STAMP , TEXT } = ANNOTATION_TYPES ;

const IMAGE = { height : 800 , width : 1200 } ;

const boxed = ( type , [ x1 , y1 , x2 , y2 ] , more ) => ( { color : '#00d13b' , id : 1 , size : 7 , type , x1 , x2 , y1 , y2 , ...more } ) ;

const words = ( text , more ) => ( { color : '#00d13b' , id : 1 , size : 10 , text , type : TEXT , x : 100 , y : 100 , ...more } ) ;

const byHand = ( points , more ) => ( { color : '#00d13b' , id : 1 , points , size : 10 , type : PEN , ...more } ) ;

const stamped = more => ( { color : '#00d13b' , id : 1 , size : 10 , stamp : STAMP_LOOKS.CHECK , turn : Math.PI , type : STAMP , x : 100 , y : 100 , ...more } ) ;

/** A letter is as wide as half its height. */
const measure = ( line , height ) => line.length * height / 2 ;

/** Every number of the paths, two by two. */
const pointsOf = d => [ ...d.matchAll( /[MLHV]\s*(-?[\d.]+)(?:\s+(-?[\d.]+))?/g ) ].map( ( [ , a ] ) => Number( a ) ) ;

describe( 'annotationShapes' , () =>
{
    test( 'an arrow ends where the pointer was, even with no length' , () =>
    {
        const [ { d , fill } ] = annotationShapes( boxed( ARROW , [ 0 , 0 , 100 , 0 ] ) ) ;

        expect( fill ).toBe( '#00d13b' ) ;
        expect( d ).toContain( 'L100 0L' ) ;
        expect( annotationShapes( boxed( ARROW , [ 5 , 5 , 5 , 5 ] ) )[ 0 ].d ).not.toContain( 'NaN' ) ;
    } ) ;

    test( 'a rectangle is the same whichever way it was drawn' , () =>
    {
        expect( annotationShapes( boxed( RECTANGLE , [ 90 , 80 , 10 , 20 ] ) ) ).toEqual( annotationShapes( boxed( RECTANGLE , [ 10 , 20 , 90 , 80 ] ) ) ) ;
        expect( annotationShapes( boxed( RECTANGLE , [ 10 , 20 , 10 , 20 ] ) )[ 0 ].d ).not.toContain( 'NaN' ) ;
    } ) ;

    test( 'an ellipse holds in its box, and a shape is a contour or filled' , () =>
    {
        const [ { d , fill , line } ] = annotationShapes( boxed( ELLIPSE , [ 110 , 60 , 10 , 20 ] ) ) ;

        expect( d ).toBe( 'M10 40a50 20 0 0 1 100 0a50 20 0 0 1 -100 0Z' ) ;
        expect( [ fill , line ] ).toEqual( [ undefined , '#00d13b' ] ) ;

        for ( const type of [ ELLIPSE , RECTANGLE ] )
        {
            expect( annotationShapes( boxed( type , [ 10 , 20 , 110 , 60 ] , { filled : true } ) )[ 0 ].fill ).toBe( '#00d13b' ) ;
        }
    } ) ;

    test( 'a line goes from one end to the other, and is never filled' , () =>
    {
        const [ { d , fill } ] = annotationShapes( boxed( LINE , [ 90 , 80 , 10 , 20 ] , { filled : true } ) ) ;

        expect( [ d , fill ] ).toEqual( [ 'M90 80L10 20' , undefined ] ) ;
    } ) ;

    test( 'one line of text for each line typed' , () =>
    {
        const lines = annotationShapes( words( 'one\ntwo' ) ) ;

        expect( lines.map( ( { text } ) => text ) ).toEqual( [ 'one' , 'two' ] ) ;
        expect( lines[ 1 ].y ).toBeGreaterThan( lines[ 0 ].y ) ;
    } ) ;

    test( 'a light colour has a dark outline, and what is not a colour a white one' , () =>
    {
        expect( outlineOn( '#ef2b2d' ) ).toBe( '#ffffff' ) ;
        expect( outlineOn( '#ffffff' ) ).not.toBe( '#ffffff' ) ;
        expect( outlineOn( '#ffd60a' ) ).not.toBe( '#ffffff' ) ;
        expect( outlineOn( 'nothing' ) ).toBe( '#ffffff' ) ;
    } ) ;

    test( 'what hides covers whole pixels, under the squares too' , () =>
    {
        for ( const look of [ 'tiles' , 'plain' ] )
        {
            const [ { d , fill } ] = annotationShapes( boxed( HIDE , [ 10.4 , 20.6 , 90.2 , 60.1 ] , { look } ) ) ;

            expect( d ).toBe( 'M10 20h81v41h-81Z' ) ;
            expect( fill ).not.toBe( undefined ) ;
        }
    } ) ;

    test( 'the squares hold in the area, are the same each time, and are not too many' , () =>
    {
        const area = boxed( HIDE , [ 0 , 0 , 1200 , 800 ] , { look : 'tiles' , size : 1 } ) ;

        const [ , ...tiles ] = annotationShapes( area ) ;
        const count = tiles.reduce( ( sum , { d } ) => sum + d.split( 'M' ).length - 1 , 0 ) ;

        expect( count ).toBeLessThan( 600 ) ;
        expect( Math.max( ...tiles.flatMap( ( { d } ) => pointsOf( d ) ) ) ).toBeLessThanOrEqual( 1200 ) ;
        expect( annotationShapes( area ) ).toEqual( annotationShapes( { ...area } ) ) ;
        expect( annotationShapes( { ...area , id : 2 } ) ).not.toEqual( annotationShapes( area ) ) ;
    } ) ;

    test( 'a line drawn by hand goes from its first point to its last, and a press is a dot' , () =>
    {
        expect( annotationShapes( byHand( [ [ 0 , 0 ] , [ 10 , 10 ] , [ 20 , 0 ] ] ) )[ 0 ].d ).toBe( 'M0 0Q10 10 15 5L20 0' ) ;
        expect( annotationShapes( byHand( [ [ 0 , 0 ] , [ 10 , 10 ] ] ) )[ 0 ].d ).toBe( 'M0 0L10 10' ) ;
        expect( annotationShapes( byHand( [ [ 5 , 5 ] ] ) )[ 0 ].d ).toBe( 'M5 5h0.1' ) ;
    } ) ;

    test( 'a highlighter lets what is under it be read' , () =>
    {
        const [ { alpha , lineWidth , outline } ] = annotationShapes( byHand( [ [ 0 , 0 ] , [ 10 , 10 ] ] , { type : MARKER } ) ) ;

        expect( alpha ).toBeLessThan( 0.5 ) ;
        expect( lineWidth ).toBeGreaterThan( 30 ) ;
        expect( outline ).toBe( undefined ) ;
    } ) ;

    test( 'a stamp ends at its point, and says one thing' , () =>
    {
        expect( annotationShapes( stamped() )[ 0 ].d ).toContain( 'L50 100Z' ) ;

        for ( const stamp of Object.values( STAMP_LOOKS ) )
        {
            expect( annotationShapes( stamped( { stamp } ) ) ).toHaveLength( 2 ) ;
        }

        const heightOf = number => annotationShapes( stamped( { number , stamp : STAMP_LOOKS.NUMBER } ) )[ 1 ].height ;

        expect( annotationShapes( stamped( { number : 12 , stamp : STAMP_LOOKS.NUMBER } ) )[ 1 ].text ).toBe( '12' ) ;
        expect( heightOf( 120 ) ).toBeLessThan( heightOf( 12 ) ) ;
    } ) ;

    test( 'what hides is drawn first, and an unknown type is nothing' , () =>
    {
        expect( inDrawingOrder( [ words( 'a' ) , boxed( HIDE , [ 0 , 0 , 1 , 1 ] ) ] ).map( ( { type } ) => type ) ).toEqual( [ HIDE , TEXT ] ) ;
        expect( annotationShapes( { type : 'unknown' } ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'hiddenTones' , () =>
{
    const data = new Uint8ClampedArray( 10 * 10 * 4 ).fill( 40 ) ;

    // The right half is light.
    for ( let rank = 0 ; rank < 100 ; rank++ )
    {
        if ( rank % 10 >= 5 )
        {
            data.fill( 200 , rank * 4 , rank * 4 + 3 ) ;
        }
    }

    const pixels = { data , height : 10 , width : 10 } ;

    test( 'the average of what is around, and one lighter or darker' , () =>
    {
        expect( hiddenTones( { height : 10 , width : 3 , x : 0 , y : 0 } , pixels ) ).toEqual( [ [ 200 , 200 , 200 ] , [ 130 , 130 , 130 ] ] ) ;
        expect( hiddenTones( { height : 100 , width : 30 , x : 70 , y : 0 } , pixels , 0.1 ) ).toEqual( [ [ 40 , 40 , 40 ] , [ 110 , 110 , 110 ] ] ) ;
    } ) ;

    test( 'nothing under the area is read' , () =>
    {
        const area  = { height : 3 , width : 3 , x : 3 , y : 3 } ;
        const other = data.slice() ;

        for ( let y = 3 ; y < 6 ; y++ )
        {
            other.fill( 255 , ( y * 10 + 3 ) * 4 , ( y * 10 + 6 ) * 4 ) ;
        }

        expect( hiddenTones( area , { ...pixels , data : other } ) ).toEqual( hiddenTones( area , pixels ) ) ;
    } ) ;

    test( 'the whole image, or an area out of it, still has tones' , () =>
    {
        expect( hiddenTones( { height : 10 , width : 10 , x : 0 , y : 0 } , pixels )[ 0 ] ).toEqual( [ 190 , 190 , 190 ] ) ;
        expect( hiddenTones( { height : 5 , width : 5 , x : -90 , y : -90 } , pixels )[ 0 ] ).toEqual( [ 190 , 190 , 190 ] ) ;
    } ) ;
} ) ;

describe( 'editAnnotation' , () =>
{
    test( 'moved, the middle stays in the image' , () =>
    {
        const moved = moveAnnotation( boxed( RECTANGLE , [ 0 , 0 , 100 , 100 ] ) , { dx : -500 , dy : 20 } , IMAGE ) ;

        expect( [ moved.x1 , moved.x2 , moved.y1 , moved.y2 ] ).toEqual( [ -50 , 50 , 20 , 120 ] ) ;

        const text = moveAnnotation( words( 'ab' ) , { dx : 5000 } , IMAGE , measure ) ;
        expect( text.x + boundsOf( text , measure ).width / 2 ).toBe( 1200 ) ;
    } ) ;

    test( 'a point is pulled, and held in the image' , () =>
    {
        const arrow = boxed( ARROW , [ 10 , 10 , 50 , 50 ] ) ;

        expect( pullAnnotation( arrow , 'end' , { x : 5000 , y : 60 } , IMAGE ) ).toMatchObject( { x1 : 10 , x2 : 1200 , y1 : 10 , y2 : 60 } ) ;
        expect( pullAnnotation( arrow , 'start' , { x : -5 , y : 0 } , IMAGE ) ).toMatchObject( { x1 : 0 , x2 : 50 , y1 : 0 } ) ;
        expect( pullAnnotation( boxed( HIDE , [ 0 , 0 , 50 , 50 ] ) , 'topRight' , { x : 80 , y : 10 } , IMAGE ) ).toMatchObject( { x1 : 0 , x2 : 80 , y1 : 10 , y2 : 50 } ) ;
    } ) ;

    test( 'with Shift, a square and a straight arrow' , () =>
    {
        const square = pullAnnotation( boxed( RECTANGLE , [ 100 , 100 , 100 , 100 ] ) , 'bottomRight' , { x : 60 , y : 180 } , IMAGE , { regular : true } ) ;
        expect( [ square.x2 , square.y2 ] ).toEqual( [ 20 , 180 ] ) ;

        const arrow = pullAnnotation( boxed( ARROW , [ 0 , 0 , 0 , 0 ] ) , 'end' , { x : 100 , y : 8 } , IMAGE , { regular : true } ) ;
        expect( arrow.y2 ).toBeCloseTo( 0 ) ;
    } ) ;

    test( 'with Shift near an edge, a square stays in the image' , () =>
    {
        const square = pullAnnotation( boxed( RECTANGLE , [ 100 , 700 , 100 , 700 ] ) , 'bottomRight' , { x : 500 , y : 750 } , IMAGE , { regular : true } ) ;
        expect( [ square.x2 , square.y2 ] ).toEqual( [ 200 , 800 ] ) ;
    } ) ;

    test( 'a line is pulled by its ends, and keeps its direction' , () =>
    {
        const line = boxed( LINE , [ 90 , 80 , 10 , 20 ] ) ;

        expect( gripsOf( line ).map( ( { name } ) => name ) ).toEqual( [ 'end' , 'start' ] ) ;
        expect( settleAnnotation( line ) ).toBe( line ) ;
        expect( [ drawingGripOf( line ) , drawingGripOf( boxed( ELLIPSE , [ 0 , 0 , 1 , 1 ] ) ) ] ).toEqual( [ 'end' , 'bottomRight' ] ) ;
    } ) ;

    test( 'a text typed near an edge is brought in, one that is too long starts at the left' , () =>
    {
        const near = holdText( words( 'abcdef' , { x : 1190 , y : 795 } ) , IMAGE , measure ) ;
        const { height , width } = boundsOf( near , measure ) ;

        expect( near.x + width ).toBeLessThanOrEqual( 1200 ) ;
        expect( near.y + height ).toBeLessThanOrEqual( 800 ) ;
        expect( holdText( words( 'a'.repeat( 200 ) ) , IMAGE , measure ).x ).toBe( 5 ) ;
        expect( holdText( words( 'abc' ) , IMAGE , measure ) ).toEqual( words( 'abc' ) ) ;
    } ) ;

    test( 'a text has one point, that makes it larger, never smaller than it can be read' , () =>
    {
        const text = words( 'abcd' ) ;
        const [ { name , x , y } ] = gripsOf( text , measure ) ;

        expect( name ).toBe( 'size' ) ;
        expect( pullAnnotation( text , name , { x : 2 * x - text.x , y : 2 * y - text.y } , IMAGE , { measure } ).size ).toBeCloseTo( 20 ) ;
        expect( pullAnnotation( text , name , { x : 0 , y : 0 } , IMAGE , { measure } ).size ).toBeGreaterThan( 0 ) ;
    } ) ;

    test( 'by hand, the points too close are left out, never the last one' , () =>
    {
        const drawn = [ 1 , 2 , 3 , 4 , 30 , 31 ].reduce( ( line , x ) => extendStroke( line , { x , y : 0 } , IMAGE , { gap : 3 } ) , byHand( [ [ 0 , 0 ] ] ) ) ;

        expect( drawn.points ).toEqual( [ [ 0 , 0 ] , [ 3 , 0 ] , [ 30 , 0 ] , [ 31 , 0 ] ] ) ;
        expect( extendStroke( drawn , { x : -50 , y : 9000 } , IMAGE ).points.at( -1 ) ).toEqual( [ 0 , 800 ] ) ;

        const { points : [ , [ x , y ] ] } = extendStroke( drawn , { x : 200 , y : 10 } , IMAGE , { straight : true } ) ;
        expect( [ Math.round( x ) , y ] ).toEqual( [ 200 , 0 ] ) ;
    } ) ;

    test( 'by hand, it moves whole, and gets larger without being bent' , () =>
    {
        const drawn = byHand( [ [ 100 , 100 ] , [ 150 , 200 ] , [ 200 , 100 ] ] ) ;

        expect( moveAnnotation( drawn , { dx : 10 , dy : -10 } , IMAGE ).points ).toEqual( [ [ 110 , 90 ] , [ 160 , 190 ] , [ 210 , 90 ] ] ) ;

        expect( gripsOf( drawn ) ).toEqual( [ { name : 'size' , x : 200 , y : 200 } ] ) ;
        expect( pullAnnotation( drawn , 'size' , { x : 300 , y : 300 } , IMAGE ).points ).toEqual( [ [ 100 , 100 ] , [ 200 , 300 ] , [ 300 , 100 ] ] ) ;

        expect( settleAnnotation( moveAnnotation( drawn , { dx : 1 / 3 } , IMAGE ) ).points[ 0 ] ).toEqual( [ 100.3 , 100 ] ) ;

        const large = boundsOf( pullAnnotation( drawn , 'size' , { x : 9000 , y : 9000 } , IMAGE ) ) ;
        expect( large.y + large.height ).toBe( 800 ) ;
        expect( boundsOf( pullAnnotation( drawn , 'size' , { x : 0 , y : 0 } , IMAGE ) ).width ).toBe( 8 ) ;
    } ) ;

    test( 'a straight one is pulled by its ends, a dot by nothing' , () =>
    {
        const straight = byHand( [ [ 100 , 100 ] , [ 200 , 100 ] ] ) ;

        expect( gripsOf( straight ).map( ( { name } ) => name ).sort() ).toEqual( [ 'end' , 'start' ] ) ;
        expect( pullAnnotation( straight , 'end' , { x : 300 , y : 150 } , IMAGE ).points ).toEqual( [ [ 100 , 100 ] , [ 300 , 150 ] ] ) ;
        expect( gripsOf( byHand( [ [ 5 , 5 ] ] ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'a stamp turns, not when the pointer is on it' , () =>
    {
        expect( gripsOf( stamped() ).map( ( { name , x } ) => [ name , x ] ) ).toEqual( [ [ 'turn' , 50 ] ] ) ;
        expect( pullAnnotation( stamped() , 'turn' , { x : 100 , y : 300 } , IMAGE ).turn ).toBeCloseTo( Math.PI / 2 ) ;
        expect( pullAnnotation( stamped() , 'turn' , { x : 110 , y : 100 } , IMAGE ).turn ).toBe( Math.PI ) ;
        expect( moveAnnotation( stamped() , { dx : 5 , dy : 5 } , IMAGE ) ).toMatchObject( { x : 105 , y : 105 } ) ;
        expect( settleAnnotation( stamped() ) ).toEqual( stamped() ) ;
        expect( turnStamp( stamped() , Math.PI / 2 ).turn ).toBeCloseTo( Math.PI * 1.5 ) ;
    } ) ;

    test( 'the numbers follow each other, and one that was removed is given again' , () =>
    {
        const numbers = list => list.map( number => stamped( { number , stamp : STAMP_LOOKS.NUMBER } ) ) ;

        expect( nextNumber( [ stamped() ] ) ).toBe( 1 ) ;
        expect( nextNumber( numbers( [ 1 , 2 ] ) ) ).toBe( 3 ) ;
        expect( nextNumber( numbers( [ 1 , 3 ] ) ) ).toBe( 2 ) ;
    } ) ;

    test( 'let go, the first corner is the top left one again' , () =>
    {
        expect( settleAnnotation( boxed( HIDE , [ 90 , 80 , 10 , 20 ] ) ) ).toMatchObject( { x1 : 10 , x2 : 90 , y1 : 20 , y2 : 80 } ) ;
        expect( settleAnnotation( boxed( ARROW , [ 90 , 80 , 10 , 20 ] ) ) ).toMatchObject( { x1 : 90 , x2 : 10 } ) ;
    } ) ;
} ) ;

describe( 'boardView' , () =>
{
    const board = { image : IMAGE , ratio : 1 , room : { height : 400 + 2 * BOARD_MARGIN , width : 600 + 2 * BOARD_MARGIN } } ;

    test( 'the whole image at first, in the middle' , () =>
    {
        expect( resolveView( WHOLE_VIEW , board ) ).toMatchObject( { percent : 50 , scale : 0.5 , whole : true , x : BOARD_MARGIN , y : BOARD_MARGIN } ) ;
    } ) ;

    test( 'the point under the pointer does not move' , () =>
    {
        const point = { x : 300 , y : 200 } ;

        const under = view =>
        {
            const { scale , x , y } = resolveView( view , board ) ;
            return [ ( point.x - x ) / scale , ( point.y - y ) / scale ] ;
        } ;

        const before = under( WHOLE_VIEW ) ;
        const after  = under( zoomView( WHOLE_VIEW , board , scale => scale * 3 , point ) ) ;

        expect( after[ 0 ] ).toBeCloseTo( before[ 0 ] ) ;
        expect( after[ 1 ] ).toBeCloseTo( before[ 1 ] ) ;
    } ) ;

    test( 'held between the whole image and the most, and whole again it follows the board' , () =>
    {
        expect( resolveView( zoomView( WHOLE_VIEW , board , () => 100 ) , board ).percent ).toBe( 400 ) ;
        expect( zoomView( zoomView( WHOLE_VIEW , board , () => 2 ) , board , () => 0 ) ).toBe( WHOLE_VIEW ) ;
        expect( resolveView( zoomView( WHOLE_VIEW , { ...board , ratio : 2 } , () => 0.5 * 1.5 ) , { ...board , ratio : 2 } ).percent ).toBe( 150 ) ;
    } ) ;

    test( 'the same view when it cannot go further, so that the page scrolls' , () =>
    {
        expect( panView( WHOLE_VIEW , board , { dx : 50 , dy : 50 } ) ).toBe( WHOLE_VIEW ) ;

        const corner = panView( zoomView( WHOLE_VIEW , board , () => 2 ) , board , { dx : 9999 , dy : 9999 } ) ;

        expect( panView( corner , board , { dx : 10 , dy : 10 } ) ).toBe( corner ) ;
        expect( panView( corner , board , { dx : -10 , dy : 0 } ) ).not.toBe( corner ) ;
    } ) ;

    test( 'what is out of the board is brought in, the rest does not move it' , () =>
    {
        const corner = panView( zoomView( WHOLE_VIEW , board , () => 2 ) , board , { dx : 9999 , dy : 9999 } ) ;

        expect( revealView( corner , board , { height : 10 , width : 10 , x : 0 , y : 0 } ) ).toBe( corner ) ;

        const { scale , x } = resolveView( revealView( corner , board , { height : 10 , width : 10 , x : 600 , y : 400 } ) , board ) ;
        expect( x + 605 * scale ).toBeCloseTo( board.room.width / 2 ) ;
    } ) ;
} ) ;

describe( 'drawAnnotations' , () =>
{
    /** What is painted before the squares, on a canvas at this scale. */
    const coverAt = scale =>
    {
        const covers = [] ;

        globalThis.Path2D ??= class {} ;

        drawAnnotations( {
            fill         : () => {} ,
            fillRect     : ( ...rect ) => covers.push( rect ) ,
            getTransform : () => ( { a : scale , b : 0 , c : 0 , d : scale , e : 0 , f : 0 } ) ,
            restore      : () => {} ,
            save         : () => {} ,
            setTransform : () => {} ,
        } , [ boxed( HIDE , [ 100 , 50 , 205 , 153 ] , { look : 'plain' } ) ] ) ;

        return covers ;
    } ;

    test( 'what hides covers whole pixels of the file, one more around when it is shrunk' , () =>
    {
        expect( coverAt( 1 ) ).toEqual( [ [ 100 , 50 , 105 , 103 ] ] ) ;
        expect( coverAt( 0.5 ) ).toEqual( [ [ 49 , 24 , 55 , 54 ] ] ) ;
    } ) ;
} ) ;
