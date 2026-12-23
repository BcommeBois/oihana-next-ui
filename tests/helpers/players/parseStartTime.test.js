import { expect , test } from 'bun:test' ;

import parseStartTime from '../../../src/helpers/players/parseStartTime' ;

test( 'the seconds an address starts at' , () =>
{
    expect( [ '90' , '90s' , '1m30s' , '1h2m3s' , '2m' , '1H' ].map( parseStartTime ) ).toEqual( [ 90 , 90 , 90 , 3723 , 120 , 3600 ] ) ;
    expect( [ null , undefined , '' , '0' , 'soon' , '-5' , '1:30' ].map( parseStartTime ) ).toEqual( Array( 7 ).fill( undefined ) ) ;
} ) ;
