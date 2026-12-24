/**
 * Code block with CopyButton component and toast notifications.
 * Wrapper around CodeBlock with toast functionality.
 *
 * @module components/typography/CodeBlockWithToast
 */

import CodeBlock from './CodeBlock' ;

/**
 * @param {Object} props
 * @param {boolean} [props.showToast=false] - Show toast notifications on copy.
 * @param {number} [props.toastDelay=4000] - Toast notification duration.
 * @param {string} [props.successMessage] - Success toast message ; the one of `CodeBlock` by default.
 * @param {string} [props.errorMessage] - Error toast message ; the one of `CodeBlock` by default.
 * @param {Object} [props.rest] - The default code block properties.
 * @returns {React.JSX.Element}
 */
const CodeBlockWithToast =
({
    showToast = true,
    toastDelay = 4000,
    ...rest
}) =>
{
    // Simply use CodeBlock with showToast enabled
    return (
        <CodeBlock
            { ...rest }
            showToast  = { showToast }
            toastDelay = { toastDelay }
        />
    ) ;
} ;

CodeBlockWithToast.displayName = 'CodeBlockWithToast' ;

export default CodeBlockWithToast ;