import waitForEvent from '../../events/waitForEvent' ;
import canvasToFile from '../../images/canvasToFile' ;
import fitWithin    from '../../images/fitWithin' ;
import isDark       from '../../images/isDark' ;

/**
 * The side of the copy its light is measured on, in pixels.
 * @type {number}
 */
const SAMPLE = 32 ;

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
 * An image of a video, as a JPEG file : the first of the instants given that is
 * not almost black, else the very first.
 *
 * @module helpers/media/info/videoPoster
 *
 * @param {HTMLVideoElement} video - Its metadata read.
 * @param {Object} options
 * @param {string} options.name - The name of the video.
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.size] - The largest width and height.
 * @param {number[]} options.times - In seconds.
 * @param {number} options.until - When to give up, as `Date.now()` counts.
 * @returns {Promise<File>}
 */
const videoPoster = async ( video , { name , signal , size , times , until } ) =>
{
    const { height , width } = fitWithin( video.videoWidth , video.videoHeight , size ) ;

    const canvas = Object.assign( document.createElement( 'canvas' ) , { height , width } ) ;
    const sample = Object.assign( document.createElement( 'canvas' ) , { height : SAMPLE , width : SAMPLE } ) ;

    const small = sample.getContext( '2d' , { willReadFrequently : true } ) ;

    const goTo = async time =>
    {
        const seeked = waitForEvent( video , 'seeked' , { signal , timeout : until - Date.now() } ) ;
        const frame  = nextFrame( video ) ;

        video.currentTime = time ;

        await seeked ;
        await frame ;
    } ;

    const draw = () => canvas.getContext( '2d' ).drawImage( video , 0 , 0 , width , height ) ;

    for ( const [ rank , time ] of times.entries() )
    {
        await goTo( time ) ;

        small.drawImage( video , 0 , 0 , SAMPLE , SAMPLE ) ;

        const dark = isDark( small.getImageData( 0 , 0 , SAMPLE , SAMPLE ).data ) ;

        if ( rank === 0 || !dark )
        {
            draw() ;
        }

        if ( !dark )
        {
            break ;
        }
    }

    return canvasToFile( canvas , name ) ;
} ;

export default videoPoster ;
