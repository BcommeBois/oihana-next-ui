import { describe , expect , test } from 'bun:test' ;

import openableAddress from '../../../src/helpers/net/openableAddress' ;

describe( 'openableAddress' , () =>
{
    test( 'puts the protocol before a text that has none' , () =>
    {
        expect( openableAddress( ' example.com/a?b=1 ' ) ).toBe( 'https://example.com/a?b=1' ) ;
        expect( openableAddress( 'example.com' , 'http' ) ).toBe( 'http://example.com/' ) ;
        expect( openableAddress( 'localhost:3000' ) ).toBe( 'https://localhost:3000/' ) ;
        expect( openableAddress( 'HTTP://example.com' ) ).toBe( 'http://example.com/' ) ;
    } ) ;

    test( 'opens nothing but a web address' , () =>
    {
        for ( const value of [ null , undefined , '' , '  ' , 'https://' , 'javascript://%0aalert(1)' , 'javascript:alert(1)' , 'JavaScript://x' , 'data:text/html,x' , 'file:///etc/hosts' , 'ftp://example.com' , 'https://user:secret@example.com' ] )
        {
            expect( openableAddress( value ) ).toBeNull() ;
        }
    } ) ;
} ) ;
