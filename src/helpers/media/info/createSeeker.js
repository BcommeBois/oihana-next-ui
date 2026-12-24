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
 * @module helpers/media/info/createSeeker
 *
 * @param {HTMLVideoElement} video - Its metadata read.
 * @param {Object} [options]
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
const createSeeker = ( video , { signal , timeout } = {} ) =>
{
    let shown  = null ;
    let wanted = null ;
    let going  = null ;

    const go = async () =>
    {
        while ( shown !== wanted )
        {
            const time = wanted ;

            await seekVideo( video , time , { signal , timeout } ) ;

            if ( Math.abs( video.currentTime - time ) > FAR )
            {
                throw new Error( 'The video cannot be moved to another instant.' ) ;
            }

            shown = time ;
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
