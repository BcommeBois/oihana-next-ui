import { MdContentCut } from 'react-icons/md' ;

import Button from '../../Button' ;

/**
 * The button that cuts one sound of a list.
 *
 * @module components/media/trimmer/TrimButton
 *
 * @param {Object} props - Those of {@link module:components/Button}, and :
 * @param {string} props.label - Its name : the gesture, and which sound.
 * @param {string} [props.tip='Cut'] - What the tooltip says, the gesture alone.
 * @returns {React.JSX.Element}
 */
const TrimButton = ( { label , tip = 'Cut' , ...rest } ) => (
    <Button icon={ MdContentCut } shape="circle" size="sm" title={ label } tooltip={ tip } tooltipPosition="left" { ...rest } />
) ;

TrimButton.displayName = 'TrimButton' ;

export default TrimButton ;
