'use client' ;

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter' ;

import oneDark  from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark' ;
import oneLight from 'react-syntax-highlighter/dist/esm/styles/prism/one-light' ;

import useThemes from '../../../contexts/themes/useThemes' ;

import cn from '../../../themes/helpers/cn' ;

/**
 * Past this many characters, the colours take longer than the reading.
 * @type {number}
 */
const MAX_LENGTH = 100_000 ;

/**
 * The background and the size are those of what is around.
 * @type {Readonly<Object>}
 */
const BARE = Object.freeze( { background : 'none' , fontSize : 'inherit' , margin : 0 , padding : 0 , textShadow : 'none' } ) ;

/**
 * A code in colours, light or dark with the theme ; plain when it is too long.
 * Loaded by {@link module:components/documents/TextViewer} when a file asks for it.
 *
 * @module components/documents/text/HighlightedCode
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} [props.language] - A language of Prism ; plain without one.
 * @param {string} props.text
 * @param {boolean} [props.wrap=true]
 * @returns {React.JSX.Element}
 */
const HighlightedCode = ( { className , language , text , wrap = true } ) =>
{
    const { isDark } = useThemes() ;

    const classes = cn( 'font-mono text-sm' , wrap ? 'whitespace-pre-wrap wrap-anywhere' : 'whitespace-pre' , className ) ;

    if ( !language || text.length > MAX_LENGTH )
    {
        return <pre className={ classes }>{ text }</pre> ;
    }

    return (
        <SyntaxHighlighter
            className    = { classes }
            codeTagProps = { { style : { fontFamily : 'inherit' , whiteSpace : 'inherit' } } }
            customStyle  = { { ...BARE , whiteSpace : wrap ? 'pre-wrap' : 'pre' } }
            language     = { language }
            style        = { isDark ? oneDark : oneLight }
        >
            { text }
        </SyntaxHighlighter>
    ) ;
} ;

HighlightedCode.displayName = 'HighlightedCode' ;

export default HighlightedCode ;
