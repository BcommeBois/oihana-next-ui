import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ConfigContext from '../../src/contexts/config/context' ;
import Navbar        from '../../src/display/ui/Navbar' ;

import { withLocale } from '../support/locale' ;

const NONE = { fullscreen : false , lang : false , theme : false } ;

const render = props => renderToStaticMarkup( withLocale( { title : 'A long name' } , <ConfigContext value={ { config : {} } }><Navbar controls={ NONE } right={ <i /> } { ...props } /></ConfigContext> ) ) ;

describe( 'Navbar' , () =>
{
    test( 'without a middle, the controls take what they need and the title has the rest' , () =>
    {
        const html = render() ;

        expect( html ).toMatch( /navbar-start[^"]*w-auto flex-1/ ) ;
        expect( html ).toMatch( /navbar-end[^"]*w-auto shrink-0/ ) ;
    } ) ;

    test( 'with one, the two sides stay equal' , () =>
    {
        expect( render( { center : <b /> } ) ).not.toContain( 'w-auto' ) ;
    } ) ;

    test( 'the title leaves from a width, link included' , () =>
    {
        expect( render() ).not.toContain( ':hidden' ) ;
        expect( render( { hideTitleFrom : 'md' } ) ).toMatch( /<a class="[^"]*md:hidden" href="\/">/ ) ;
    } ) ;
} ) ;
