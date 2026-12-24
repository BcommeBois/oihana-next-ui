import { describe , expect , test } from 'bun:test' ;

import labelTilt from '../../../src/helpers/barcodes/labelTilt' ;

/** A square code, turned. */
const square = ( degrees , size = 100 ) =>
{
    const cos = size * Math.cos( degrees * Math.PI / 180 ) ;
    const sin = size * Math.sin( degrees * Math.PI / 180 ) ;

    return { cornerPoints : [ { x : 0 , y : 0 } , { x : cos , y : sin } , { x : cos - sin , y : sin + cos } , { x : -sin , y : cos } ] } ;
} ;

describe( 'labelTilt' , () =>
{
    test( 'the angle of a code' , () =>
    {
        expect( labelTilt( [ square( 30 ) ] ) ).toBeCloseTo( 30 ) ;
        expect( labelTilt( [ square( -12 ) ] ) ).toBeCloseTo( -12 ) ;
    } ) ;

    test( 'on its side or upside down, it is straight' , () =>
    {
        for ( const angle of [ 0 , 90 , 180 , -90 ] )
        {
            expect( labelTilt( [ square( angle ) ] ) ).toBeCloseTo( 0 ) ;
        }

        expect( labelTilt( [ square( 100 ) ] ) ).toBeCloseTo( 10 ) ;
        expect( labelTilt( [ square( 170 ) ] ) ).toBeCloseTo( -10 ) ;
    } ) ;

    test( 'a linear code read along a level line gives its tilt by its side' , () =>
    {
        // What ZXing gives for an EAN-13 tilted by 15 degrees.
        const cornerPoints = [ { x : 1228 , y : 840 } , { x : 2098 , y : 840 } , { x : 2066 , y : 961 } , { x : 1196 , y : 961 } ] ;

        expect( labelTilt( [ { cornerPoints } ] ) ).toBeCloseTo( 15 , 0 ) ;
    } ) ;

    test( 'the code with the longest side is the one believed' , () =>
    {
        expect( labelTilt( [ square( 3 , 5 ) , square( 22 , 300 ) , square( 40 , 10 ) ] ) ).toBeCloseTo( 22 ) ;
    } ) ;

    test( 'nothing without corners' , () =>
    {
        expect( labelTilt() ).toBe( 0 ) ;
        expect( labelTilt( [] ) ).toBe( 0 ) ;
        expect( labelTilt( [ {} , { cornerPoints : [] } ] ) ).toBe( 0 ) ;
    } ) ;
} ) ;
