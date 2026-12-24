import { describe , expect , test } from 'bun:test' ;

import turnWithin from '../../../src/helpers/images/turnWithin' ;

/** Where the drawing puts a point of the image. */
const place = ( { x , y } , [ width , height ] , turned ) =>
{
    const dx = ( x - width / 2 ) * turned.scale ;
    const dy = ( y - height / 2 ) * turned.scale ;

    return {
        x : dx * Math.cos( turned.radians ) - dy * Math.sin( turned.radians ) + turned.width / 2 ,
        y : dx * Math.sin( turned.radians ) + dy * Math.cos( turned.radians ) + turned.height / 2 ,
    } ;
} ;

describe( 'turnWithin' , () =>
{
    test( 'a straight image keeps its size, and shrinks when it is too large' , () =>
    {
        expect( turnWithin( 800 , 600 ) ).toMatchObject( { height : 600 , scale : 1 , width : 800 } ) ;
        expect( turnWithin( 800 , 600 , 0 , 4000 ) ).toMatchObject( { height : 600 , scale : 1 , width : 800 } ) ;
        expect( turnWithin( 8000 , 6000 , 0 , 4000 ) ).toMatchObject( { height : 3000 , scale : 0.5 , width : 4000 } ) ;
    } ) ;

    test( 'a quarter turn swaps the sides' , () =>
    {
        expect( turnWithin( 4000 , 3000 , 90 , 2000 ) ).toMatchObject( { height : 2000 , scale : 0.5 , width : 1500 } ) ;
    } ) ;

    test( 'the canvas never passes the largest size, and holds the four corners' , () =>
    {
        for ( const angle of [ 22.5 , 45 , 67.5 , -30 ] )
        {
            const turned = turnWithin( 4000 , 3000 , angle , 4096 ) ;

            expect( Math.max( turned.width , turned.height ) ).toBeLessThanOrEqual( 4096 ) ;

            for ( const [ x , y ] of [ [ 0 , 0 ] , [ 4000 , 0 ] , [ 4000 , 3000 ] , [ 0 , 3000 ] ] )
            {
                const placed = place( { x , y } , [ 4000 , 3000 ] , turned ) ;

                expect( placed.x ).toBeGreaterThanOrEqual( -1 ) ;
                expect( placed.x ).toBeLessThanOrEqual( turned.width + 1 ) ;
                expect( placed.y ).toBeGreaterThanOrEqual( -1 ) ;
                expect( placed.y ).toBeLessThanOrEqual( turned.height + 1 ) ;
            }
        }
    } ) ;

    test( 'restore gives a point its place in the image' , () =>
    {
        for ( const angle of [ 0 , 22.5 , 90 , -30 ] )
        {
            const turned = turnWithin( 4000 , 3000 , angle , 2000 ) ;
            const { x , y } = turned.restore( place( { x : 1200 , y : 700 } , [ 4000 , 3000 ] , turned ) ) ;

            expect( x ).toBeCloseTo( 1200 , 6 ) ;
            expect( y ).toBeCloseTo( 700 , 6 ) ;
        }
    } ) ;
} ) ;
