import { describe , expect , test } from 'bun:test' ;

import placeLabels from '../../../src/helpers/geo/placeLabels' ;

/** A marker of 20 by 20. */
const at = ( left , top = 0 ) => ( { bottom : top + 20 , left , right : left + 20 , top } ) ;

const named = pin => ( { height : 16 , pin , width : 60 } ) ;

const place = ( pins , options ) => placeLabels( { gap : 5 , labels : pins.map( named ) , pins , ...options } ) ;

describe( 'placeLabels' , () =>
{
    test( 'goes to the right, or to the left when something is there' , () =>
    {
        expect( place( [ at( 100 ) ] ) ).toEqual( [ 'right' ] ) ;
        expect( place( [ at( 100 ) , at( 140 ) ] ) ).toEqual( [ 'left' , 'right' ] ) ;
    } ) ;

    test( 'is not shown without room, and the first is served first' , () =>
    {
        const pins = [ at( 100 ) , at( 100 , 10 ) ] ;

        expect( place( pins ) ).toEqual( [ 'right' , 'left' ] ) ;
        expect( place( [ ...pins , at( 100 , 20 ) , at( 100 , 5 ) ] ) ).toEqual( [ 'right' , 'left' , 'right' , null ] ) ;
    } ) ;

    test( 'counts the markers without a name' , () =>
    {
        const pin = at( 100 ) ;

        expect( placeLabels( { labels : [ named( pin ) ] , pins : [ at( 60 ) , pin , at( 130 ) ] } ) ).toEqual( [ null ] ) ;
        expect( placeLabels( { labels : [ named( pin ) ] , pins : [ at( 60 , 40 ) , pin , at( 130 , 40 ) ] } ) ).toEqual( [ 'right' ] ) ;
    } ) ;

    test( 'stays whole in the frame, and is cut only when no side is whole' , () =>
    {
        const frame = { bottom : 100 , left : 0 , right : 150 , top : 0 } ;

        expect( place( [ at( 100 ) ] , { frame } ) ).toEqual( [ 'left' ] ) ;
        expect( place( [ at( 40 ) ] , { frame : { ...frame , right : 90 } } ) ).toEqual( [ 'right' ] ) ;
    } ) ;

    test( 'never overlaps two of two hundred' , () =>
    {
        const pins   = Array.from( { length : 200 } , ( _ , rank ) => at( ( rank * 137 ) % 900 , ( rank * 89 ) % 500 ) ) ;
        const sides  = place( pins ) ;
        const boxes  = sides.flatMap( ( side , rank ) =>
        {
            const left = side === 'right' ? pins[ rank ].right + 5 : pins[ rank ].left - 65 ;
            return side ? [ { bottom : pins[ rank ].top + 18 , left , pin : pins[ rank ] , right : left + 60 , top : pins[ rank ].top + 2 } ] : [] ;
        } ) ;

        const meet = ( a , b ) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom ;

        expect( boxes.length ).toBeGreaterThan( 20 ) ;
        expect( boxes.filter( box => boxes.some( other => other !== box && meet( box , other ) ) || pins.some( pin => pin !== box.pin && meet( box , pin ) ) ) ).toEqual( [] ) ;
    } ) ;
} ) ;
