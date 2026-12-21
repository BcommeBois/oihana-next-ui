import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import RemoveAction from '../../src/components/buttons/RemoveAction' ;

import removeLocale from '../../src/@locale/components/removeAction' ;

const locale = { getLocale : ( path , fallback ) => ( path === 'components.removeAction' ? removeLocale.fr : fallback ) } ;

const render = props => renderToStaticMarkup( <LocaleContext value={ locale }><RemoveAction portal={ false } { ...props } /></LocaleContext> ) ;

const button = html => html.slice( html.indexOf( '<button' ) , html.indexOf( '</button>' ) + 9 ) ;

describe( 'RemoveAction' , () =>
{
    test( 'a round button named by the default word' , () =>
    {
        const html = button( render( {} ) ) ;

        expect( html ).toContain( 'aria-label="Supprimer"' ) ;
        expect( html ).toContain( 'btn-circle' ) ;
        expect( html ).toContain( 'text-error/70' ) ;
    } ) ;

    test( 'the button with its word' , () =>
    {
        const html = button( render( { label : 'Delete the book' , showLabel : true } ) ) ;

        expect( html ).toContain( 'Delete the book' ) ;
        expect( html ).not.toContain( 'btn-circle' ) ;
    } ) ;

    test( 'a colour given replaces the error tint' , () =>
    {
        expect( button( render( { color : 'error' } ) ) ).not.toContain( 'text-error/70' ) ;
    } ) ;

    test( 'neither confirmation is drawn in the page, inside what holds the button' , () =>
    {
        expect( render( {} ) ).not.toContain( '<dialog' ) ;
        expect( render( { expected : 'Flatland' } ) ).not.toContain( '<dialog' ) ;
    } ) ;

    test( 'disabled' , () =>
    {
        expect( button( render( { disabled : true } ) ) ).toContain( 'disabled' ) ;
    } ) ;
} ) ;
