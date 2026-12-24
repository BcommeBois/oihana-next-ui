import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import codeBlock from '../../src/@locale/components/codeBlock' ;

import CodeBlock       from '../../src/components/typography/CodeBlock' ;
import MockupCodeBlock from '../../src/components/typography/markdown/MockupCodeBlock' ;
import ToastProvider   from '../../src/contexts/toasts/provider' ;

import { withLocale } from '../support/locale' ;

const button = ( element , locale = {} ) =>
{
    const html = renderToStaticMarkup( withLocale( { components : { codeBlock : locale } } , <ToastProvider>{ element }</ToastProvider> ) ) ;

    return html.match( /<button[\s\S]*?<\/button>/ )[ 0 ] ;
} ;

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
} ) ;
