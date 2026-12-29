import { describe , expect , test } from 'bun:test' ;

import headingSlug from '../../../src/helpers/markdown/headingSlug' ;

describe( 'headingSlug' , () =>
{
    test( 'names a heading as GitHub does' , () =>
    {
        const slugs =
        {
            'Publishing credentials' : 'publishing-credentials' ,
            'Éviter les pièges'      : 'éviter-les-pièges' ,
            'What’s new, in 2.0 ?'   : 'whats-new-in-20-' ,
            'A  b — c'               : 'a--b--c' ,
            '`useFoo( x )` & Co'     : 'usefoo-x---co' ,
            'snake_case-kebab'       : 'snake_case-kebab' ,
            '日本語 ガイド'             : '日本語-ガイド' ,
            '!?'                     : '' ,
        } ;

        for ( const [ text , slug ] of Object.entries( slugs ) )
        {
            expect( headingSlug( text ) ).toBe( slug ) ;
        }

        expect( headingSlug( 'Surface en m²' ) ).toBe( 'surface-en-m' ) ;
        expect( headingSlug( null ) ).toBe( '' ) ;
    } ) ;

    test( 'gives another name when it is taken' , () =>
    {
        const taken = [ 'usage' , 'usage-1' ] ;

        expect( headingSlug( 'Usage' , name => taken.includes( name ) ) ).toBe( 'usage-2' ) ;
        expect( headingSlug( '!' , () => true ) ).toBe( '' ) ;
    } ) ;
} ) ;
