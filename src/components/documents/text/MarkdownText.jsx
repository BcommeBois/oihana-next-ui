'use client' ;

import ReactMarkdown from 'react-markdown' ;
import gfm           from 'remark-gfm' ;

import alerts from '../../../helpers/markdown/remarkAlerts' ;

import getLinkClassName from '../../../themes/navigation/link' ;

import { blockquote , h1 , h2 , h3 , h4 , h5 , h6 , hr , li , ol , p , table , ul } from '../../typography/markdown/renderers' ;

import HighlightedCode from './HighlightedCode' ;

/**
 * The addresses that lead somewhere from here : the others are those of the
 * folder the file came from, which is not there.
 * @type {RegExp}
 */
const ABSOLUTE = /^(https?:|mailto:)/i ;

const LANGUAGE = /language-([\w-]+)/ ;

const link = ( { children , href } ) => ( ABSOLUTE.test( href ?? '' )
    ? <a className={ getLinkClassName( { color : 'primary' , hover : true } ) } href={ href } rel="noopener noreferrer" target="_blank">{ children }</a>
    : <span>{ children }</span>
) ;

/**
 * An image is said, never asked for : its server would know who reads the file,
 * and when.
 */
const image = ( { alt , src } ) => link( { children : alt || src , href : src } ) ;

const code = ( { children } ) => <code className="rounded bg-base-200 px-1.5 py-0.5 font-mono text-[0.9em]">{ children }</code> ;

const textOf = node => ( node?.children ?? [] ).map( child => child.value ?? textOf( child ) ).join( '' ) ;

/**
 * A block of code, read in the tree : its `code` has the language and the text.
 */
const pre = ( { node } ) =>
{
    const [ block ] = node.children ;

    const language = LANGUAGE.exec( [ block?.properties?.className ].flat().join( ' ' ) )?.[ 1 ] ;

    return (
        <div className="my-4 rounded-box bg-base-200 p-4">
            <HighlightedCode language={ language } text={ textOf( node ).replace( /\n$/ , '' ) } />
        </div>
    ) ;
} ;

const COMPONENTS = Object.freeze( { a : link , blockquote : blockquote( undefined , false ) , code , h1 , h2 , h3 , h4 , h5 , h6 , hr , img : image , li , ol , p , pre , table , ul } ) ;

const REMARK_PLUGINS = Object.freeze( [ gfm , alerts ] ) ;

/**
 * The Markdown of a file somebody sent, laid out. Nothing in it acts on the
 * page : its HTML is left out — the plain text shows it —, its images are links, and only the links that
 * lead to a site or to an address are links. For a text of your own, there is
 * {@link module:components/typography/Markdown}.
 *
 * @module components/documents/text/MarkdownText
 *
 * @param {Object} props
 * @param {string} props.text
 * @returns {React.JSX.Element}
 */
const MarkdownText = ( { text } ) => (
    <div className="mx-auto max-w-4xl p-4 wrap-anywhere sm:p-6 [&_li>p]:my-0!">
        <ReactMarkdown components={ COMPONENTS } remarkPlugins={ REMARK_PLUGINS } skipHtml>
            { text }
        </ReactMarkdown>
    </div>
) ;

MarkdownText.displayName = 'MarkdownText' ;

export default MarkdownText ;
