/**
 * Code block with copy button and optional toast notifications.
 *
 * The button is shown under the mouse, once it has the focus of the keyboard, and
 * always on a touch screen, above the code.
 *
 * @module components/typography/CodeBlock
 */

import { useState } from 'react' ;

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter' ;

import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn           from '../../themes/helpers/cn' ;
import useClipboard from '../../hooks/useClipboard' ;
import useToast , { ERROR, SUCCESS } from '../../contexts/toasts/useToast' ;

/** A theme writes its background in the page itself, on two elements : no class can change it. */
const withoutBackground = theme => Object.fromEntries( Object.entries( theme ?? prism ).map( ( [ key , rules ] ) =>
{
    if ( !/^(?:code|pre)\[class\*="language-"\]$/.test( key ) )
    {
        return [ key , rules ] ;
    }

    const { background , backgroundColor , ...others } = rules ;

    return [ key , others ] ;
} ) ) ;

/**
 * @param {Object} props
 * @param {string} [props.bgColor] - Classes of a background, `bg-neutral` for example, in place of the one of the theme. The colours of the code stay those of `style`.
 * @param {string} props.children - Code content.
 * @param {string} [props.className] - Additional classes.
 * @param {string} props.language - Programming language.
 * @param {string} [props.path='components.codeBlock'] - i18n path the texts below are read from ; in English otherwise.
 * @param {boolean} [props.showCopyButton=true] - Show copy button.
 * @param {boolean} [props.showLineNumbers=false] - Show line numbers.
 * @param {Object} [props.style] - Syntax highlighting theme. The light one of `react-syntax-highlighter` by default.
 * @param {boolean} [props.showToast=false] - Show toast notifications on copy.
 * @param {number} [props.toastDelay=4000] - Toast notification duration.
 * @param {string} [props.successMessage] - Success toast message.
 * @param {string} [props.errorMessage] - Error toast message.
 * @param {string} [props.copyButtonText] - Copy button text.
 * @param {string} [props.copiedButtonText] - Copied button text.
 * @returns {React.JSX.Element}
 */
const CodeBlock =
({
    bgColor,
    children,
    className,
    language,
    path = 'components.codeBlock',
    showCopyButton = true,
    showLineNumbers = false,
    style,
    showToast = false,
    toastDelay = 4000,
    successMessage,
    errorMessage,
    copyButtonText,
    copiedButtonText,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ copied, setCopied ] = useState( false ) ;
    const { alert } = useToast( { delay: toastDelay, show: showToast } ) ;
    const [ , copyToClipboard ] = useClipboard() ;

    const handleCopy = async () =>
    {
        const text = String( children ?? '' ).replace( /\n$/, '' ).trim() ;

        if ( !text ) return ;

        if ( showToast )
        {
            // Toast mode
            const result = await copyToClipboard( text ) ;

            if ( result === ERROR )
            {
                alert( errorMessage ?? labels.failure ?? 'Copy failed', ERROR ) ;
            }
            else if ( result === SUCCESS )
            {
                alert( successMessage ?? labels.success ?? 'Code copied!', SUCCESS ) ;
            }
        }
        else
        {
            // Plain mode, with a copied state
            await navigator.clipboard.writeText( text ) ;
            setCopied( true ) ;
            setTimeout( () => setCopied( false ), 2000 ) ;
        }
    } ;

    return (
        <div className="relative group">
            {
                showCopyButton && (
                    <button
                        onClick    = { handleCopy }
                        className  = "absolute top-2 right-2 btn btn-xs opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity z-10"
                        aria-label = { labels.copyCode ?? 'Copy code' }
                        type       = "button"
                    >
                        { copied ? ( copiedButtonText ?? labels.copied ?? '✓ Copied' ) : ( copyButtonText ?? labels.copy ?? '📋 Copy' ) }
                    </button>
                )
            }

            <SyntaxHighlighter
                language        = { language }
                style           = { bgColor ? withoutBackground( style ) : style }
                showLineNumbers = { showLineNumbers }
                className       = { cn( 'p-4! rounded-xl', showCopyButton && 'pointer-coarse:pt-12!', className, bgColor ) }
                customStyle     = {{
                    margin       : '1rem 0',
                    borderRadius : '0.75rem',
                    paddingTop   : showCopyButton ? '2.5rem' : '1rem',
                }}
            >
                { String( children ?? '' ).replace( /\n$/, '' ).trim() }
            </SyntaxHighlighter>
        </div>
    ) ;
} ;

CodeBlock.displayName = 'CodeBlock' ;

export default CodeBlock ;