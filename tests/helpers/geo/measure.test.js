import { describe , expect , test } from 'bun:test' ;

import isCrossed       from '../../../src/helpers/geo/isCrossed' ;
import measureArea     from '../../../src/helpers/geo/measureArea' ;
import measureDistance from '../../../src/helpers/geo/measureDistance' ;
import measurePerimeter from '../../../src/helpers/geo/measurePerimeter' ;
import measureShape    from '../../../src/helpers/geo/measureShape' ;
import formatArea      from '../../../src/helpers/numbers/formatArea' ;
import formatDistance  from '../../../src/helpers/numbers/formatDistance' ;

const at = ( latitude , longitude ) => ( { latitude , longitude } ) ;

/** Whether `value` is within a hundredth of a per cent of `expected`. */
const near = ( value , expected ) => expect( Math.abs( value / expected - 1 ) ).toBeLessThan( 0.0001 ) ;

/** Spaces of a formatted number are not all plain ones. */
const plain = text => text.replace( /\s/g , ' ' ) ;

const SQUARE = [ at( 0 , 0 ) , at( 0 , 1 ) , at( 1 , 1 ) , at( 1 , 0 ) ] ;

describe( 'measureDistance' , () =>
{
    test( 'adds the ways from point to point' , () =>
    {
        const paris = at( 48.8566 , 2.3522 ) ;
        const lyon  = at( 45.764 , 4.8357 ) ;

        near( measureDistance( [ paris , lyon ] ) , 391_712 ) ;
        expect( measureDistance( [ paris , lyon , paris ] ) ).toBeCloseTo( 2 * measureDistance( [ paris , lyon ] ) , 3 ) ;
    } ) ;

    test( 'follows the real shape of the Earth, flatter at the poles' , () =>
    {
        expect( measureDistance( [ at( 0 , 0 ) , at( 0 , 1 ) ] ) ).toBeCloseTo( 111_319.491 , 2 ) ;
        expect( measureDistance( [ at( 0 , 0 ) , at( 1 , 0 ) ] ) ).toBeCloseTo( 110_574.389 , 2 ) ;
        near( measureDistance( [ at( 0 , 0 ) , at( 90 , 0 ) ] ) , 10_001_966 ) ;
        expect( measureDistance( [ at( 0 , 0 ) , at( 0 , 180 ) ] ) ).toBeGreaterThan( 20_000_000 ) ;
        expect( measureDistance( [ at( 48 , 2 ) , at( 48 , 2 ) ] ) ).toBe( 0 ) ;
    } ) ;

    test( 'takes the short way over the 180th meridian' , () =>
    {
        near( measureDistance( [ at( 0 , 179 ) , at( 0 , -179 ) ] ) , 222_639 ) ;
    } ) ;

    test( 'is 0 under two points, and skips what is not one' , () =>
    {
        expect( measureDistance() ).toBe( 0 ) ;
        expect( measureDistance( [ at( 1 , 1 ) ] ) ).toBe( 0 ) ;
        expect( measureDistance( [ at( 0 , 0 ) , null , at( 0 , 1 ) ] ) ).toBe( measureDistance( [ at( 0 , 0 ) , at( 0 , 1 ) ] ) ) ;
    } ) ;
} ) ;

