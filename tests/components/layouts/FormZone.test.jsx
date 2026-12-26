import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FormZone from '../../../src/components/layouts/FormZone' ;

const FIELDS = 'flex-col gap-4' ;

const render = node => renderToStaticMarkup( node ) ;

describe( 'FormZone' , () =>
{
    test( 'is a group named by its title' , () =>
    {
        const html = render( <FormZone title="Reminders"><input /></FormZone> ) ;

        const id = html.match( /<h3[^>]* id="([^"]*)">Reminders<\/h3>/ )[ 1 ] ;

        expect( html ).toContain( 'role="group"' ) ;
        expect( html ).toContain( `aria-labelledby="${ id }"` ) ;
        expect( html ).toContain( FIELDS ) ;
        expect( html ).toContain( 'border-b' ) ;
    } ) ;

    test( 'draws no empty frame when every field is hidden' , () =>
    {
        const open = false ;

        for ( const node of [ <FormZone key="a" title="T" /> , <FormZone key="b" title="T">{ open && <i /> }{ open && <b /> }</FormZone> ] )
        {
            expect( render( node ) ).not.toContain( FIELDS ) ;
            expect( render( node ) ).not.toContain( 'border-b ' ) ;
        }

        expect( render( <FormZone title="T">{ open && <i /> }<b /></FormZone> ) ).toContain( FIELDS ) ;
    } ) ;

    test( 'takes a detail, an end, an icon and a level of heading' , () =>
    {
        const html = render( <FormZone detail={ 3 } icon={ props => <svg data-glyph { ...props } /> } title="Tags" titleAs="h2" titleEnd={ <button type="button">Add</button> } /> ) ;

        expect( html ).toContain( '>3</span>' ) ;
        expect( html ).toContain( 'data-glyph' ) ;
        expect( html ).toContain( '<h2' ) ;
        expect( html ).toContain( '>Add</button>' ) ;
    } ) ;
} ) ;
