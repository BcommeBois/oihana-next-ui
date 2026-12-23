import canvasToFile from './canvasToFile' ;

/**
 * What a video shows now, as a JPEG file, in the size of the video. It holds the image
 * alone : no date, no position.
 *
 * @module helpers/images/captureFrame
 *
 * @param {HTMLVideoElement} video - Showing an image : its `videoWidth` is known.
 * @param {string} name - The name of the file : its extension becomes `.jpg`.
 * @param {number} [quality=0.92] - From `0` to `1`.
 * @returns {Promise<{ file : File , height : number , width : number }>} Rejected when the video shows nothing yet.
 *
 * @example
 * ```js
 * const { file } = await captureFrame( videoRef.current , 'photo' ) ; // photo.jpg
 * ```
 */
const captureFrame = async ( video , name , quality = 0.92 ) =>
{
    const { videoHeight : height , videoWidth : width } = video ;

    if ( !height || !width )
    {
        throw new Error( 'The video shows no image yet.' ) ;
    }

    const canvas = Object.assign( document.createElement( 'canvas' ) , { height , width } ) ;

    canvas.getContext( '2d' ).drawImage( video , 0 , 0 , width , height ) ;

    return { file : await canvasToFile( canvas , name , quality ) , height , width } ;
} ;

export default captureFrame ;