describe( 'measureArea' , () =>
{
    test( 'is the same whichever way the points turn, and over the 180th meridian' , () =>
    {
        // The square of one degree on the equator, on the real Earth.
        near( measureArea( SQUARE ) , 12_308_778_361 ) ;
        expect( measureArea( [ ...SQUARE ].reverse() ) ).toBeCloseTo( measureArea( SQUARE ) , 0 ) ;

        const shifted = SQUARE.map( ( { latitude , longitude } ) => at( latitude , longitude ? -179.5 : 179.5 ) ) ;
        expect( measureArea( shifted ) / measureArea( SQUARE ) ).toBeCloseTo( 1 , 6 ) ;
    } ) ;

    test( 'is right for a plot as for the whole Earth' , () =>
    {
        // Ten metres by ten metres, at the latitude of Paris : a degree there is 111,210 m to the north and 73,392 m to the east.
        const north = 10 / 111_210 ;
        const east  = 10 / 73_392 ;
        const plot  = [ at( 48.85 , 2 ) , at( 48.85 , 2 + east ) , at( 48.85 + north , 2 + east ) , at( 48.85 + north , 2 ) ] ;

        expect( Math.abs( measureArea( plot ) - 100 ) ).toBeLessThan( 0.05 ) ;
        expect( Math.abs( measureArea( plot.slice( 0 , 3 ) ) - 50 ) ).toBeLessThan( 0.05 ) ;

        const quarter = [ at( -90 , 0 ) , at( -90 , 90 ) , at( 90 , 90 ) , at( 90 , 0 ) ] ;
        near( 4 * measureArea( quarter ) , 5.1006562e14 ) ;
    } ) ;

    test( 'is 0 under three points' , () =>
    {
        expect( measureArea( SQUARE.slice( 0 , 2 ) ) ).toBe( 0 ) ;
        expect( measureArea() ).toBe( 0 ) ;
    } ) ;

    test( 'isCrossed tells an eight from a square' , () =>
    {
        const [ a , b , c , d ] = SQUARE ;

        expect( isCrossed( SQUARE ) ).toBe( false ) ;
        expect( isCrossed( [ a , c , b , d ] ) ).toBe( true ) ;
        expect( isCrossed( [ a , b , c ] ) ).toBe( false ) ;
        expect( isCrossed( [] ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'measureShape' , () =>
{
    test( 'reads a circle, a box, a polygon, a place and a feature' , () =>
    {
        near( measureShape( { circle : '48.7489 2.3606 4000' } ) , Math.PI * 4000 ** 2 ) ;
        near( measureShape( { geo : { box : '0 0 1 1' } } ) , 12_308_778_361 ) ;
        expect( measureShape( { polygon : '0 0 0 1 1 1 1 0' } ) ).toBeCloseTo( measureShape( { box : '0 0 1 1' } ) , 0 ) ;

        const ring = size => [ [ 0 , 0 ] , [ size , 0 ] , [ size , size ] , [ 0 , size ] , [ 0 , 0 ] ] ;
        const area = ( ...rings ) => measureShape( { geometry : { coordinates : rings , type : 'Polygon' } , type : 'Feature' } ) ;

        expect( area( ring( 2 ) , ring( 1 ) ) ).toBeCloseTo( area( ring( 2 ) ) - area( ring( 1 ) ) , 0 ) ;
    } ) ;

    test( 'is null for what has no area' , () =>
    {
        expect( measureShape( { line : '0 0 1 1' } ) ).toBeNull() ;
        expect( measureShape( { type : 'Feature' , geometry : { type : 'Point' , coordinates : [ 0 , 0 ] } } ) ).toBeNull() ;
        expect( measureShape( null ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'measurePerimeter' , () =>
{
    test( 'goes around a zone, or a list of points, once' , () =>
    {
        const around = measureDistance( [ ...SQUARE , SQUARE[ 0 ] ] ) ;

        expect( measurePerimeter( SQUARE ) ).toBe( around ) ;
        expect( measurePerimeter( { box : '0 0 1 1' } ) ).toBeCloseTo( around , 3 ) ;
        expect( measurePerimeter( { geo : { polygon : '0 0 0 1 1 1 1 0' } } ) ).toBeCloseTo( around , 3 ) ;
        near( measurePerimeter( { circle : '48.7489 2.3606 4000' } ) , 2 * Math.PI * 4000 ) ;
    } ) ;

    test( 'is null for what has no outside' , () =>
    {
        expect( measurePerimeter( SQUARE.slice( 0 , 2 ) ) ).toBeNull() ;
        expect( measurePerimeter( { line : '0 0 1 1' } ) ).toBeNull() ;
        expect( measurePerimeter( null ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'the units' , () =>
{
    test( 'of a distance' , () =>
    {
        const read = metres => plain( formatDistance( metres , 'fr' ) ) ;

        expect( [ 0 , 850.4 , 999.4 , 999.6 , 1254 , 12_440 , 391_499 ].map( read ) ).toEqual( [ '0 m' , '850 m' , '999 m' , '1 km' , '1,25 km' , '12,4 km' , '391 km' ] ) ;
        expect( formatDistance( Number.NaN , 'fr' ) ).toBe( '' ) ;
    } ) ;

    test( 'of an area' , () =>
    {
        const read = metres => plain( formatArea( metres , 'fr' ) ) ;

        expect( [ 5200 , 9999.7 , 32_000 , 450_000 , 45_100_000 ].map( read ) ).toEqual( [ '5 200 m²' , '1 ha' , '3,2 ha' , '45 ha' , '45,1 km²' ] ) ;
        expect( plain( formatArea( 1_250_000 , 'en' ) ) ).toBe( '1.25 km²' ) ;
        expect( formatArea( null , 'fr' ) ).toBe( '' ) ;
    } ) ;
} ) ;
