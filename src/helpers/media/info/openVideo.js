import waitForEvent from '../../events/waitForEvent' ;

import mediaDuration from './mediaDuration' ;

/**
 * Opens a video in a tag of its own, silent, ready to be taken to any instant.
 *
 * `close()` lets the browser go of the file and of its decoder ; it is called already when
 * the opening is rejected.
 *
 * @module helpers/media/info/openVideo
 *
 * @param {Blob|string} source - A file, or an address : one of another server has to allow this page (CORS).
 * @param {Object} [options]
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeout] - In milliseconds.
 * @returns {Promise<{ close : Function , duration : number , video : HTMLVideoElement }>} Rejected for a video this browser cannot show, or whose length cannot be known.
 */
const openVideo = async ( source , { signal , timeout } = {} ) =>
{
    signal?.throwIfAborted() ;

    const local = typeof source !== 'string' ;
    const url   = local ? URL.createObjectURL( source ) : source ;
    const video = document.createElement( 'video' ) ;

    const close = () =>
    {
        video.removeAttribute( 'src' ) ;
        video.load() ;

        if ( local )
        {
            URL.revokeObjectURL( url ) ;
        }
    } ;

    try
    {
        const opened = waitForEvent( video , 'loadedmetadata' , { signal , timeout } ) ;

        video.muted       = true ;
        video.playsInline = true ;
        video.preload     = 'auto' ;

        if ( !local )
        {
            // Without it, an image of the video could not be read back.
            video.crossOrigin = 'anonymous' ;
        }

        video.src = url ;
        video.load() ;

        await opened ;

        if ( !( video.videoWidth > 0 ) )
        {
            throw new Error( 'This browser shows no image of the video.' ) ;
        }

        const duration = await mediaDuration( video , { signal , timeout } ) ;

        if ( !duration )
        {
            throw new Error( 'The length of the video is not known.' ) ;
        }

        return { close , duration , video } ;
    }
    catch ( error )
    {
        close() ;
        throw error ;
    }
} ;

export default openVideo ;
