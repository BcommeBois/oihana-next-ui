import canRequestFullscreen from './canRequestFullscreen' ;

/**
 * Puts an element fullscreen. To call from a click or a key : the browser
 * refuses it otherwise.
 *
 * @module helpers/fullscreen/requestFullscreen
 *
 * @param {?Element} element
 * @returns {Promise<boolean>} Whether the browser took the request. Never rejects.
 *
 * @example
 * ```js
 * button.addEventListener( 'click' , () => requestFullscreen( frame ) ) ;
 * ```
 */
const requestFullscreen = async element =>
{
    if ( !canRequestFullscreen( element ) )
    {
        return false ;
    }

    try
    {
        await ( element.requestFullscreen ? element.requestFullscreen() : element.webkitRequestFullscreen() ) ;
        return true ;
    }
    catch
    {
        return false ;
    }
} ;

export default requestFullscreen ;
