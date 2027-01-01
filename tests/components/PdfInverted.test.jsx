import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import PdfViewerContext , { INVERTED_PAGE } from '../../src/components/documents/context' ;
import PdfPage       from '../../src/components/documents/PdfPage' ;
import PdfThumbnails from '../../src/components/documents/PdfThumbnails' ;
import PdfToolbar    from '../../src/components/documents/PdfToolbar' ;
import PdfViewer     from '../../src/components/documents/PdfViewer' ;

import document from '../../src/@locale/components/document' ;

import { withLocale } from '../support/locale' ;

const nothing = () => {} ;

const viewer = { engine : { Thumbnail : nothing } , goTo : nothing , inverted : false , labels : document.en , page : 1 , pages : 2 , pdf : {} , rotation : 0 , sizes : [ { height : 842 , width : 595 } , { height : 842 , width : 595 } ] , toggleInverted : nothing , zoom : 1 } ;

const draw = ( element , state = {} ) => renderToStaticMarkup( withLocale( {} , <PdfViewerContext value={ { ...viewer , ...state } }>{ element }</PdfViewerContext> ) ) ;

const button = /<button(?=[^>]*aria-label="Inverted colours")[^>]*>/ ;

const count = ( html , name ) => html.split( /["\s]/ ).filter( word => word === name ).length ;

describe( 'the inverted colours of a PDF' , () =>
{
    test( 'the button is asked for' , () =>
    {
        expect( draw( <PdfToolbar /> ) ).not.toMatch( button ) ;
        expect( draw( <PdfToolbar showInvert /> ) ).toMatch( button ) ;
        expect( draw( <PdfToolbar showInvert showRotate={ false } showSearch={ false } showThumbnails={ false } /> ) ).toMatch( button ) ;
    } ) ;

    test( 'it says whether they are, and waits for the document' , () =>
    {
        const tag = state => draw( <PdfToolbar showInvert /> , state ).match( button )[ 0 ] ;

        expect( tag() ).toContain( 'aria-pressed="false"' ) ;
        expect( tag( { inverted : true } ) ).toContain( 'aria-pressed="true"' ) ;
        expect( tag() ).not.toMatch( /\sdisabled/ ) ;
        expect( tag( { pages : 0 } ) ).toMatch( /\sdisabled/ ) ;
    } ) ;

    test( 'the viewer hands the button to its bar' , () =>
    {
        const render = props => renderToStaticMarkup( withLocale( {} , <PdfViewer source="/a.pdf" { ...props } /> ) ) ;

        expect( render() ).not.toMatch( button ) ;
        expect( render( { toolbarProps : { showInvert : true } } ) ).toMatch( button ) ;
    } ) ;

    test( 'every thumbnail follows, its number does not' , () =>
    {
        expect( count( draw( <PdfThumbnails /> ) , 'invert' ) ).toBe( 0 ) ;

        const html = draw( <PdfThumbnails /> , { inverted : true } ) ;

        expect( count( html , 'invert' ) ).toBe( 2 ) ;
        expect( html ).toMatch( /<span class="[^"]*\binvert\b[^"]*" style="[^"]*"><\/span>/ ) ;
    } ) ;

    test( 'a page is inverted whole, without the glow of its shadow' , () =>
    {
        const page = props => renderToStaticMarkup( <PdfPage Page={ nothing } height={ 842 } pageNumber={ 1 } width={ 595 } { ...props } /> ) ;

        expect( page() ).toContain( 'class="relative shrink-0 bg-white shadow-md"' ) ;

        const html = page( { inverted : true } ) ;

        expect( count( html , 'shadow-md' ) ).toBe( 0 ) ;

        for ( const name of INVERTED_PAGE.split( ' ' ) )
        {
            expect( count( html , name ) ).toBe( 1 ) ;
        }
    } ) ;

    test( 'its name is in both languages' , () =>
    {
        expect( document.fr.invert ).toBe( 'Couleurs inversées' ) ;
        expect( Object.keys( document.fr ) ).toEqual( Object.keys( document.en ) ) ;
    } ) ;
} ) ;
