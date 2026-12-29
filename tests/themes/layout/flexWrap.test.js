import { describe , expect , test } from 'bun:test' ;

import getFlexClassNames from '../../../src/themes/layout/getFlexClassNames' ;

describe( 'the wrap of a flex layout' , () =>
{
    const classes = wrap => getFlexClassNames( { wrap } ) ;

    test( 'is a word, or `true`' , () =>
    {
        expect( classes( true ) ).toBe( classes( 'wrap' ) ) ;
        expect( classes( 'wrap' ) ).toContain( 'flex-wrap' ) ;
        expect( classes( { md : 'nowrap' , xs : true } ) ).toContain( 'md:flex-nowrap' ) ;
        expect( classes( { md : 'nowrap' , xs : true } ) ).toContain( ' flex-wrap' ) ;
    } ) ;

    test( 'is left alone otherwise' , () =>
    {
        for ( const value of [ undefined , false , 'sometimes' ] )
        {
            expect( classes( value ) ).toBe( 'flex' ) ;
        }
    } ) ;
} ) ;
