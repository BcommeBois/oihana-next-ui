import { MdErrorOutline } from 'react-icons/md' ;

import cn from '../../themes/helpers/cn' ;

/**
 * One error under a component that takes files : an icon, then the sentence. The
 * colour is not the only sign of an error.
 *
 * A long sentence goes to the next line under its own text, not under the icon.
 *
 * @module components/media/ErrorLine
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The sentence.
 * @param {string} [props.className] - Additional classes.
 * @param {boolean} [props.icon=true] - Without it, the sentence stays lined up with those that have one.
 *
 * @example
 * ```jsx
 * <ErrorLine role="alert">This type of file is not accepted.</ErrorLine>
 * ```
 */
const ErrorLine = ( { children , className , icon = true , ...rest } ) => (
    <p className={ cn( 'flex items-start gap-1.5 text-xs text-error' , !icon && 'ps-5.5' , className ) } { ...rest }>
        { icon && <MdErrorOutline aria-hidden="true" className="h-lh w-4 shrink-0" /> }
        <span className="min-w-0 wrap-anywhere">{ children }</span>
    </p>
) ;

ErrorLine.displayName = 'ErrorLine' ;

export default ErrorLine ;
