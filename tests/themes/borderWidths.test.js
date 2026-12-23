import { expect , test } from 'bun:test' ;

import getOutlineWidth    from '../../src/themes/border/outlineWidth' ;
import getRingOffsetWidth from '../../src/themes/border/ringOffsetWidth' ;
import getRingWidth       from '../../src/themes/border/ringWidth' ;

test( 'widths are found by number and by text' , () =>
{
    for ( const width of [ 0 , 1 , 2 , 4 , 8 ] )
    {
        expect( getOutlineWidth( width )    ).toEqual( getOutlineWidth( String( width ) ) ) ;
        expect( getRingWidth( width )       ).toEqual( getRingWidth( String( width ) ) ) ;
        expect( getRingOffsetWidth( width ) ).toEqual( getRingOffsetWidth( String( width ) ) ) ;
    }

    expect( getRingWidth( '2' ) ).toEqual( { 'ring-2' : true } ) ;
    expect( getRingWidth( true ) ).toEqual( { ring : true } ) ;
} ) ;
