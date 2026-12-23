import waitForEvent from '../../events/waitForEvent' ;

/**
 * Farther than any end, in seconds : the browser stops at the last instant.
 * @type {number}
 */
const FAR = 1e10 ;

/**
 * The length of a sound or of a video whose metadata is read.
 *
 * A file a browser has recorded often does not say its length : `Infinity`. It is
 * then found by going to the end, and the media comes back to its start.
 *
 * @module helpers/media/info/mediaDuration
 *
 * @param {HTMLMediaElement} element
 * @param {Object} [options]
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeout]
 * @returns {Promise<number|undefined>} In seconds ; `undefined` when it cannot be known.
 */
const mediaDuration = async ( element , { signal , timeout } = {} ) =>
{
    if ( element.duration === Number.POSITIVE_INFINITY )
    {
        const ended = waitForEvent( element , 'seeked' , { signal , timeout } ) ;

        element.currentTime = FAR ;

        await ended ;

        const end = Number.isFinite( element.duration ) ? element.duration : element.currentTime ;

        const back = waitForEvent( element , 'seeked' , { signal , timeout } ) ;

        element.currentTime = 0 ;

        await back ;

        return end > 0 && end < FAR ? end : undefined ;
    }

    return element.duration > 0 ? element.duration : undefined ;
} ;

export default mediaDuration ;
