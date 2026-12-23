/**
 * What the browser can tell of a file before it is sent : the length of a sound
 * or of a video, its size in pixels, an image of it, its waveform. A server
 * without the tools to open a video only knows what it is told.
 *
 * ### Nothing here can stop the sending
 *
 * What cannot be read is left out. Only `signal` rejects.
 *
 * 🚨 **These facts come from the reader's device**, as anything a form sends : a
 * server shows them, and decides nothing with them.
 *
 * ### `playable`
 *
 * `false` when this browser cannot show the video, or play the sound : time to say so
 * before a long upload. It speaks for this browser alone — another may know the
 * format — and is left out when the answer is not sure.
 *
 * ### `kind`
 *
 * Only said when it is not the one the name tells : a WebM that holds no image is a
 * sound, `'audio'`, as a voice recorded by a browser.
 *
 * Browser only.
 *
 * @module helpers/media/readMediaInfo
 *
 * @param {Blob|string} source - A file, or an address : one of another server has to allow this page (CORS).
 * @param {Object} [options]
 * @param {Function} [options.pdf] - `readPdfInfo`, for the pages and the image of a PDF : it needs `react-pdf`, and is not imported here.
 * @param {number} [options.peaksCount=200] - How many values the waveform has.
 * @param {number} [options.peaksMaxDuration=1800] - No waveform past this length, in seconds : the whole sound is decoded in memory, about 230 MB for an hour in stereo.
 * @param {number} [options.posterSize=1280] - The largest width and height of the image, in pixels.
 * @param {number} [options.posterTime] - The instant of the image, in seconds. By default the first second, then farther while it is black.
 * @param {string[]} [options.read] - Only some of `MEDIA_FACTS`.
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeout=15000] - A sound or a video that takes longer is given up, in milliseconds. The waveform is not counted.
 * @param {string} [options.type] - Its MIME type, when the file does not have it.
 * @returns {Promise<{ duration? : number , height? : number , kind? : string , pages? : number , peaks? : number[] , playable? : boolean , poster? : File , width? : number }>}
 *
 * @example
 * ```js
 * const { duration , height , playable , poster , width } = await readMediaInfo( file ) ;
 * ```
 *
 * @example
 * ```js
 * // With the first page of the PDFs.
 * const info = await readMediaInfo( file , { pdf : readPdfInfo } ) ;
 * ```
 */

import readPeaks , { PEAKS_COUNT } from '../audio/readPeaks' ;
import waitForEvent                from '../events/waitForEvent' ;
import mediaKind , { MEDIA_KINDS } from '../files/mediaKind' ;
import readImageSize               from '../images/readImageSize' ;
import readMediaError              from '../players/readMediaError' ;
import { MEDIA_ERRORS }            from '../players/mediaErrors' ;

import mediaDuration from './info/mediaDuration' ;
import posterTimes   from './info/posterTimes' ;
import videoPoster   from './info/videoPoster' ;

/**
 * What can be asked for.
 * @type {Readonly<{ DIMENSIONS : string , DURATION : string , PAGES : string , PEAKS : string , POSTER : string }>}
 */
export const MEDIA_FACTS = Object.freeze( { DIMENSIONS : 'dimensions' , DURATION : 'duration' , PAGES : 'pages' , PEAKS : 'peaks' , POSTER : 'poster' } ) ;

const { DIMENSIONS , DURATION , PAGES , PEAKS , POSTER } = MEDIA_FACTS ;

const ALL = Object.freeze( Object.values( MEDIA_FACTS ) ) ;

/**
 * The errors that speak of the file, not of the way to it.
 */
const UNREADABLE = Object.freeze( [ MEDIA_ERRORS.DECODE , MEDIA_ERRORS.UNSUPPORTED ] ) ;

/**
 * The containers whose images any browser that opens them can show : without an
 * image, they hold a sound. In an MP4, it may be a format the browser does not know.
 */
const OPEN_CONTAINER = /^video\/(webm|ogg)|\.(webm|ogv|ogg)$/i ;

/** Three decimals draw any bar, and weigh five times less than the whole number. */
const PRECISION = 1000 ;

const round = value => Math.round( value * PRECISION ) / PRECISION ;

/**
 * The file name of an address.
 *
 * @param {Blob|string} source
 * @returns {string}
 */
