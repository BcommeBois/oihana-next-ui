import format from 'vegas-js-core/src/strings/fastformat' ;

import cn from '../../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../../themes/typography/textOverflow' ;

/**
 * The name of a file in a list. When it opens, the whole line does : the line is
 * `relative`, and its other buttons above.
 *
 * @module components/media/preview/FileName
 *
 * @param {Object} props
 * @param {boolean} [props.busy=false] - The viewer is on its way.
 * @param {string} [props.label='See “{0}”']
 * @param {string} props.name
 * @param {Function} [props.onOpen]
 * @returns {React.JSX.Element}
 */
const FileName = ( { busy = false , label = 'See “{0}”' , name , onOpen } ) => onOpen ? (
    <button
        aria-busy  = { busy || undefined }
        aria-label = { format( label , name ) }
        className  = { cn(
            'max-w-full self-start text-start text-sm after:absolute after:inset-0 after:rounded-box hover:underline' ,
            'focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus contrasted:focus-visible:after:outline-3' ,
            busy ? 'cursor-progress' : 'cursor-pointer' ,
        ) }
        onClick    = { onOpen }
        type       = "button"
    >
        <span className={ cn( 'block' , TRUNCATE_NAME ) }>{ name }</span>
    </button>
) : <span className={ cn( 'text-sm' , TRUNCATE_NAME ) }>{ name }</span> ;

FileName.displayName = 'FileName' ;

export default FileName ;
