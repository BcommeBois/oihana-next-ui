import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism' ;

import codeBlock from '../../src/@locale/components/codeBlock' ;

import Markdown        from '../../src/components/typography/Markdown' ;
import CodeBlock       from '../../src/components/typography/CodeBlock' ;
import MockupCodeBlock from '../../src/components/typography/markdown/MockupCodeBlock' ;
import ToastProvider   from '../../src/contexts/toasts/provider' ;

import { withLocale } from '../support/locale' ;

const button = ( element , locale = {} ) =>
{
    const html = renderToStaticMarkup( withLocale( { components : { codeBlock : locale } } , <ToastProvider>{ element }</ToastProvider> ) ) ;

    return html.match( /<button[\s\S]*?<\/button>/ )[ 0 ] ;
} ;

const render = element => renderToStaticMarkup( withLocale( {} , <ToastProvider>{ element }</ToastProvider> ) ) ;

describe( 'The background of a code block' , () =>
{
    test( 'is the one of the theme, or the one asked for' , () =>
    {
        const theme = render( <CodeBlock language="js" style={ oneDark }>const x = 1 ;</CodeBlock> ) ;
        const asked = render( <CodeBlock bgColor="bg-neutral" language="js" style={ oneDark }>const x = 1 ;</CodeBlock> ) ;

        expect( theme.match( /background:/g ) ).toHaveLength( 2 ) ;
        expect( asked ).not.toContain( 'background:' ) ;
        expect( asked ).toContain( 'bg-neutral' ) ;

        // The colours of the code stay.
        expect( asked.match( /color:hsl/g ).length ).toBe( theme.match( /color:hsl/g ).length ) ;
    } ) ;

    test( 'comes from `codeBgColor` of a Markdown, with a message or not' , () =>
    {
        for ( const showToast of [ false , true ] )
        {
            const html = render( <Markdown codeBgColor="bg-neutral" codeClassName="border" showToast={ showToast }>{ '```js\na\n```' }</Markdown> ) ;

            expect( html ).not.toContain( 'background:' ) ;
            expect( html ).toMatch( /class="[^"]*border[^"]*bg-neutral/ ) ;
        }
    } ) ;
} ) ;

describe( 'The lines of a code block in a frame' , () =>
{
    test( 'keep the blank ones inside, and the indentation' , () =>
    {
        const lines = code => [ ...render( <MockupCodeBlock>{ code }</MockupCodeBlock> ).matchAll( /<code>([^<]*)<\/code>/g ) ].map( ( [ , line ] ) => line ) ;

        expect( lines( '\n  \n  a\n\n    b\n\n' ) ).toEqual( [ '  a' , '' , '    b' ] ) ;
        expect( lines( 'a' ) ).toEqual( [ 'a' ] ) ;
    } ) ;
} ) ;

describe( 'The copy button of a code block' , () =>
{
    test( 'speaks the language of the page, English without texts' , () =>
    {
        const code = <CodeBlock language="js" style={ {} }>const x = 1 ;</CodeBlock> ;

        expect( button( code , codeBlock.fr ) ).toContain( 'aria-label="Copier le code"' ) ;
        expect( button( code , codeBlock.fr ) ).toContain( '📋 Copier<' ) ;
        expect( button( code ) ).toContain( 'aria-label="Copy code"' ) ;
        expect( button( code ) ).toContain( '📋 Copy<' ) ;
    } ) ;

    test( 'can be seen without a mouse' , () =>
    {
        for ( const block of [ <CodeBlock key="code" language="js" style={ {} }>x</CodeBlock> , <MockupCodeBlock key="mockup">x</MockupCodeBlock> ] )
        {
            expect( button( block ) ).toContain( 'focus-visible:opacity-100' ) ;
            expect( button( block ) ).toContain( 'pointer-coarse:opacity-100' ) ;
        }
    } ) ;

    test( 'the text of the host wins' , () =>
    {
        expect( button( <CodeBlock copyButtonText="Take" language="js" style={ {} }>x</CodeBlock> , codeBlock.fr ) ).toContain( '>Take<' ) ;
    } ) ;

    test( 'the one of a terminal frame has its name too' , () =>
    {
        expect( button( <MockupCodeBlock>x</MockupCodeBlock> , codeBlock.fr ) ).toContain( 'aria-label="Copier le code"' ) ;
        expect( button( <MockupCodeBlock>x</MockupCodeBlock> ) ).toContain( 'aria-label="Copy code"' ) ;
    } ) ;

    test( 'is the one asked for without a theme too' , () =>
    {
        const html = render( <CodeBlock bgColor="bg-neutral" language="js">const x = 1 ;</CodeBlock> ) ;

        expect( html.match( /<pre[^>]*>/ )[ 0 ] ).not.toContain( 'background' ) ;
        expect( html ).toMatch( /<span class="token" style="color:#07a">const</ ) ;
    } ) ;

    test( 'an empty block is empty' , () =>
    {
        for ( const mockup of [ false , true ] )
        {
            expect( render( <Markdown mockup={ mockup }>{ '```js\n```' }</Markdown> ) ).not.toContain( 'undefined' ) ;
        }
    } ) ;

    test( 'a very long run of spaces does not hold the page' , () =>
    {
        const start = performance.now() ;

        render( <MockupCodeBlock>{ `a${ ' '.repeat( 100_000 ) }b` }</MockupCodeBlock> ) ;

        expect( performance.now() - start ).toBeLessThan( 1000 ) ;
    } ) ;
} ) ;
