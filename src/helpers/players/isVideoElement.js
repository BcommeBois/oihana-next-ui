const VIDEO = 'VIDEO' ;

/**
 * Whether a media tag is a `<video>` — an `<audio>` goes neither fullscreen nor
 * in a picture in picture window.
 *
 * @module helpers/players/isVideoElement
 *
 * @param {?HTMLMediaElement} element
 * @returns {boolean}
 */
const isVideoElement = element => String( element?.tagName ?? '' ).toUpperCase() === VIDEO ;

export default isVideoElement ;
