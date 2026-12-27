/**
 * The image was there already, or came at once : nothing to announce.
 * @type {string}
 */
export const READY = 'ready' ;

/**
 * The image is on its way.
 * @type {string}
 */
export const WAITING = 'waiting' ;

/**
 * The image came after a wait the reader has seen.
 * @type {string}
 */
export const ARRIVED = 'arrived' ;

/**
 * The image cannot be read.
 * @type {string}
 */
export const FAILED = 'failed' ;

/**
 * Under this wait, in milliseconds, an image comes from the cache of the browser.
 * @type {number}
 */
export const QUICK = 100 ;

/**
 * Follows the loading of an `<img>`, which may have ended before anyone listens :
 * the page of the server starts it, and a cached image is complete at once.
 *
 * @module helpers/images/watchImage
 *
 * @param {HTMLImageElement} image
 * @param {Function} onStatus - Called at once, then at the end : `ready`, `waiting`, `arrived` or `failed`.
 * @returns {Function} Stops listening.
 *
 * @example
 * ```js
 * useLayoutEffect( () => watchImage( ref.current , setStatus ) , [ src ] ) ;
 * ```
 */
const watchImage = ( image , onStatus ) =>
{
    if ( image.complete )
    {
        onStatus( image.naturalWidth > 0 ? READY : FAILED ) ;
        return () => {} ;
    }

    const start = performance.now() ;

    const onError = () => onStatus( FAILED ) ;
    const onLoad  = () => onStatus( performance.now() - start < QUICK ? READY : ARRIVED ) ;

    image.addEventListener( 'error' , onError ) ;
    image.addEventListener( 'load'  , onLoad ) ;

    onStatus( WAITING ) ;

    return () =>
    {
        image.removeEventListener( 'error' , onError ) ;
        image.removeEventListener( 'load'  , onLoad ) ;
    } ;
} ;

export default watchImage ;
