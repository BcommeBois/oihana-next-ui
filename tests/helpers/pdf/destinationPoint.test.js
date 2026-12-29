import { describe , expect , test } from 'bun:test' ;

import destinationPoint from '../../../src/helpers/pdf/destinationPoint' ;

const REF = { gen : 0 , num : 4 } ;

describe( 'destinationPoint' , () =>
{
    test( 'the place a link gives in its page' , () =>
    {
        expect( destinationPoint( [ REF , { name : 'XYZ' } , 20 , 451 , null ] ) ).toEqual( { left : 20 , top : 451 } ) ;
        expect( destinationPoint( [ REF , { name : 'XYZ' } , null , 0 , null ] ) ).toEqual( { left : 0 , top : 0 } ) ;
        expect( destinationPoint( [ REF , { name : 'FitH' } , 300 ] ) ).toEqual( { left : 0 , top : 300 } ) ;
        expect( destinationPoint( [ REF , { name : 'FitR' } , 10 , 20 , 30 , 40 ] ) ).toEqual( { left : 10 , top : 40 } ) ;
    } ) ;

    test( 'nothing when it gives the page only' , () =>
    {
        for ( const dest of [ [ REF , { name : 'Fit' } ] , [ REF , { name : 'XYZ' } , null , null , null ] , [ REF ] , 'chapter' , null , undefined ] )
        {
            expect( destinationPoint( dest ) ).toBeNull() ;
        }
    } ) ;
} ) ;
