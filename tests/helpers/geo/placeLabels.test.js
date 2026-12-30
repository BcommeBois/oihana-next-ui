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

    test( 'looks at the neighbours only, and misses none' , () =>
    {
        let seed = 7 ;

        const random = most => { seed = ( seed * 16807 ) % 2147483647 ; return ( seed / 2147483647 ) * most ; } ;

        const meet = ( a , b ) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom ;

        for ( let round = 0 ; round < 20 ; round++ )
        {
            // Some are out of the page, before its start, and some are larger than a cell.
            const labels = Array.from( { length : 120 } , () =>
            {
                const left = random( 900 ) - 200 ;
                const top  = random( 600 ) - 200 ;
                const size = random( 40 ) < 1 ? 1e6 : 10 + random( round % 2 ? 20 : 150 ) ;

                return { height : 10 + random( 20 ) , pin : { bottom : top + size , left , right : left + size , top } , width : 10 + random( 200 ) } ;
            } ) ;

            const pins   = labels.map( ( { pin } ) => pin ) ;
            const placed = [] ;

            // Every one against all the others.
            const expected = labels.map( ( { height , pin , width } ) =>
            {
                const top = ( pin.top + pin.bottom - height ) / 2 ;

                const box = [ [ 'right' , pin.right + 5 ] , [ 'left' , pin.left - 5 - width ] ]
                    .map( ( [ side , left ] ) => ( { bottom : top + height , left , right : left + width , side , top } ) )
                    .find( one => !pins.some( other => other !== pin && meet( one , other ) ) && !placed.some( other => meet( one , other ) ) ) ;

                if ( box )
                {
                    placed.push( box ) ;
                }

                return box?.side ?? null ;
            } ) ;

            expect( placeLabels( { gap : 5 , labels , pins } ) ).toEqual( expected ) ;
        }
    } ) ;
} ) ;
