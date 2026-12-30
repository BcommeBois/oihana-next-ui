import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import raw      from 'rehype-raw' ;
import sanitize from 'rehype-sanitize' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import markdown from '../../../src/@locale/components/markdown' ;
import Markdown from '../../../src/components/typography/Markdown' ;

import TextAreaMarkdown from '../../../src/components/inputs/TextAreaMarkdown' ;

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

    test( 'changes the drawings it is given, and no other' , () =>
    {
        const text = '# T\n\n[a](/home) <a href="javascript:go()" onclick="go()" class="x">b</a>\n\n- c' ;

        const Mine = ( { children , node , ...props } ) => <em { ...props }>{ children }</em> ;

        const html = render( text , { components : { a : Mine , h1 : undefined } } ) ;

        expect( html ).toContain( '<em href="/home">a</em>' ) ;
        expect( html ).toMatch( /<em( class="")?>b<\/em>/ ) ;
        expect( html ).toContain( '<h1 id="user-content-t" class="text-4xl' ) ;
        expect( html ).toContain( 'class="list-disc' ) ;

        const editor = renderToStaticMarkup( withLocale( {} , <TextAreaMarkdown defaultValue={ text } markdownProps={ { components : { a : Mine } } } /> ) ) ;

        expect( editor ).toContain( '<em href="/home">a</em>' ) ;
        expect( editor ).toContain( 'class="list-disc' ) ;
    } ) ;

    test( 'draws the alerts of GitHub' , () =>
    {
        const words = ( text , locale ) => renderToStaticMarkup( withLocale( { components : { markdown : locale } } , <Markdown>{ text }</Markdown> ) ) ;

        const html = words( '> [!NOTE]\n> One **two**\n>\n> - three' , markdown.fr ) ;

        expect( html ).toContain( 'border-s-info' ) ;
        expect( html ).toContain( '>Note</span>' ) ;
        expect( html ).toContain( 'One <strong>two</strong>' ) ;
        expect( html ).not.toMatch( /blockquote|\[!/ ) ;

        expect( words( '> [!warning]\n> a' , markdown.fr ) ).toContain( '>Attention</span>' ) ;
        expect( words( '> [!TIP] Good <b>to</b>\n> a' ) ).toMatch( />Tip<[\s\S]*Good <b>to<\/b>/ ) ;
        expect( words( '> [!TIP] Good to know\n> a' ) ).toContain( '>Good to know</span>' ) ;
        expect( words( '> [!TIP] Good to know' ) ).toContain( '>Good to know</span>' ) ;
        expect( words( '> [!TIP] Good **to** know' ) ).toMatch( />Tip<[\s\S]*Good <strong>to<\/strong> know/ ) ;
        expect( words( '> [!TIP] [Here](/a)\n> b' ) ).toMatch( />Tip<[\s\S]*href="\/a"/ ) ;
        expect( words( '> [!OTHER]\n> a' ) ).toContain( '[!OTHER]' ) ;
        expect( words( '> a [!NOTE]\n> b' ) ).toContain( '<blockquote' ) ;
        expect( words( '<blockquote data-alert="other">a</blockquote>' ) ).toContain( '<blockquote' ) ;
    } ) ;

    test( 'shows a block of code without a language as the others' , () =>
    {
        expect( render( '```\n  a\nb\n```' ) ).toContain( '<pre' ) ;
        expect( render( '```\n  a\nb\n```' ).replace( /<[^>]*>/g , '' ) ).toContain( '  a\nb' ) ;
        expect( render( '```\na\n```' , { mockup : true } ) ).toContain( 'mockup-code' ) ;
        expect( render( 'a `b` c <code>d<b>e</b></code>' ) ).not.toContain( '<pre' ) ;
    } ) ;

    test( 'has a key, and a highlighted text' , () =>
    {
        expect( render( '<kbd>Esc</kbd> <mark>new</mark>' ) ).toMatch( /<kbd class="kbd[^>]*>Esc<\/kbd> <mark class="[^"]*">new<\/mark>/ ) ;
    } ) ;

    test( 'writes the title of an image under it, once' , () =>
    {
        const text = '![A](/a.png "Title")\n\nText ![B](/b.png "Other")\n\n[![C](/c.png "Third")](/c)' ;
        const html = render( text , { imageCaptions : true } ) ;

        expect( html.match( /<figcaption[^>]*>[^<]*/g ).map( part => part.replace( /<[^>]*>/ , '' ) ) ).toEqual( [ 'Title' , 'Third' ] ) ;
        expect( html ).not.toContain( 'title="Title"' ) ;
        expect( html ).toContain( 'title="Other"' ) ;
        expect( html ).not.toContain( '<p' + ' class="my-4 leading-relaxed"><figure' ) ;
        expect( render( text ) ).not.toContain( '<figure' ) ;
    } ) ;

    test( 'opens an image, but not the one of a link' , () =>
    {
        const html = render( '![A](/a.png) [![B](/b.png)](/b) ![](/c.png) <img src="/d.png" alt="D" width="50%">' , { imageZoom : true } ) ;

        expect( html.match( /aria-label="[^"]*"/g ) ).toEqual( [ 'aria-label="Enlarge: A"' , 'aria-label="Enlarge the image"' , 'aria-label="Enlarge: D"' ] ) ;
        expect( html ).toContain( 'style="width:50%"' ) ;
    } ) ;

    test( 'has the address of a heading, that is not in its name' , () =>
    {
        const html = render( '# One\n\n## Two' , { headingLinks : true } ) ;

        expect( html.match( /<button/g ) ).toHaveLength( 2 ) ;
        const name = /<h1 aria-labelledby="([^" ]+)"/.exec( html )[ 1 ] ;

        expect( html ).toContain( `<span id="${ name }">One</span>` ) ;
        expect( render( '# One' ) ).not.toContain( '<button' ) ;
    } ) ;
} ) ;

