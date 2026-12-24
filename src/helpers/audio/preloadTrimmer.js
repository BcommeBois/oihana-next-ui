import loadTrimEngine from './trim/loadTrimEngine' ;

/**
 * Fetches what cuts a sound ahead of need.
 *
 * Call it while online — at sign-in, on the home screen — on a device that will cut
 * sounds offline : the offline service worker keeps it once fetched, so the first cut
 * without a network finds it. Does nothing on a server, and says `false` where
 * `mediabunny` is not installed.
 *
 * @module helpers/audio/preloadTrimmer
 *
 * @returns {Promise<boolean>} Whether a sound can be cut.
 *
 * @example
 * ```js
 * useEffect( () => { preloadTrimmer() ; } , [] ) ;
 * ```
 */
const preloadTrimmer = async () =>
{
    if ( typeof window === 'undefined' )
    {
        return false ;
    }

    try
    {
        await loadTrimEngine() ;
        return true ;
    }
    catch
    {
        return false ;
    }
} ;

export default preloadTrimmer ;
