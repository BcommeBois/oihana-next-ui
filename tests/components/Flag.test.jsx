import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Flag from '../../src/components/icons/Flag' ;

const render = props => renderToStaticMarkup( <Flag { ...props } /> ) ;

describe( 'Flag' , () =>
{
    test( 'a language is under the flag of its country' , () =>
    {
        expect( render( { lang : 'sv' } ) ).toBe( '<span aria-label="sv" class="fi fi-se" role="img"></span>' ) ;
        expect( render( { lang : 'en' , squared : true } ) ).toContain( 'class="fi fi-gb fis"' ) ;
    } ) ;

    test( 'a country is drawn as it is, and wins' , () =>
    {
        expect( render( { country : 'BR' } ) ).toContain( 'fi-br' ) ;
        expect( render( { country : 'se' , lang : 'fr' } ) ).toContain( 'fi-se' ) ;
    } ) ;

    test( 'a globe, still named, without a flag' , () =>
    {
        const html = render( { lang : 'eo' } ) ;

        expect( html ).toStartWith( '<svg' ) ;
        expect( html ).toContain( 'aria-label="eo"' ) ;
        expect( html ).not.toContain( 'fi-' ) ;
    } ) ;
} ) ;
