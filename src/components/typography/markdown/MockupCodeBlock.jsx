/**
 * DaisyUI mockup-code block component.
 *
 * @module components/typography/markdown/MockupCodeBlock
 */

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import useToast , { ERROR , SUCCESS } from '../../../contexts/toasts/useToast' ;

import useClipboard , { SUCCESS as COPIED } from '../../../hooks/useClipboard' ;

import cn from '../../../themes/helpers/cn' ;

/** The block : `alert` says a message, when there is one to say. */
const Block =
({
    alert ,
    children ,
    className ,
    copyButtonProps ,
    path = 'components.codeBlock' ,
    showCopyButton = true ,
    showLineNumbers = true ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ state , copy ] = useClipboard
    ( {
        onError   : () => alert?.( labels.failure ?? 'Copy failed' , ERROR ) ,
        onSuccess : () => alert?.( labels.success ?? 'Code copied!' , SUCCESS ) ,
        timeout   : 2000 ,
    } ) ;

    // The blank lines around the code go, those inside stay.
    const lines = String( children ?? '' ).trimEnd().replace( /^(?:[^\S\n]*\n)+/ , '' ).split( '\n' ) ;

    return (
        <div className={ cn( 'mockup-code bg-base-100 relative group my-1! sm:my-4 text-base-content' , className ) }>
            {
                showCopyButton &&
                (
                    <button
                        { ...copyButtonProps }
                        onClick    = { () => copy( String( children ?? '' ) ) }
                        className  = { cn( 'absolute top-4 right-4 btn btn-xs btn-ghost btn-square opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity z-10' , copyButtonProps?.className ) }
                        aria-label = { labels.copyCode ?? 'Copy code' }
                        type       = "button"
                    >
                        { state === COPIED ? '✓' : '📋' }
                    </button>
                )
            }
            {
                lines.map( ( line , index ) => (
                    <pre
                        key         ={ index }
                        data-prefix ={ showLineNumbers ? index + 1 : '$' }
                    >
                        <code>{ line }</code>
                    </pre>
                ))
            }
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
 * @param {string} props.children - Code content.
 * @param {string} [props.className] - Additional classes. A background and its text, `bg-primary text-primary-content` for example.
 * @param {Object} [props.copyButtonProps] - Attributes of the copy button : a `className` for one.
 * @param {string} [props.path='components.codeBlock'] - i18n path the name of the copy button is read from.
 * @param {boolean} [props.showCopyButton=true] - Show copy button.
 * @param {boolean} [props.showLineNumbers=true] - Show line numbers.
 * @param {boolean} [props.showToast=false] - Show a message once the code is copied. The page needs a `ToastProvider` then.
 * @param {number} [props.toastDelay=4000] - How long the message shows, in milliseconds.
 * @returns {React.JSX.Element}
 */
const MockupCodeBlock = ( { showToast = false , toastDelay = 4000 , ...rest } ) => showToast ? <BlockWithToast { ...rest } toastDelay={ toastDelay } /> : <Block { ...rest } /> ;

MockupCodeBlock.displayName = 'MockupCodeBlock' ;

export default MockupCodeBlock ;
