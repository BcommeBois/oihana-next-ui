import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Link from '../../../src/display/ui/navigation/Link' ;

describe( 'an item of the menu' , () =>
{
    test( 'is a link with a path' , () =>
    {
        expect( renderToStaticMarkup( <Link label="Photo" path="/photo" /> ) ).toMatch( /<a [^>]*href="\/photo"/ ) ;
    } ) ;

    test( 'is a button without one, so that the keyboard reaches it' , () =>
    {
        const html = renderToStaticMarkup( <Link label="Sign out" onAction={ () => {} } /> ) ;

        expect( html ).toMatch( /<button [^>]*type="button"[^>]*>Sign out<\/button>/ ) ;
        expect( html ).not.toContain( '<a' ) ;
    } ) ;
} ) ;
