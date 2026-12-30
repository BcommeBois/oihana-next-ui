import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import markdownToolbar from '../../../src/@locale/components/markdownToolbar' ;

import I18nTextAreaMarkdown from '../../../src/components/i18n/I18nTextAreaMarkdown' ;
import MarkdownToolbar      from '../../../src/components/inputs/markdown/MarkdownToolbar' ;
import TextAreaMarkdown     from '../../../src/components/inputs/TextAreaMarkdown' ;

import { withLocale } from '../../support/locale' ;

const render = ( props , Field = TextAreaMarkdown ) => renderToStaticMarkup( withLocale( { components : { markdownToolbar : markdownToolbar.fr } } , <Field showPreview={ false } { ...props } /> ) ) ;

const buttonsOf = html => html.match( /<button[^>]*>/g ) ?? [] ;

const namesOf = html => buttonsOf( html ).map( button => /aria-label="([^"]*)"/.exec( button )?.[ 1 ] ) ;

describe( 'The bar of the Markdown editor' , () =>
{
    test( 'is not there unless asked for' , () => expect( render() ).not.toContain( 'toolbar' ) ) ;

    test( 'has its buttons, and one stop for the Tab key' , () =>
    {
        const html = render( { label : 'A' , toolbar : true } ) ;

        expect( namesOf( html ) ).toEqual( [ 'Titre' , 'Gras' , 'Italique' , 'Liste' , 'Liste numérotée' , 'Tâches' , 'Citation' , 'Code' , 'Lien' ] ) ;
        expect( buttonsOf( html ).filter( button => button.includes( 'tabindex="0"' ) ) ).toHaveLength( 1 ) ;

        const id = /<textarea[^>]* id="([^"]*)"/.exec( html )[ 1 ] ;

        expect( html ).toContain( `aria-controls="${ id }"` ) ;
        expect( html ).toContain( `for="${ id }"` ) ;
    } ) ;

    test( 'names its keys where the field runs them' , () =>
    {
        const field = { current : null } ;

        expect( render( { toolbar : [ 'bold' ] } ) ).toContain( 'aria-keyshortcuts="Control+B"' ) ;
        expect( render( { field , tools : [ 'bold' ] } , MarkdownToolbar ) ).not.toContain( 'aria-keyshortcuts' ) ;
    } ) ;

    test( 'has the image with a way to send it, and the buttons chosen' , () =>
    {
        const uploadImage = async () => '/a.png' ;

        expect( namesOf( render( { toolbar : true , uploadImage } ) ) ).toContain( 'Image' ) ;
        expect( namesOf( render( { toolbar : [ 'bold' , '|' , 'image' , 'other' , { icon : 'i' , id : 'own' , label : 'Mine' } ] } ) ) ).toEqual( [ 'Gras' , 'Mine' ] ) ;
        expect( namesOf( render( { toolbar : [ 'bold' ] , value : { en : 'a' } } , I18nTextAreaMarkdown ) ) ).toContain( 'Gras' ) ;
    } ) ;

    test( 'goes with a header of yours, and is not drawn empty' , () =>
    {
        expect( render( { header : <b>Mine</b> , toolbar : [ 'bold' ] } ) ).toMatch( /<b>Mine<\/b><div[^>]*toolbar/ ) ;
        expect( render( { header : <b>Mine</b> } ) ).toContain( '<b>Mine</b>' ) ;
        expect( render( { toolbar : [] } ) ).not.toContain( 'toolbar' ) ;
    } ) ;

    test( 'its help is tied to the field' , () =>
    {
        const html = render( { helper : 'Help' } ) ;

        expect( html ).toContain( `id="${ /aria-describedby="([^"]*)"/.exec( html )[ 1 ] }">Help` ) ;
    } ) ;

    test( 'is off with the field' , () =>
    {
        for ( const props of [ { disabled : true } , { readOnly : true } ] )
        {
            expect( buttonsOf( render( { toolbar : [ 'bold' ] , ...props } ) ).every( button => button.includes( 'disabled=""' ) ) ).toBe( true ) ;
        }
    } ) ;
} ) ;
