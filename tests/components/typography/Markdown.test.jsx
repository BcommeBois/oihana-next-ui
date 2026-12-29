import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import raw from 'rehype-raw' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Markdown from '../../../src/components/typography/Markdown' ;

import { withLocale } from '../../support/locale' ;

const render = ( text , props ) => renderToStaticMarkup( withLocale( {} , <Markdown { ...props }>{ text }</Markdown> ) ) ;

describe( 'Markdown' , () =>
{
    test( 'lets nothing of the text run in the page' , () =>
    {
        const html = render(
        [
            'Hello' ,
            '<iframe srcdoc="<script>parent.hacked = 1</script>"></iframe>' ,
            '<script async src="https://example.com/a.js"></script>' ,
            '<style>body { display : none }</style>' ,
            '<form action="https://example.com"><input name="password"></form>' ,
            '<img alt="A" onerror="alert(1)" src="https://example.com/a.png">' ,
            '<a href="javascript:alert(1)">B</a>' ,
            '<p class="fixed" style="position:fixed">C</p>' ,
        ].join( '\n\n' ) ) ;

        expect( html ).toContain( 'Hello' ) ;
        expect( html ).toContain( 'src="https://example.com/a.png"' ) ;
        expect( html ).not.toMatch( /<iframe|<script|<style|<form|srcdoc|onerror|javascript:|position|fixed|display : none|hacked|name="password"/i ) ;
    } ) ;

    test( 'keeps the simple HTML and the Markdown' , () =>
    {
        const html = render( '# Title\n\n<details><summary>More</summary>Text</details>\n\nH<sub>2</sub>O and **bold**\n\n| a |\n| - |\n| 1 |\n\n- [x] done' ) ;

        for ( const part of [ '<h1' , '<details><summary>More</summary>' , '<sub>2</sub>' , '<strong>bold</strong>' , '<table' , 'type="checkbox"' ] )
        {
            expect( html ).toContain( part ) ;
        }

        // The language of a block is a class : the only one kept.
        expect( render( '```js\na\n```' , { components : { code : ( { className } ) => <code>{ className }</code> } } ) ).toContain( '<code>language-js</code>' ) ;
    } ) ;

    test( 'leaves the HTML as it is with the plugins of the host' , () =>
    {
        expect( render( '<p><iframe src="https://example.com"></iframe></p>' , { rehypePlugins : [ raw ] } ) ).toContain( '<iframe src="https://example.com"' ) ;
    } ) ;

    test( 'opens another site in a new tab, and a page of the site in the same one' , () =>
    {
        const html  = render( '[a](https://example.com) <a href="https://example.com/b" target="_self">b</a> [c](/home) [d](#top) [e](mailto:e@example.com)' ) ;
        const links = html.match( /<a [^>]*>/g ).map( link => [ link.match( /href="([^"]*)"/ )[ 1 ] , link.includes( 'target="_blank"' ) && link.includes( 'rel="noopener noreferrer"' ) , link.includes( 'target=' ) ] ) ;

        expect( links ).toEqual(
        [
            [ 'https://example.com'   , true  , true  ] ,
            [ 'https://example.com/b' , true  , true  ] ,
            [ '/home'                 , false , false ] ,
            [ '#top'                  , false , false ] ,
            [ 'mailto:e@example.com'  , false , false ] ,
        ] ) ;
    } ) ;

    test( 'gives `next/image` only the addresses it takes' , () =>
    {
        expect( render( '![A](photo.png) ![B](//example.com/b.png)' ) ).toContain( 'src="photo.png"' ) ;
        expect( render( '![C](/c.png)' ) ).toContain( '/_next/image' ) ;
    } ) ;
} ) ;
