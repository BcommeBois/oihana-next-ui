import { expect , test } from 'bun:test' ;

import parseWebAddress from '../../../src/helpers/net/parseWebAddress' ;

test( 'a full address of the web, and nothing else' , () =>
{
    expect( parseWebAddress( ' https://example.com/a?b=1 ' ).href ).toBe( 'https://example.com/a?b=1' ) ;
    expect( parseWebAddress( 'http://example.com' ).protocol ).toBe( 'http:' ) ;

    for ( const value of [ null , undefined , 12 , '' , '/a' , '//example.com' , 'example.com' , 'javascript:alert(1)' , 'data:text/html,x' , 'https://a:b@example.com' ] )
    {
        expect( parseWebAddress( value ) ).toBeNull() ;
    }
} ) ;
