/**
 * The events of a `<video>` or an `<audio>` after which its state may have
 * changed. None carries the state : each one only says to read the tag again.
 *
 * @module helpers/players/mediaEvents
 *
 * @type {Readonly<Object<string, string>>}
 */
export const MEDIA_EVENTS = Object.freeze(
{
    CAN_PLAY          : 'canplay' ,
    CAN_PLAY_THROUGH  : 'canplaythrough' ,
    DURATION_CHANGE   : 'durationchange' ,
    EMPTIED           : 'emptied' ,
    ENDED             : 'ended' ,
    ENTER_PIP         : 'enterpictureinpicture' ,
    ERROR             : 'error' ,
    LEAVE_PIP         : 'leavepictureinpicture' ,
    LOADED_DATA       : 'loadeddata' ,
    LOADED_METADATA   : 'loadedmetadata' ,
    LOAD_START        : 'loadstart' ,
    PAUSE             : 'pause' ,
    PLAY              : 'play' ,
    PLAYING           : 'playing' ,
    PROGRESS          : 'progress' ,
    RATE_CHANGE       : 'ratechange' ,
    SEEKED            : 'seeked' ,
    SEEKING           : 'seeking' ,
    STALLED           : 'stalled' ,
    SUSPEND           : 'suspend' ,
    TIME_UPDATE       : 'timeupdate' ,
    VOLUME_CHANGE     : 'volumechange' ,
    WAITING           : 'waiting' ,
    WEBKIT_BEGIN_FULL : 'webkitbeginfullscreen' ,
    WEBKIT_END_FULL   : 'webkitendfullscreen' ,
} ) ;

/**
 * The events of the list of captions of a tag : one chosen, added or taken away.
 *
 * @type {ReadonlyArray<string>}
 */
export const CAPTION_EVENTS = Object.freeze( [ 'addtrack' , 'change' , 'removetrack' ] ) ;
