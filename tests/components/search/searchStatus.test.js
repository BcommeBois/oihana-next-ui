import { describe , expect , test } from 'bun:test' ;

import searchStatus from '../../../src/components/search/searchStatus' ;

const LABELS = { count : '{0} pages' , countOne : 'One page' , empty : 'Nothing for “{0}”' } ;

describe( 'searchStatus' , () =>
{
    test( 'nothing while nothing is searched' , () =>
    {
        expect( searchStatus( LABELS , '  '      , 12 ) ).toBe( '' ) ;
        expect( searchStatus( LABELS , undefined , 0  ) ).toBe( '' ) ;
    } ) ;

    test( 'none, one, several' , () =>
    {
        expect( searchStatus( LABELS , ' photo ' , 0 ) ).toBe( 'Nothing for “photo”' ) ;
        expect( searchStatus( LABELS , 'photo'   , 1 ) ).toBe( 'One page' ) ;
        expect( searchStatus( LABELS , 'photo'   , 3 ) ).toBe( '3 pages' ) ;
    } ) ;
} ) ;
