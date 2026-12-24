import waitForEvent from '../../events/waitForEvent' ;

/**
 * How long an image is waited for once the video is at its instant, in milliseconds.
 * A page in the background draws none, and says nothing.
 * @type {number}
 */
const FRAME_DELAY = 300 ;

/**
 * The next image drawn by the video. Some browsers say « there » before they have it.
 *
 * @param {HTMLVideoElement} video
 * @returns {Promise<void>}
 */
const nextFrame = video => new Promise( resolve =>
{
    if ( typeof video.requestVideoFrameCallback !== 'function' )
    {
        resolve() ;
        return ;
    }

    video.requestVideoFrameCallback( () => resolve() ) ;
    setTimeout( resolve , FRAME_DELAY ) ;
} ) ;

/**
 * Takes a video to an instant, and waits for its image to be drawn.
 *
 * @module helpers/media/info/seekVideo
 *
 * @param {HTMLVideoElement} video - Its metadata read.
 * @param {number} time - In seconds.
 * @param {Object} [options]
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeout] - In milliseconds.
 * @returns {Promise<void>} Rejected at once for a video whose decoder has stopped : it would never answer.
 */
const seekVideo = async ( video , time , { signal , timeout } = {} ) =>
{
    if ( video.error )
    {
        throw video.error ;
    }

    const seeked = waitForEvent( video , 'seeked' , { signal , timeout } ) ;
    const frame  = nextFrame( video ) ;

    video.currentTime = time ;

    await seeked ;
    await frame ;
} ;

export default seekVideo ;
