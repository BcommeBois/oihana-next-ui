import captureFrame from '../../images/captureFrame' ;

/**
 * A page that does not move sends no new image : the last one is then the right one.
 */
const FRAME_WAIT = 300 ;

/**
 * How long the first image may take, in milliseconds.
 */
const START_WAIT = 5000 ;

/**
 * Written once more when it is cropped : a little finer than a photo.
 */
const QUALITY = 0.95 ;

/**
 * What was just hidden is hidden on the screen too. A page out of sight draws nothing : it does not wait for it.
 */
const painted = () => new Promise( resolve =>
{
    setTimeout( resolve , FRAME_WAIT ) ;
    globalThis.requestAnimationFrame?.( () => requestAnimationFrame( resolve ) ) ;
} ) ;

/**
 * A window and a screen are not the size of the page : asked again in real pixels, or their text would be too small to read.
 */
const sharpen = async stream =>
{
    const [ track ] = stream.getVideoTracks?.() ?? [] ;

    if ( !track || track.getSettings?.().displaySurface === 'browser' )
    {
        return ;
    }

    const { devicePixelRatio = 1 , screen } = globalThis ;

    try
    {
        await track.applyConstraints( { height : { ideal : Math.round( screen.height * devicePixelRatio ) } , width : { ideal : Math.round( screen.width * devicePixelRatio ) } } ) ;
    }
    catch
    {
        // The size it has is kept.
    }
} ;

const nextFrame = video => new Promise( resolve =>
{
    setTimeout( resolve , FRAME_WAIT ) ;
    video.requestVideoFrameCallback?.( resolve ) ;
} ) ;

/**
 * One picture of a screen being shared, as it is after this call.
 *
 * The first images may still show what was hidden just before : they are passed over.
 *
 * @module helpers/media/screen/pictureOfStream
 *
 * @param {MediaStream} stream - Not stopped here.
 * @param {string} name - The name of the file, its extension aside.
 * @returns {Promise<File>} Rejected when no image comes.
 */
const pictureOfStream = async ( stream , name ) =>
{
    const video = Object.assign( document.createElement( 'video' ) , { muted : true , playsInline : true , srcObject : stream } ) ;

    let timer ;

    const late = new Promise( ( _ , reject ) =>
    {
        timer = setTimeout( () => reject( new Error( 'The screen gave no image.' ) ) , START_WAIT ) ;
    } ) ;

    try
    {
        await Promise.race( [ Promise.all( [ painted() , sharpen( stream ) , video.play() ] ) , late ] ) ;
        await nextFrame( video ) ;
        await nextFrame( video ) ;

        const { file } = await captureFrame( video , name , QUALITY ) ;

        return file ;
    }
    finally
    {
        clearTimeout( timer ) ;
        video.srcObject = null ;
    }
} ;

export default pictureOfStream ;
