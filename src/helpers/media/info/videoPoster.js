import canvasToFile  from '../../images/canvasToFile' ;
import isDarkDrawing from '../../images/isDarkDrawing' ;

import drawVideo from './drawVideo' ;
import seekVideo from './seekVideo' ;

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
    let canvas ;

    for ( const time of times )
    {
        await seekVideo( video , time , { signal , timeout : until - Date.now() } ) ;

        const dark = isDarkDrawing( video ) ;

        if ( !canvas || !dark )
        {
            canvas = drawVideo( video , size ) ;
        }

        if ( !dark )
        {
            break ;
        }
    }

    return canvasToFile( canvas , name ) ;
} ;

export default videoPoster ;