describe( 'Markdown, at the edges' , () =>
{
    test( 'an alert with the line ends of Windows, and one written to be read' , () =>
    {
        expect( render( '> [!NOTE]\r\n> Hello' ) ).toContain( 'border-s-info' ) ;
        expect( render( '> [!NOTE] Mine\r\n> Hello' ) ).toContain( '>Mine</span>' ) ;
        expect( render( '> \\[!NOTE] keep' ) ).toMatch( /<blockquote[\s\S]*\[!NOTE\] keep/ ) ;
    } ) ;

    test( 'loses no word with a cleaning that is not ours' , () =>
    {
        expect( render( '> [!WARNING] The oven is hot' , { rehypePlugins : [ raw , sanitize ] } ) ).toContain( 'The oven is hot' ) ;
        expect( render( '<blockquote data-alert="constructor">a</blockquote>' , { rehypePlugins : [ raw ] } ) ).toContain( 'border-s-info' ) ;
    } ) ;

    test( 'a code in a sentence is never a block' , () =>
    {
        expect( render( '<p>See <code>a\nb</code> and <code class="language-js">c</code></p>' ) ).not.toContain( '<pre' ) ;
        expect( render( '<pre><code>a <b>b</b>\nc</code></pre>' ).replace( /<[^>]*>/g , '' ) ).toContain( 'a b\nc' ) ;
        expect( render( '```c++\nint a = 1 ;\n```' ).match( /<span/g ).length ).toBeGreaterThan( 3 ) ;
        expect( render( '```js\na\n```' , { copyButtonProps : { className : 'btn-primary' , 'data-a' : 'b' } } ) ).toMatch( /<button class="[^"]*btn-primary" data-a="b"/ ) ;
    } ) ;

    test( 'what is said of a copy is out of the heading' , () =>
    {
        const html = render( '# One\n\nA[^1]\n\n[^1]: b' , { headingLinks : true } ) ;

        expect( /<h1[\s\S]*?<\/h1>/.exec( html )[ 0 ].replace( /<[^>]*>/g , '' ) ).toBe( 'One' ) ;
        expect( html ).toMatch( /<\/h1><span class="sr-only" role="status">/ ) ;
        expect( /<h2[\s\S]*?<\/h2>/.exec( html )[ 0 ] ).not.toContain( '<button' ) ;
    } ) ;

    test( 'images : a size, no address, a `picture`' , () =>
    {
        expect( render( '<img src="/a.png" width="50%" title="T">' , { imageCaptions : true } ) ).toMatch( /<figure[^>]*><img[\s\S]*<figcaption[^>]*>T</ ) ;
        expect( render( '![A](data:image/png;base64,AA "T")' , { imageCaptions : true } ) ).not.toContain( '<figure' ) ;
        expect( render( '<picture><source srcset="/b.png"><img src="/a.png" alt="A"></picture>' , { imageZoom : true } ) ).not.toContain( '<button' ) ;
    } ) ;

    test( 'keys pressed together are not a key in a key' , () => expect( render( '<kbd><kbd>Ctrl</kbd>+<kbd>K</kbd></kbd>' ) ).toMatch( /<kbd><kbd class[^>]*>Ctrl<\/kbd>\+<kbd class[^>]*>K<\/kbd><\/kbd>/ ) ) ;
} ) ;

describe( 'Markdown, with the plugins of an application' , () =>
{
    const own = { rehypePlugins : [ raw ] } ;

    test( 'keeps the colours a plugin has put in a code' , () =>
    {
        expect( render( '<pre><code><span style="color:red">a</span></code></pre>' , own ) ).toMatch( /<pre><code class="font-mono"><span style="color:red">a<\/span><\/code><\/pre>/ ) ;
    } ) ;

    test( 'keeps the classes and the styles of a figure, a key and a highlighted text' , () =>
    {
        expect( render( '<figure class="mine" style="float:right"><figcaption class="c">a</figcaption></figure> <kbd class="k">b</kbd> <mark class="m">c</mark>' , own ) ).toMatch( /mine" style="float:right"[\s\S]* c"[\s\S]* k"[\s\S]* m"/ ) ;
    } ) ;

    test( 'has no caption without its image' , () =>
    {
        expect( render( '![A](data:image/png;base64,AA "T")' , { ...own , imageCaptions : true } ) ).not.toContain( '<figure' ) ;
        expect( render( '<img src="/a.png" title="T">\nSome text' , { imageCaptions : true } ) ).not.toContain( '<figure' ) ;
    } ) ;

    test( 'draws two codes of one block in its line' , () => expect( render( '<pre>Run <code>a</code> then <code>b</code></pre>' ) ).not.toContain( '<button' ) ) ;
} ) ;
