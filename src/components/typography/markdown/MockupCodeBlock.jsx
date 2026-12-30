/**
 * DaisyUI mockup-code block component.
 *
 * @module components/typography/markdown/MockupCodeBlock
 */

import { useState } from 'react' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import cn from '../../../themes/helpers/cn' ;

/**
 * @param {Object} props
 * @param {string} props.children - Code content.
 * @param {string} [props.className] - Additional classes. A background and its text, `bg-primary text-primary-content` for example.
 * @param {Object} [props.copyButtonProps] - Attributes of the copy button : a `className` for one.
 * @param {string} [props.path='components.codeBlock'] - i18n path the name of the copy button is read from.
 * @param {boolean} [props.showCopyButton=true] - Show copy button.
 * @param {boolean} [props.showLineNumbers=true] - Show line numbers.
 * @returns {React.JSX.Element}
 */
const MockupCodeBlock =
({
    children ,
    className ,
    copyButtonProps ,
    path = 'components.codeBlock' ,
    showCopyButton = true ,
    showLineNumbers = true ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ copied , setCopied ] = useState( false ) ;

    const handleCopy = async () =>
    {
        await navigator.clipboard.writeText( String( children ?? '' ) ) ;
        setCopied( true ) ;
        setTimeout( () => setCopied( false ) , 2000 ) ;
    } ;

    // The blank lines around the code go, those inside stay.
    const lines = String( children ?? '' ).trimEnd().replace( /^(?:[^\S\n]*\n)+/ , '' ).split( '\n' ) ;

    return (
        <div className={ cn( 'mockup-code bg-base-100 relative group my-1! sm:my-4 text-base-content' , className ) }>
            {
                showCopyButton &&
                (
                    <button
                        { ...copyButtonProps }
                        onClick    = { handleCopy }
                        className  = { cn( 'absolute top-4 right-4 btn btn-xs btn-ghost btn-square opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity z-10' , copyButtonProps?.className ) }
                        aria-label = { labels.copyCode ?? 'Copy code' }
                        type       = "button"
                    >
                        { copied ? '✓' : '📋' }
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

MockupCodeBlock.displayName = 'MockupCodeBlock' ;

export default MockupCodeBlock ;