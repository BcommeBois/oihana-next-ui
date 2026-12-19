import { describe , expect , test } from 'bun:test' ;

import targetGaugeBands , { TARGET_GAUGE_HEADROOM } from '../../../src/helpers/charts/targetGaugeBands' ;
import toLineSerie from '../../../src/helpers/charts/toLineSerie' ;

describe( 'toLineSerie' , () =>
{
    test( 'a missing value is a gap, never a zero' , () =>
    {
        expect( toLineSerie( 2026 , [ 120 , null , 'n/a' , Number.NaN , 0 , 95 ] ) ).toEqual(
        {
            id   : '2026' ,
            data : [ { x : 0 , y : 120 } , { x : 1 , y : null } , { x : 2 , y : null } , { x : 3 , y : null } , { x : 4 , y : 0 } , { x : 5 , y : 95 } ] ,
        } ) ;
    } ) ;

    test( 'the labels as x, cut after upTo' , () =>
    {
        expect( toLineSerie( 'Sales' , [ 1 , 2 , 3 , 4 ] , { labels : [ 'Jan' , 'Feb' , 'Mar' , 'Apr' ] , upTo : 1 } ).data ).toEqual( [ { x : 'Jan' , y : 1 } , { x : 'Feb' , y : 2 } ] ) ;
        expect( toLineSerie( 'Sales' , [ 1 , 2 ] , { upTo : 9 } ).data ).toHaveLength( 2 ) ;
    } ) ;

    test( 'nothing to draw : null' , () =>
    {
        expect( toLineSerie( 'Sales' , [] ) ).toBe( null ) ;
        expect( toLineSerie( 'Sales' , null ) ).toBe( null ) ;
        expect( toLineSerie( 'Sales' , [ 1 , 2 ] , { upTo : -1 } ) ).toBe( null ) ;
    } ) ;
} ) ;

describe( 'targetGaugeBands' , () =>
{
    test( 'no target is not a target of zero' , () =>
    {
        expect( targetGaugeBands( { target : 0 , value : 10 } ) ).toBe( null ) ;
        expect( targetGaugeBands( { target : null , value : 10 } ) ).toBe( null ) ;
    } ) ;

    test( 'the three bands, the scale, the two rates' , () =>
    {
        const gauge = targetGaugeBands( { target : 1200 , value : 480 , expected : 600 } ) ;

        expect( gauge.bands.map( band => [ band.key , band.value ] ) ).toEqual( [ [ 'expected' , 600 ] , [ 'target' , 600 ] , [ 'beyond' , 120 ] ] ) ;
        expect( gauge.max ).toBeCloseTo( 1200 * TARGET_GAUGE_HEADROOM ) ;
        expect( gauge.rate ).toBe( 0.4 ) ;
        expect( gauge.ahead ).toBe( 0.8 ) ;
        expect( gauge.drawsGauge ).toBe( true ) ;
        expect( gauge.bands[ 0 ].name ).toBe( 'Expected to date' ) ;
    } ) ;

    test( 'without an expected edge : two bands, no second rate' , () =>
    {
        const gauge = targetGaugeBands( { target : 100 , value : 50 , labels : { toTarget : 'Jusqu’à la cible' } } ) ;

        expect( gauge.bands.map( band => band.key ) ).toEqual( [ 'target' , 'beyond' ] ) ;
        expect( gauge.bands[ 0 ].name ).toBe( 'Jusqu’à la cible' ) ;
        expect( gauge.ahead ).toBe( null ) ;
    } ) ;

    test( 'the expected edge kept within 0 and the target' , () =>
    {
        expect( targetGaugeBands( { target : 100 , value : 50 , expected : 140 } ).expectedEdge ).toBe( 100 ) ;
        expect( targetGaugeBands( { target : 100 , value : 50 , expected : -5 } ).expectedEdge ).toBe( 0 ) ;
        expect( targetGaugeBands( { target : 100 , value : 50 , expected : -5 } ).ahead ).toBe( null ) ;
    } ) ;

    test( 'past the target, the scale stretches to the value' , () =>
    {
        const gauge = targetGaugeBands( { target : 100 , value : 180 } ) ;

        expect( gauge.max ).toBe( 180 ) ;
        expect( gauge.bands.at( -1 ).value ).toBe( 80 ) ;
    } ) ;

    test( 'a negative value gets no bar, but its rate' , () =>
    {
        const gauge = targetGaugeBands( { target : 100 , value : -20 } ) ;

        expect( gauge.isNegative ).toBe( true ) ;
        expect( gauge.drawsGauge ).toBe( false ) ;
        expect( gauge.rate ).toBe( -0.2 ) ;
        expect( gauge.max ).toBeCloseTo( 110 ) ;
    } ) ;

    test( 'no value measured' , () =>
    {
        const gauge = targetGaugeBands( { target : 100 } ) ;

        expect( gauge.hasValue ).toBe( false ) ;
        expect( gauge.drawsGauge ).toBe( false ) ;
        expect( gauge.rate ).toBe( null ) ;
    } ) ;
} ) ;
