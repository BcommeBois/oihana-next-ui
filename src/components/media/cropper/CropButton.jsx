import { MdCrop } from 'react-icons/md' ;

import Button from '../../Button' ;

/**
 * The button that crops one image of a list.
 *
 * @module components/media/cropper/CropButton
 *
 * @param {Object} props - Those of {@link module:components/Button}, and :
 * @param {string} props.label - Its name : the gesture, and which image.
 * @param {string} [props.tip='Crop'] - What the tooltip says, the gesture alone.
 * @returns {React.JSX.Element}
 */
const CropButton = ( { label , tip = 'Crop' , ...rest } ) => (
    <Button icon={ MdCrop } shape="circle" size="sm" title={ label } tooltip={ tip } tooltipPosition="left" { ...rest } />
) ;

CropButton.displayName = 'CropButton' ;

export default CropButton ;
