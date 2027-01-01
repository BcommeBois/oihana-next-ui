import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import TextViewer   from '../../src/components/documents/TextViewer' ;
import CsvTable     from '../../src/components/documents/text/CsvTable' ;
import JsonText     from '../../src/components/documents/text/JsonText' ;
import MarkdownText from '../../src/components/documents/text/MarkdownText' ;

import textViewer from '../../src/@locale/components/textViewer' ;

import { withLocale } from '../support/locale' ;

const render = element => renderToStaticMarkup( withLocale( {} , element ) ) ;

const markdown = text => render( <MarkdownText text={ text } /> ) ;

describe( 'TextViewer' , () =>
{
    test( 'waiting for its file, named after it' , () =>
    {
        const html = render( <TextViewer source="/files/notes.md?v=2" /> ) ;

        expect( html ).toContain( 'aria-label="notes.md"' ) ;
        expect( html ).toContain( 'role="status"' ) ;
        expect( html ).toContain( 'aria-label="Download"' ) ;
    } ) ;

    test( 'without a file, and without its download button' , () =>
    {
        const html = render( <TextViewer showDownload={ false } /> ) ;

        expect( html ).not.toContain( 'role="status"' ) ;
        expect( html ).not.toContain( 'Download' ) ;
    } ) ;

    test( 'its size and its contrast are asked for' , () =>
    {
        const bar = props => render( <TextViewer source="/notes.md" { ...props } /> ) ;

        expect( bar() ).not.toContain( 'role="group"' ) ;
        expect( bar( { showTextSize : true } ) ).toContain( 'aria-label="Enlarge the text"' ) ;
        expect( bar( { showTextSize : true } ) ).not.toContain( 'More contrast' ) ;
        expect( bar( { showContrast : true } ) ).toContain( 'aria-label="More contrast"' ) ;
        expect( bar( { showContrast : true } ) ).not.toContain( 'Enlarge the text' ) ;
    } ) ;

    test( 'the same texts in both languages' , () =>
    {
        expect( Object.keys( textViewer.fr ) ).toEqual( Object.keys( textViewer.en ) ) ;
    } ) ;
} ) ;

describe( 'MarkdownText' , () =>
{
    test( 'is laid out' , () =>
    {
        const html = markdown( '# Title\n\n| a |\n| - |\n| 1 |\n\n`code`' ) ;

        expect( html ).toContain( '<h1' ) ;
        expect( html ).toContain( '<table' ) ;
        expect( html ).toContain( '<code' ) ;
    } ) ;

    test( 'its HTML is left out' , () =>
    {
        const html = markdown( '<script>alert( 1 )</script>\n\n<img src="https://a.test/x.png" onerror="alert( 1 )">\n\n<iframe src="https://a.test"></iframe>\n\na <b onclick="alert( 1 )">bold</b> word' ) ;

        expect( html ).not.toContain( '<script' ) ;
        expect( html ).not.toContain( '<img' ) ;
        expect( html ).not.toContain( '<iframe' ) ;
        expect( html ).not.toContain( 'onerror' ) ;
        expect( html ).not.toContain( 'onclick' ) ;
        expect( html ).toContain( 'a bold word' ) ;
    } ) ;

    test( 'an image is a link, never asked for' , () =>
    {
        const html = markdown( '![A photo](https://a.test/x.png)' ) ;

        expect( html ).not.toContain( '<img' ) ;
        expect( html ).not.toContain( 'preload' ) ;
        expect( html ).toContain( 'href="https://a.test/x.png"' ) ;
        expect( html ).toContain( 'A photo' ) ;
    } ) ;

    test( 'the links open elsewhere, those that lead nowhere are words' , () =>
    {
        expect( markdown( '[site](https://a.test)' ) ).toMatch( /<a [^>]*rel="noopener noreferrer" target="_blank"/ ) ;

        for ( const address of [ 'javascript:alert(1)' , './other.md' , '//a.test' , '#part' ] )
        {
            const html = markdown( `[words](${ address })` ) ;

            expect( html ).not.toContain( '<a ' ) ;
            expect( html ).toContain( 'words' ) ;
        }
    } ) ;

    test( 'a block of code keeps its text' , () =>
    {
        const html = markdown( '```\na < b\n  c\n```' ) ;

        expect( html ).toContain( '<pre' ) ;
        expect( html ).toContain( 'a &lt; b\n  c' ) ;
    } ) ;
} ) ;

describe( 'JsonText' , () =>
{
    test( 'in colours, and plain when it is long' , () =>
    {
        expect( render( <JsonText text={ '{ "a": 1 }' } /> ) ).toContain( 'class="token' ) ;
        expect( render( <JsonText text={ `"${ 'a'.repeat( 100_000 ) }"` } /> ) ).not.toContain( 'class="token' ) ;
    } ) ;
} ) ;

describe( 'CsvTable' , () =>
{
    test( 'the first line names the columns, the others are numbered, the short ones completed' , () =>
    {
        const html = render( <CsvTable rows={ [ [ 'a' , 'b' ] , [ '1' ] , [ '1' , '2' , '3' ] ] } /> ) ;

        expect( html.match( /<th /g ) ).toHaveLength( 4 ) ;
        expect( html.match( /<td/g ) ).toHaveLength( 8 ) ;
        expect( html ).toContain( '>Line<' ) ;
    } ) ;

    test( 'what is in a cell is a text' , () =>
    {
        expect( render( <CsvTable rows={ [ [ '<b>a</b>' ] ] } /> ) ).toContain( '&lt;b&gt;' ) ;
    } ) ;
} ) ;
