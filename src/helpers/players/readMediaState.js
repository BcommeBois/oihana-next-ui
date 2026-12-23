import canRequestFullscreen from '../fullscreen/canRequestFullscreen' ;
import getFullscreenElement from '../fullscreen/getFullscreenElement' ;

import canPictureInPicture from './canPictureInPicture' ;
import captionTracks , { SHOWING } from './captionTracks' ;
import isNativeFullscreen  from './isNativeFullscreen' ;
import isPictureInPicture  from './isPictureInPicture' ;
import isVideoElement      from './isVideoElement' ;
import readMediaError      from './readMediaError' ;

import { MEDIA_ERRORS } from './mediaErrors' ;

/**
 * `readyState` from which the duration and the dimensions are known.
 * @type {number}
 */
export const HAVE_METADATA = 1 ;

/**
 * `readyState` from which the playback can move on.
 * @type {number}
 */
const HAVE_FUTURE_DATA = 3 ;

/**
 * @typedef {Object} MediaState
 * @property {boolean} blocked - The browser refused to play without a gesture ; `false` again once it plays.
 * @property {number} bufferedEnd - Where the loaded part that holds the position ends, in seconds.
 * @property {boolean} canFullscreen
 * @property {boolean} canPictureInPicture
 * @property {?number} caption - The rank in `captions` of the one shown, or `null`.
 * @property {Array<{ label : string , language : string }>} captions - The captions and subtitles to choose from.
 * @property {boolean} canSetVolume - `false` on an iPhone and an iPad, where only the buttons of the device do.
 * @property {number} currentTime - In seconds.
 * @property {?number} duration - In seconds ; `null` when unknown or without end.
 * @property {boolean} ended
 * @property {?{ code : string , detail : string }} error - `code` is one of `MEDIA_ERRORS`.
 * @property {boolean} fullscreen - The player is fullscreen — not the application around it.
 * @property {boolean} muted
 * @property {boolean} paused
 * @property {boolean} pictureInPicture
 * @property {number} rate - The speed, `1` by default.
 * @property {boolean} ready - The duration and the dimensions are known.
 * @property {number} volume - From `0` to `1`.
 * @property {boolean} waiting - Asked to play, and short of data.
 */

const NO_CAPTIONS = Object.freeze( [] ) ;

/**
 * The state without a tag : on the server, at hydration, once detached.
 * @type {Readonly<MediaState>}
 */
export const IDLE_MEDIA_STATE = Object.freeze(
{
    blocked             : false ,
    bufferedEnd         : 0 ,
    canFullscreen       : false ,
    canPictureInPicture : false ,
    canSetVolume        : false ,
    caption             : null ,
    captions            : NO_CAPTIONS ,
    currentTime         : 0 ,
    duration            : null ,
    ended               : false ,
    error               : null ,
    fullscreen          : false ,
    muted               : false ,
    paused              : true ,
    pictureInPicture    : false ,
    rate                : 1 ,
    ready               : false ,
    volume              : 1 ,
    waiting             : false ,
} ) ;

/**
 * Where the loaded part that holds `time` ends. After a jump there are several
 * parts : the end of the last one would show as loaded what is not.
 *
 * @param {?TimeRanges} ranges
 * @param {number} time
 * @returns {number} `time` itself when nothing is loaded there.
 */
const readBufferedEnd = ( ranges , time ) =>
{
    for ( let index = 0 ; index < ( ranges?.length ?? 0 ) ; index++ )
    {
        if ( ranges.start( index ) <= time && time <= ranges.end( index ) )
        {
            return ranges.end( index ) ;
        }
    }

    return time ;
} ;

/**
 * Reads the whole state of a `<video>` or an `<audio>`, now.
 *
 * The tag knows its own state at any time : nothing is kept beside it that
 * could disagree, and what happened before anyone listened — a page rendered
 * by the server starts loading before React arrives — is read like the rest.
 * What the tag cannot tell comes through `options`.
 *
 * @module helpers/players/readMediaState
 *
 * @param {?HTMLMediaElement} element
 * @param {Object} [options]
 * @param {boolean} [options.blocked=false] - The last `play()` was refused.
 * @param {boolean} [options.canSetVolume=false]
 * @param {?Element} [options.container] - What goes fullscreen ; the tag itself by default.
 * @param {boolean} [options.noSource=false] - Every `<source>` was tried, and none could be read.
 * @param {?number} [options.pending] - A position asked for before the tag could go there.
 *
 * @returns {MediaState}
 */
const readMediaState = ( element , { blocked = false , canSetVolume = false , container = null , noSource = false , pending = null } = {} ) =>
{
    if ( !element )
    {
        return IDLE_MEDIA_STATE ;
    }

    const target      = container ?? element ;
    const video       = isVideoElement( element ) ;
    const currentTime = pending ?? element.currentTime ;
    const tracks      = captionTracks( element ) ;
    const shown       = tracks.findIndex( ( { mode } ) => mode === SHOWING ) ;
    const error       = readMediaError( element.error ) ?? ( noSource ? { code : MEDIA_ERRORS.UNSUPPORTED , detail : '' } : null ) ;

    return {
        blocked ,
        bufferedEnd         : readBufferedEnd( element.buffered , currentTime ) ,
        canFullscreen       : video && ( canRequestFullscreen( target ) || element.webkitSupportsFullscreen === true ) ,
        canPictureInPicture : canPictureInPicture( element ) ,
        canSetVolume ,
        caption             : shown < 0 ? null : shown ,
        captions            : tracks.length > 0 ? tracks.map( ( { label , language } ) => ( { label , language } ) ) : NO_CAPTIONS ,
        currentTime ,
        duration            : Number.isFinite( element.duration ) ? element.duration : null ,
        ended               : element.ended ,
        error ,
        fullscreen          : getFullscreenElement() === target || isNativeFullscreen( element ) ,
        muted               : element.muted ,
        paused              : element.paused ,
        pictureInPicture    : isPictureInPicture( element ) ,
        rate                : element.playbackRate ,
        ready               : element.readyState >= HAVE_METADATA ,
        volume              : element.volume ,
        waiting             : !element.paused && !element.ended && !error && element.readyState < HAVE_FUTURE_DATA ,
    } ;
} ;

export default readMediaState ;
