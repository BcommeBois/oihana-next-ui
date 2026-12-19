import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import InputCopy from '../../src/components/inputs/InputCopy' ;

import copyLocale from '../../src/@locale/components/buttons/copy' ;

const locale = { getLocale : ( path , fallback ) => ( path === 'components.buttons.copy' ? copyLocale.fr : fallback ) } ;

const render = props => renderToStaticMarkup( <LocaleContext value={ locale }><InputCopy label="Link" { ...props } /></LocaleContext> ) ;

const button = html => html.slice( html.indexOf( '<button' ) , html.indexOf( '</button>' ) ) ;

describe( 'InputCopy' , () =>
{
    test( 'a read-only field that shows the value' , () =>
    {
        const html = render( { value : 'https://example.com/s/7f3a' } ) ;

        expect( html ).toContain( 'readOnly=""' ) ;
        expect( html ).toContain( 'value="https://example.com/s/7f3a"' ) ;
    } ) ;

    test( 'the button carries its word, or the icon alone' , () =>
    {
        expect( button( render( { value : 'x' } ) ) ).toContain( 'Copier' ) ;
        expect( button( render( { showLabel : false , value : 'x' } ) ) ).toContain( 'aria-label="Copier"' ) ;
    } ) ;

    test( 'the button is disabled with nothing to copy' , () =>
    {
        expect( button( render( { value : '' } ) ) ).toContain( 'disabled' ) ;
        expect( button( render( {} ) ) ).toContain( 'disabled' ) ;
        expect( button( render( { value : 'x' } ) ) ).not.toContain( 'disabled' ) ;
    } ) ;

    test( 'a number is shown as text' , () =>
    {
        expect( render( { value : 42 } ) ).toContain( 'value="42"' ) ;
    } ) ;
} ) ;
