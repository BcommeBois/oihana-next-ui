import isVideoElement from './isVideoElement' ;

/**
 * Whether this video can go in a picture in picture window here.
 *
 * @module helpers/players/canPictureInPicture
 *
 * @param {?HTMLMediaElement} element
 * @returns {boolean}
 */
const canPictureInPicture = element => (
    isVideoElement( element )
    && globalThis.document?.pictureInPictureEnabled === true
    && element.disablePictureInPicture !== true
    && typeof element.requestPictureInPicture === 'function'
) ;

export default canPictureInPicture ;
