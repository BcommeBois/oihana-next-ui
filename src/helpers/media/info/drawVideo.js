import fitWithin from '../../images/fitWithin' ;

/**
 * What a video shows now, whole, on a canvas of its own.
 *
 * @module helpers/media/info/drawVideo
 *
 * @param {HTMLVideoElement} video - Showing an image.
 * @param {number} [size] - The largest width and height, in pixels ; never larger than the video.
 * @returns {HTMLCanvasElement}
 */
const drawVideo = ( video , size ) =>
{
    const { height , width } = fitWithin( video.videoWidth , video.videoHeight , size ) ;

    const canvas = Object.assign( document.createElement( 'canvas' ) , { height , width } ) ;

    canvas.getContext( '2d' ).drawImage( video , 0 , 0 , width , height ) ;

    return canvas ;
} ;

export default drawVideo ;
