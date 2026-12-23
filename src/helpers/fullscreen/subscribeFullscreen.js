/**
 * The two spellings of the event : browsers that ship the unprefixed one fire
 * it alone, the older WebKit builds fire theirs. Listening to both costs one
 * dead listener and covers both.
 *
 * @type {ReadonlyArray<string>}
 */
export const FULLSCREEN_EVENTS = Object.freeze( [ 'fullscreenchange' , 'webkitfullscreenchange' ] ) ;

/**
 * Follows the entries and the exits of the browser's full screen, whatever
 * caused them — a button, `Escape`, the system.
 *
 * @module helpers/fullscreen/subscribeFullscreen
 *
 * @param {Function} listener
 * @returns {Function} The unsubscribe function.
 *
 * @example
 * ```js
 * const unsubscribe = subscribeFullscreen( () => console.log( getFullscreenElement() ) ) ;
 * ```
 */
const subscribeFullscreen = listener =>
{
    const page = globalThis.document ;

    for ( const event of FULLSCREEN_EVENTS )
    {
        page?.addEventListener( event , listener ) ;
    }

    return () =>
    {
        for ( const event of FULLSCREEN_EVENTS )
        {
            page?.removeEventListener( event , listener ) ;
        }
    } ;
} ;

export default subscribeFullscreen ;
