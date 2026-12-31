import cn from '../../../themes/helpers/cn' ;

import Button from '../../Button' ;

/**
 * One button of the annotator : an icon, its name, and the name again as a tooltip with
 * its key. Off, it keeps the focus : an « Undo » pressed to the end does not lose it.
 *
 * @module components/media/annotator/ToolButton
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} [props.hint] - The key.
 * @param {string} props.label
 * @param {boolean} [props.off=false]
 * @param {Function} props.onClick
 * @param {boolean} [props.pressed]
 */
const ToolButton = ( { className , hint , label , off = false , onClick , pressed , ...rest } ) => (
    <Button
        aria-disabled   = { off || undefined }
        aria-pressed    = { pressed }
        className       = { cn( 'pointer-coarse:size-9' , className ) }
        color           = { pressed ? 'primary' : undefined }
        iconClassName   = "size-5"
        onClick         = { off ? undefined : onClick }
        shape           = "square"
        size            = "sm"
        style           = { pressed ? undefined : 'ghost' }
        title           = { label }
        tooltip         = { hint ? `${ label } (${ hint })` : label }
        tooltipFloat
        tooltipPosition = "bottom"
        { ...rest }
    />
) ;

ToolButton.displayName = 'ToolButton' ;

export default ToolButton ;
