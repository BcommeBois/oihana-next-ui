import { describe , expect , test } from 'bun:test' ;

import computePeaks from '../../../src/helpers/audio/computePeaks' ;

describe( 'computePeaks' , () =>
{
    test( 'against the loudest part, silence being 0' , () =>
    {
        expect( computePeaks( [ [ 0 , 0 , 1 , -1 , 0.5 , 0.5 ] ] , 3 ) ).toEqual( [ 0 , 1 , 0.5 ] ) ;
        expect( computePeaks( [ [ 0 , 0 , 0.2 , -0.2 ] ] , 2 ) ).toEqual( [ 0 , 1 ] ) ;
    } ) ;

    test( 'every channel counts' , () =>
    {
        const [ left , both ] = computePeaks( [ [ 1 , 1 , 1 , 1 ] , [ 0 , 0 , 1 , 1 ] ] , 2 ) ;

        expect( left ).toBeCloseTo( Math.SQRT1_2 ) ;
        expect( both ).toBe( 1 ) ;
    } ) ;

    test( 'a silent sound, an empty one, one shorter than the count' , () =>
    {
        expect( computePeaks( [ [ 0 , 0 , 0 , 0 ] ] , 2 ) ).toEqual( [ 0 , 0 ] ) ;
        expect( computePeaks( [ [] ] , 4 ) ).toEqual( [] ) ;
        expect( computePeaks( [] , 4 ) ).toEqual( [] ) ;
        expect( computePeaks( [ [ 1 , 0.5 ] ] , 4 ) ).toEqual( [ 1 , 1 , 0.5 , 0.5 ] ) ;
    } ) ;

    test( 'a long sound, read here and there, keeps its shape' , () =>
    {
        const samples = Float32Array.from( { length : 1_000_000 } , ( _ , index ) => Math.sin( index ) * ( index < 500_000 ? 0.25 : 1 ) ) ;

        const [ quiet , loud ] = computePeaks( [ samples ] , 2 ) ;

        expect( quiet ).toBeCloseTo( 0.25 , 1 ) ;
        expect( loud ).toBe( 1 ) ;
    } ) ;
} ) ;
