import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import EntityLink from '../../src/components/links/EntityLink' ;

const render = props => renderToStaticMarkup( <EntityLink { ...props }><span>Ada Lovelace</span></EntityLink> ) ;

describe( 'EntityLink' , () =>
{
    test( 'without the right, the children alone' , () =>
    {
        expect( render( { href : '/authors/ada' } ) ).toBe( '<span>Ada Lovelace</span>' ) ;
        expect( render( { can : false , href : '/authors/ada' } ) ).toBe( '<span>Ada Lovelace</span>' ) ;
    } ) ;

    test( 'without an address, the children alone' , () =>
    {
        expect( render( { can : true } ) ).toBe( '<span>Ada Lovelace</span>' ) ;
    } ) ;

    test( 'with both, a link around them' , () =>
    {
        const html = render( { can : true , href : '/authors/ada' } ) ;

        expect( html ).toContain( '<a' ) ;
        expect( html ).toContain( 'href="/authors/ada"' ) ;
        expect( html ).toContain( '<span>Ada Lovelace</span>' ) ;
    } ) ;
} ) ;
