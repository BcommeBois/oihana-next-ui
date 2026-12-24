import canvasToFile  from '../images/canvasToFile' ;
import isDarkDrawing from '../images/isDarkDrawing' ;

import createSeeker from './info/createSeeker' ;
import drawVideo    from './info/drawVideo' ;
import frameTimes   from './info/frameTimes' ;
import openVideo    from './info/openVideo' ;
import sourceName   from './info/sourceName' ;

/**
 * Some images of a video, as JPEG files. **The video is opened once**, where
 * {@link module:helpers/media/readMediaInfo} opens it for each image.
 *
 * `onFrame` gives each one as soon as it is read : the last one may take a while, on a phone
 * or through a network.
 *
 * Browser only.
 *
 * @module helpers/media/readVideoFrames
 *
 * @param {Blob|string} source - A file, or an address : one of another server has to allow this page (CORS), and any server has to send a file in pieces (`Range`).
 * @param {Object} [options]
 * @param {number} [options.count=8] - How many images, spread over the video ; fewer in a very short one.
 * @param {string} [options.name] - The name of the files. By default, the one of the video.
 * @param {Function} [options.onFrame] - `( frame ) => void`, for each image, in order.
 * @param {AbortSignal} [options.signal] - Stops everything.
 * @param {number} [options.size=320] - The largest width and height of an image, in pixels.
 * @param {number} [options.timeout=15000] - How long the video may take to open, then to give each image, in milliseconds.
 * @param {number[]} [options.times] - The instants, in seconds, in place of `count`. Past the end, the last image.
 * @returns {Promise<{ dark : boolean , file : File , height : number , time : number , width : number }[]>} `dark` for an image that is almost black.
 * Rejected for a video this browser cannot read, and by `signal`. What `onFrame` gave before stays good.
 *
 * @example
 * ```js
 * const frames = await readVideoFrames( file , { count : 4 , onFrame : ( { file , time } ) => show( file , time ) } ) ;
 * ```
 */
const readVideoFrames = async ( source , { count = 8 , name = sourceName( source ) , onFrame , signal , size = 320 , timeout = 15000 , times } = {} ) =>
{
    const { close , duration , video } = await openVideo( source , { signal , timeout } ) ;

    try
    {
        const goTo   = createSeeker( video , { signal , timeout } ) ;
        const frames = [] ;

        for ( const asked of times ?? frameTimes( duration , count ) )
        {
            const time = Math.min( duration , Math.max( 0 , asked ) ) ;

            await goTo( time ) ;

            const canvas = drawVideo( video , size ) ;
            const dark   = isDarkDrawing( canvas ) ;
            const file   = await canvasToFile( canvas , name ) ;

            signal?.throwIfAborted() ;

            const frame = { dark , file , height : canvas.height , time , width : canvas.width } ;

            frames.push( frame ) ;
            onFrame?.( frame ) ;
        }

        return frames ;
    }
    finally
    {
        close() ;
    }
} ;

export default readVideoFrames ;
