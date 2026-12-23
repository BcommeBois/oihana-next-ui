import getFullscreenElement from './getFullscreenElement' ;

/**
 * Leaves the full screen — back to the element that was fullscreen before this
 * one, if there was.
 *
 * @module helpers/fullscreen/exitFullscreen
 *
 * @returns {Promise<boolean>} Whether the browser took the request ; `false` when nothing was fullscreen. Never rejects.
 *
 * @example
 * ```js
 * await exitFullscreen() ;
 * ```
 */
const exitFullscreen = async () =>
{
    const page = globalThis.document ;

    if ( !getFullscreenElement() )
    {
        return false ;
    }

    try
    {
        await ( page.exitFullscreen ? page.exitFullscreen() : page.webkitExitFullscreen() ) ;
        return true ;
    }
    catch
    {
        return false ;
    }
} ;

export default exitFullscreen ;
