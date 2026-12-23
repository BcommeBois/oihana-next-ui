import { describe , expect , test } from 'bun:test' ;

import resamplePeaks from '../../../src/helpers/audio/resamplePeaks' ;

describe( 'resamplePeaks' , () =>
{
    test( 'fewer bars keep the highest, more repeat them' , () =>
    {
        expect( resamplePeaks( [ 0.1 , 0.9 , 0.2 , 0.3 ] , 2 ) ).toEqual( [ 0.9 , 0.3 ] ) ;
        expect( resamplePeaks( [ 0.2 , 0.8 ] , 4 ) ).toEqual( [ 0.2 , 0.2 , 0.8 , 0.8 ] ) ;
        expect( resamplePeaks( [ 0.2 , 0.8 ] , 2 ) ).toEqual( [ 0.2 , 0.8 ] ) ;
    } ) ;

    test( 'what is out of 0 to 1 is brought back, and nothing gives nothing' , () =>
    {
        expect( resamplePeaks( [ -1 , 3 , Number.NaN , null ] , 4 ) ).toEqual( [ 0 , 1 , 0 , 0 ] ) ;
        expect( resamplePeaks( [] , 4 ) ).toEqual( [] ) ;
        expect( resamplePeaks( [ 1 ] , 0 ) ).toEqual( [] ) ;
    } ) ;
} ) ;
