/**
 * Code block with copy button and optional toast notifications.
 *
 * The button is shown under the mouse, once it has the focus of the keyboard, and
 * always on a touch screen, above the code.
 *
 * @module components/typography/CodeBlock
 */

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter' ;

import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn           from '../../themes/helpers/cn' ;
import useClipboard , { SUCCESS as COPIED } from '../../hooks/useClipboard' ;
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

/** The block : `alert` says a message, when there is one to say. */
const Block =
({
    alert,
    bgColor,
    children,
    className,
    copyButtonProps,
    language,
    path = 'components.codeBlock',
    showCopyButton = true,
    showLineNumbers = false,
    style,
    successMessage,
    errorMessage,
    copyButtonText,
    copiedButtonText,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ state , copy ] = useClipboard
    ( {
        onError   : () => alert?.( errorMessage ?? labels.failure ?? 'Copy failed' , ERROR ) ,
        onSuccess : () => alert?.( successMessage ?? labels.success ?? 'Code copied!' , SUCCESS ) ,
        timeout   : 2000 ,
    } ) ;

    const copied = state === COPIED ;

    // The blank lines around the code go, and its first line keeps its indent.
    const code = String( children ?? '' ).trimEnd().replace( /^(?:[^\S\n]*\n)+/ , '' ) ;

    return (
        <div className="relative group">
            {
                showCopyButton && (
                    <button
                        { ...copyButtonProps }
                        onClick    = { () => code && copy( code ) }
                        className  = { cn( 'absolute top-2 right-2 btn btn-xs opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity z-10' , copyButtonProps?.className ) }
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
                { code }
            </SyntaxHighlighter>
        </div>
    ) ;
} ;

/** Its messages need the `ToastProvider` of the page. */
const BlockWithToast = ( { toastDelay , ...rest } ) =>
{
    const { alert } = useToast( { delay : toastDelay } ) ;

    return <Block { ...rest } alert={ alert } /> ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.bgColor] - Classes of a background, `bg-neutral` for example, in place of the one of the theme. The colours of the code stay those of `style`.
 * @param {string} props.children - Code content.
 * @param {string} [props.className] - Additional classes.
 * @param {Object} [props.copyButtonProps] - Attributes of the copy button : a `className` for one.
 * @param {string} props.language - Programming language.
 * @param {string} [props.path='components.codeBlock'] - i18n path the texts below are read from ; in English otherwise.
 * @param {boolean} [props.showCopyButton=true] - Show copy button.
 * @param {boolean} [props.showLineNumbers=false] - Show line numbers.
 * @param {Object} [props.style] - Syntax highlighting theme. The light one of `react-syntax-highlighter` by default.
 * @param {boolean} [props.showToast=false] - Show toast notifications on copy. The page needs a `ToastProvider` then.
 * @param {number} [props.toastDelay=4000] - Toast notification duration.
 * @param {string} [props.successMessage] - Success toast message.
 * @param {string} [props.errorMessage] - Error toast message.
 * @param {string} [props.copyButtonText] - Copy button text.
 * @param {string} [props.copiedButtonText] - Copied button text.
 * @returns {React.JSX.Element}
 */
const CodeBlock = ( { showToast = false , toastDelay = 4000 , ...rest } ) => showToast ? <BlockWithToast { ...rest } toastDelay={ toastDelay } /> : <Block { ...rest } /> ;

CodeBlock.displayName = 'CodeBlock' ;

export default CodeBlock ;
