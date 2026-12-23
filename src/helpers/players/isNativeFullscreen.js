const PICTURE_IN_PICTURE = 'picture-in-picture' ;

/**
 * Whether an iPhone shows this video fullscreen, with Apple's own controls.
 * Its flag is also raised for a picture in picture, which is not one.
 *
 * @module helpers/players/isNativeFullscreen
 *
 * @param {?HTMLMediaElement} element
 * @returns {boolean}
 */
const isNativeFullscreen = element => element?.webkitDisplayingFullscreen === true && element.webkitPresentationMode !== PICTURE_IN_PICTURE ;

export default isNativeFullscreen ;
