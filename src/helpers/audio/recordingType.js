/**
 * What a browser may record a voice in, the one read in the most places first.
 */
const CANDIDATES = Object.freeze(
[
    { extension : 'm4a'  , mimeType : 'audio/mp4;codecs=mp4a.40.2' , type : 'audio/mp4'  } ,
    { extension : 'ogg'  , mimeType : 'audio/ogg;codecs=opus'      , type : 'audio/ogg'  } ,
    { extension : 'webm' , mimeType : 'audio/webm;codecs=opus'     , type : 'audio/webm' } ,
    { extension : 'm4a'  , mimeType : 'audio/mp4'                  , type : 'audio/mp4'  } ,
] ) ;

/**
 * The format this browser records a sound in : MP4 when it can, else Ogg, else WebM.
 *
 * @module helpers/audio/recordingType
 *
 * @returns {?{ extension : string , mimeType : string , type : string }} `mimeType` for the recorder, `type` for the file. `null` when it records nothing.
 *
 * @example
 * ```js
 * recordingType() ; // { extension : 'm4a' , mimeType : 'audio/mp4;codecs=mp4a.40.2' , type : 'audio/mp4' }
 * ```
 */
const recordingType = () => CANDIDATES.find( ( { mimeType } ) => globalThis.MediaRecorder?.isTypeSupported?.( mimeType ) ) ?? null ;

export default recordingType ;
