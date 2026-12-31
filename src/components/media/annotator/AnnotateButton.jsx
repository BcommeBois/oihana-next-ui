import { MdDraw } from 'react-icons/md' ;

import Button from '../../Button' ;

/**
 * The button that annotates one image of a list.
 *
 * @module components/media/annotator/AnnotateButton
 *
 * @param {Object} props - Those of {@link module:components/Button}, and :
 * @param {string} props.label - Its name : the gesture, and which image.
 * @param {string} [props.tip='Annotate'] - What the tooltip says, the gesture alone.
 * @returns {React.JSX.Element}
 */
const AnnotateButton = ( { label , tip = 'Annotate' , ...rest } ) => (
    <Button icon={ MdDraw } shape="circle" size="sm" title={ label } tooltip={ tip } tooltipPosition="left" { ...rest } />
) ;

AnnotateButton.displayName = 'AnnotateButton' ;

export default AnnotateButton ;
