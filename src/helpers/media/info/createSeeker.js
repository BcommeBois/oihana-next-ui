import seekVideo from './seekVideo' ;

/**
 * Farther than this from where it was sent, in seconds, the video did not move : its server
 * does not send a file in pieces.
 * @type {number}
 */
const FAR = 1 ;

/**
 * Takes a video from one instant to another, one move at a time : while it goes, only the
 * last instant asked is kept. A finger on a slider asks for dozens of them.
 *
 * A phone may stop the decoder of a video that is moved a lot, or of a heavy one. With `renew`,
 * the video is opened again and taken to the same instant, once ; a second failure is the end.
 *
 * @module helpers/media/info/createSeeker
 *
 * @param {HTMLVideoElement} video - Its metadata read.
 * @param {Object} [options]
 * @param {Function} [options.onMoved] - `( { time , took } ) => void`, for each instant shown, on the way too ; `took` in milliseconds.
 * @param {Function} [options.renew] - `() => Promise<HTMLVideoElement>`, another video in place of the one that failed.
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeout] - For each move, in milliseconds.
 * @returns {( time : number ) => Promise<void>} Resolved once the last instant asked is shown.
 *
 * @example
 * ```js
 * const goTo = createSeeker( video ) ;
 *
 * goTo( 3 ) ;
 * goTo( 4 ) ;       // never shown
 * await goTo( 5 ) ;
 * ```
 */
const createSeeker = ( video , { onMoved , renew , signal , timeout } = {} ) =>
{
    let failed = false ;
    let shown  = null ;
    let wanted = null ;
    let going  = null ;

    const go = async () =>
    {
        while ( shown !== wanted )
        {
            const start = performance.now() ;
            const time  = wanted ;

            try
            {
                await seekVideo( video , time , { signal , timeout } ) ;
            }
            catch ( error )
            {
                if ( !renew || failed || signal?.aborted )
                {
                    throw error ;
                }

                failed = true ;
                video  = await renew() ;
                continue ;
            }

            if ( Math.abs( video.currentTime - time ) > FAR )
            {
                throw new Error( 'The video cannot be moved to another instant.' ) ;
            }

            failed = false ;
            shown  = time ;

            onMoved?.( { time , took : performance.now() - start } ) ;
        }
    } ;

    return time =>
    {
        wanted   = time ;
        going  ??= go().finally( () => { going = null ; } ) ;

        return going ;
    } ;
} ;

export default createSeeker ;