const nameOf = source => ( typeof source === 'string' ? source.split( /[?#]/ )[ 0 ].split( '/' ).pop() : source.name ) || 'media' ;

/**
 * The facts of an image.
 *
 * @param {Blob|string} source
 * @param {AbortSignal} [signal]
 * @returns {Promise<{ height : number , width : number }>}
 */
const readImage = async ( source , signal ) =>
{
    if ( typeof source !== 'string' )
    {
        return readImageSize( source ) ;
    }

    const answer = await fetch( source , { signal } ) ;

    if ( !answer.ok )
    {
        throw new Error( `The image could not be read : ${ answer.status }.` ) ;
    }

    return readImageSize( await answer.blob() ) ;
} ;

const readMediaInfo = async ( source ,
{
    pdf ,
    peaksCount       = PEAKS_COUNT ,
    peaksMaxDuration = 1800 ,
    posterSize       = 1280 ,
    posterTime ,
    read             = ALL ,
    signal ,
    timeout          = 15000 ,
    type ,
} = {} ) =>
{
    signal?.throwIfAborted() ;

    // What fails is left out, unless the host has stopped everything.
    const attempt = async task =>
    {
        try
        {
            return await task() ;
        }
        catch
        {
            signal?.throwIfAborted() ;
            return undefined ;
        }
    } ;

    const wants = fact => read.includes( fact ) ;

    const local = typeof source !== 'string' ;

    const kind = mediaKind( local ? { fileName : source.name , type : type ?? source.type } : { src : source , type } ) ;

    if ( kind === MEDIA_KINDS.IMAGE )
    {
        return ( wants( DIMENSIONS ) && await attempt( () => readImage( source , signal ) ) ) || {} ;
    }

    if ( kind === MEDIA_KINDS.PDF )
    {
        if ( !pdf || !( wants( PAGES ) || wants( POSTER ) ) )
        {
            return {} ;
        }

        const { pages , poster } = await attempt( () => pdf( source , { name : nameOf( source ) , poster : wants( POSTER ) , posterSize , signal } ) ) ?? {} ;

        return { ...wants( PAGES ) && pages && { pages } , ...poster && { poster } } ;
    }

    if ( kind !== MEDIA_KINDS.AUDIO && kind !== MEDIA_KINDS.VIDEO )
    {
        return {} ;
    }

    const video = kind === MEDIA_KINDS.VIDEO ;
    const until = Date.now() + timeout ;
    const wait  = () => ( { signal , timeout : until - Date.now() } ) ;

    const url     = local ? URL.createObjectURL( source ) : source ;
    const element = document.createElement( kind ) ;

    const info = {} ;

    try
    {
        const opened = waitForEvent( element , 'loadedmetadata' , wait() ) ;

        element.muted       = true ;
        element.playsInline = true ;
        element.preload     = video && wants( POSTER ) ? 'auto' : 'metadata' ;

        if ( !local )
        {
            // Without it, an image of the video could not be read back.
            element.crossOrigin = 'anonymous' ;
        }

        element.src = url ;
        element.load() ;

        if ( !await attempt( () => opened ) )
        {
            // The same code says « unknown format » and « no answer » : only a file here is surely the first.
            return local && UNREADABLE.includes( readMediaError( element.error )?.code ) ? { playable : false } : {} ;
        }

        const shown = video && element.videoWidth > 0 ;
        const heard = !video || ( !shown && ( OPEN_CONTAINER.test( type ?? source.type ?? '' ) || OPEN_CONTAINER.test( nameOf( source ) ) ) ) ;

        // The sound of a video can be known where its images are not.
        info.playable = shown || heard ;

        if ( video && heard )
        {
            info.kind = MEDIA_KINDS.AUDIO ;
        }

        const duration = await attempt( () => mediaDuration( element , wait() ) ) ;

        if ( wants( DURATION ) && duration )
        {
            info.duration = duration ;
        }

        if ( shown )
        {
            if ( wants( DIMENSIONS ) )
            {
                info.height = element.videoHeight ;
                info.width  = element.videoWidth ;
            }

            if ( wants( POSTER ) )
            {
                const times  = posterTime === undefined ? posterTimes( duration ) : [ posterTime ] ;
                const poster = await attempt( () => videoPoster( element , { name : nameOf( source ) , signal , size : posterSize , times , until } ) ) ;

                if ( poster )
                {
                    info.poster = poster ;
                }
            }
        }

        if ( heard && wants( PEAKS ) && duration <= peaksMaxDuration )
        {
            const peaks = await attempt( () => readPeaks( source , { count : peaksCount , signal } ) ) ;

            if ( peaks?.length > 0 )
            {
                info.peaks = peaks.map( round ) ;
            }
        }

        return info ;
    }
    finally
    {
        // The browser lets go of the file, and of its decoder.
        element.removeAttribute( 'src' ) ;
        element.load() ;

        if ( local )
        {
            URL.revokeObjectURL( url ) ;
        }
    }
} ;

export default readMediaInfo ;
