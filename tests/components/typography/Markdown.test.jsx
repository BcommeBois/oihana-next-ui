import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import raw from 'rehype-raw' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import markdown from '../../../src/@locale/components/markdown' ;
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

    test( 'leads from a footnote to its text, and back' , () =>
    {
        const notes = 'A[^1] and b[^été] and a again[^1].\n\n[^1]: One.\n[^été]: Two.' ;

        for ( const props of [ {} , { rehypePlugins : [ raw ] } ] )
        {
            // Two texts of a page, with the same notes.
            const html  = renderToStaticMarkup( withLocale( {} , <><Markdown { ...props }>{ notes }</Markdown><Markdown { ...props }>{ notes }</Markdown></> ) ) ;
            const links = [ ...html.matchAll( /href="#([^"]*)"/g ) ].map( ( [ , place ] ) => place ) ;

            expect( links ).toHaveLength( 12 ) ;
            expect( links.map( place => html.split( ` id="${ place }"` ).length - 1 ) ).toEqual( links.map( () => 1 ) ) ;
        }

        expect( render( notes , { remarkRehypeOptions : { footnoteLabel : 'Notes' } } ) ).toContain( '>Notes</h2>' ) ;
    } ) ;

    test( 'reads the texts of the footnotes in the locale' , () =>
    {
        const notes = 'A[^1] and again[^1].\n\n[^1]: One.' ;
        const html  = renderToStaticMarkup( withLocale( { components : { markdown : markdown.fr } } , <Markdown>{ notes }</Markdown> ) ) ;

        expect( html ).toContain( '>Notes</h2>' ) ;
        expect( html ).toContain( 'aria-label="Retour au renvoi 1"' ) ;
        expect( html ).toContain( 'aria-label="Retour au renvoi 1-2"' ) ;

        // Without a locale, in English.
        expect( renderToStaticMarkup( <Markdown>{ notes }</Markdown> ) ).toContain( '>Footnotes</h2>' ) ;
    } ) ;

    test( 'keeps the first number of a list, and one marker for a task' , () =>
    {
        expect( render( '3. c\n4. d' ) ).toContain( '<ol start="3"' ) ;
        expect( render( '1. a' ) ).not.toContain( 'start=' ) ;

        const items = render( '- [x] a\n- b' ).match( /<li [^>]*>/g ) ;

        expect( items.map( item => item.includes( 'list-none' ) ) ).toEqual( [ true , false ] ) ;
    } ) ;

    test( 'keeps the title and the size of an image' , () =>
    {
        const image = text => render( text ).match( /<img [^>]*>/ )[ 0 ] ;

        expect( image( '![A](https://example.com/a.png "Title")' ) ).toContain( 'title="Title"' ) ;
        expect( image( '![A](/a.png "Title")' ) ).toContain( 'title="Title"' ) ;
        expect( image( '<img src="https://example.com/a.png" width="40" height="20">' ) ).toContain( 'style="width:40px"' ) ;
        expect( image( '<img src="/a.png" width="50%">' ) ).toContain( 'width:50%' ) ;
        expect( image( '<img src="https://example.com/a.png" height="20">' ) ).toContain( 'style="height:20px;width:auto"' ) ;
        expect( image( '<img src="https://example.com/a.png" width="calc(1px)">' ) ).not.toContain( 'calc' ) ;
    } ) ;

    test( 'leaves nothing of a field, and keeps the tasks' , () =>
    {
        expect( render( '<form><input name="a"><input type="password"></form>' ) ).not.toContain( '<input' ) ;
        expect( render( '- [ ] a' ) ).toContain( 'type="checkbox"' ) ;
    } ) ;

    test( 'gives the code the colour asked for' , () =>
    {
        const html = render( '```js\na\n```' , { codeBgColor : 'bg-primary text-primary-content' , mockup : true } ) ;

        expect( html ).toContain( 'text-primary-content' ) ;
        expect( html ).not.toContain( 'text-base-content' ) ;
    } ) ;

    test( 'leads to a place of the text, and only there' , () =>
    {
        const html = render( '[a](#part) [b](#elsewhere)\n\n<h2 id="part">Part</h2>' ) ;

        expect( html ).toContain( 'href="#user-content-part"' ) ;
        expect( html ).toContain( '<h2 id="user-content-part"' ) ;
        expect( html ).toContain( 'href="#elsewhere"' ) ;
    } ) ;

    test( 'leads to a heading by its name' , () =>
    {
        const ids   = html => [ ...html.matchAll( /<h\d id="([^"]*)"/g ) ].map( ( [ , id ] ) => id ) ;
        const hrefs = html => [ ...html.matchAll( /href="#([^"]*)"/g ) ].map( ( [ , place ] ) => place ) ;

        const text = '[a](#été-2026) [b](#usage-1) [c](#own)\n\n# Été **2026**\n\n## Usage\n\n## Usage\n\n<h2 id="own">Usage</h2>' ;
        const html = render( text ) ;

        expect( ids( html ) ).toEqual( [ 'user-content-été-2026' , 'user-content-usage' , 'user-content-usage-1' , 'user-content-own' ] ) ;
        expect( hrefs( html ) ).toEqual( [ 'user-content-été-2026' , 'user-content-usage-1' , 'user-content-own' ] ) ;

        const other = render( text , { headingPrefix : 'b-' } ) ;

        expect( ids( other )[ 1 ] ).toBe( 'user-content-b-usage' ) ;
        expect( hrefs( other )[ 1 ] ).toBe( 'user-content-b-usage-1' ) ;
    } ) ;

    test( 'underlines a link that has the colour of the text' , () =>
    {
        const link = props => render( '[a](/home)' , props ).match( /<a [^>]*>/ )[ 0 ] ;

        expect( link() ).not.toContain( 'link-hover' ) ;
        expect( link( { linkColor : 'info' } ) ).toContain( 'link-hover' ) ;
        expect( link( { linkHover : true } ) ).toContain( 'link-hover' ) ;
        expect( link( { linkColor : 'info' , linkHover : false } ) ).not.toContain( 'link-hover' ) ;
    } ) ;

    test( 'keeps the title of a link' , () =>
    {
        expect( render( '[a](/home "The first page")' ) ).toContain( 'title="The first page"' ) ;
    } ) ;

    test( 'gives `next/image` only the addresses it takes' , () =>
    {
        expect( render( '![A](photo.png) ![B](//example.com/b.png)' ) ).toContain( 'src="photo.png"' ) ;
        expect( render( '![C](/c.png)' ) ).toContain( '/_next/image' ) ;
    } ) ;

    test( 'gives a link only what a link needs' , () =>
    {
        const html = render( '<a href="/a" accesskey="s" tabindex="5" title="T">A</a>' ) ;

        expect( html ).toContain( 'title="T"' ) ;
        expect( html ).not.toMatch( /accesskey|tabindex/i ) ;
        expect( render( '<a href="/a" onclick="go()" style="color:red">A</a>' , { rehypePlugins : [ raw ] } ) ).toMatch( /^(?!.*onclick).*style="color:red"/s ) ;
    } ) ;

    test( 'leads to an anchor, and to any element that has an `id`' , () =>
    {
        const html = render( '[a](#install) [b](#sizes)\n\n<a name="install"></a>\n\n<table id="sizes"><tr><td>1</td></tr></table>' ) ;

        expect( html ).toContain( 'href="#user-content-install"' ) ;
        expect( html ).toContain( 'name="user-content-install"' ) ;
        expect( html ).toContain( 'href="#user-content-sizes"' ) ;
        expect( html ).toContain( '<table id="user-content-sizes"' ) ;
    } ) ;

    test( 'has no `id` twice when two texts have footnotes' , () =>
    {
        const text = 'A[^1]\n\n[^1]: Note' ;
        const html = renderToStaticMarkup( withLocale( {} , <><Markdown>{ text }</Markdown><Markdown>{ text }</Markdown></> ) ) ;
        const ids  = [ ...html.matchAll( / id="([^"]+)"/g ) ].map( ( [ , id ] ) => id ) ;

        expect( ids ).toHaveLength( 6 ) ;
        expect( new Set( ids ).size ).toBe( 6 ) ;

        for ( const [ , id ] of html.matchAll( /aria-describedby="([^"]+)"/g ) )
        {
            expect( ids ).toContain( id ) ;
        }
    } ) ;

    test( 'leaves nothing of a list of choices, a long field or a button' , () =>
        expect( render( 'A<select><option>B</option></select><textarea>C</textarea><button>D</button>' ) ).toMatch( />\s*A\s*<\/p>/ ) ) ;

    test( 'takes a size in pixels, and a prefix that is nothing' , () =>
    {
        expect( render( '<img alt="" src="https://example.com/a.png" width="160px">' ) ).toContain( 'width:160px' ) ;
        expect( render( '# A' , { headingPrefix : null } ) ).toContain( 'id="user-content-a"' ) ;
    } ) ;
} ) ;
