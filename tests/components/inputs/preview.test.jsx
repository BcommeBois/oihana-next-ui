import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import input from '../../../src/@locale/components/input' ;

import TextAreaCode     from '../../../src/components/inputs/TextAreaCode' ;
import TextAreaMarkdown from '../../../src/components/inputs/TextAreaMarkdown' ;
import ToastProvider    from '../../../src/contexts/toasts/provider' ;

import { withLocale } from '../../support/locale' ;

/** What is read on the page, without the tags. */
const words = ( element , locale = {} ) =>
    renderToStaticMarkup( withLocale( { components : { input : locale } } , <ToastProvider>{ element }</ToastProvider> ) ).replace( /<[^>]*>/g , '' ) ;

describe( 'The preview of an editor' , () =>
{
    test( 'of code : its title, and what it shows when empty' , () =>
    {
        const editor = <TextAreaCode label="Code" showPreview /> ;

        expect( words( editor , input.fr ) ).toContain( 'Aperçu' ) ;
        expect( words( editor , input.fr ) ).toContain( '// Vide' ) ;
        expect( words( editor ) ).toContain( 'Preview' ) ;
        expect( words( editor ) ).toContain( '// Empty' ) ;
    } ) ;

    test( 'of Markdown, beside the editor or in a tab' , () =>
    {
        expect( words( <TextAreaMarkdown label="Text" /> , input.fr ) ).toMatch( /Aperçu.*Rien à afficher/s ) ;
        expect( words( <TextAreaMarkdown label="Text" /> ) ).toMatch( /Preview.*Nothing to preview/s ) ;

        const tabs = words( <TextAreaMarkdown previewPosition="tab" /> , input.fr ) ;

        expect( tabs ).toContain( 'Écrire' ) ;
        expect( tabs ).toContain( 'Aperçu' ) ;
        expect( words( <TextAreaMarkdown previewPosition="tab" /> ) ).toContain( 'Write' ) ;
    } ) ;
} ) ;
