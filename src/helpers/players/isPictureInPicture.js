/**
 * Whether this video is the one in the picture in picture window.
 *
 * @module helpers/players/isPictureInPicture
 *
 * @param {?HTMLMediaElement} element
 * @returns {boolean}
 */
const isPictureInPicture = element => !!element && globalThis.document?.pictureInPictureElement === element ;

export default isPictureInPicture ;
