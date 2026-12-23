/**
 * Whether this element can be put fullscreen here : the browser has the API,
 * and the page is allowed to use it (an `<iframe>` may not be).
 *
 * `false` on an iPhone, whatever the element : there, only a `<video>` tag goes
 * fullscreen, by a method of its own.
 *
 * @module helpers/fullscreen/canRequestFullscreen
 *
 * @param {?Element} element
 * @returns {boolean}
 *
 * @example
 * ```js
 * const offered = canRequestFullscreen( frame ) ;
 * ```
 */
const canRequestFullscreen = element =>
{
    const page    = globalThis.document ;
    const enabled = page?.fullscreenEnabled ?? page?.webkitFullscreenEnabled ?? false ;

    return enabled === true && typeof ( element?.requestFullscreen ?? element?.webkitRequestFullscreen ) === 'function' ;
} ;

export default canRequestFullscreen ;
