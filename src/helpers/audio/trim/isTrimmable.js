import mediaKind , { MEDIA_KINDS } from '../../files/mediaKind' ;

/**
 * The formats `trimSound` writes. A WebM, an MP4 and an Ogg may be named as a video, whatever they hold.
 */
const TYPES = /^(audio|video)\/(x-|vnd\.)?(aac|aacp|flac|m4a|mp3|mp4|mpeg|ogg|opus|pn-wav|wav|wave|webm)(;|$)/i ;

const NAMES = /\.(aac|flac|m4a|mp3|mp4|oga|ogg|opus|wav|webm)$/i ;

/**
 * Whether a file is a sound that {@link module:helpers/audio/trimSound} can cut, by its type
 * or by its name : it is not opened.
 *
 * @module helpers/audio/trim/isTrimmable
 *
 * @param {{ name? : string , type? : string }} [file]
 * @param {string} [kind] - What is known of it already, the `kind` of {@link module:helpers/media/readMediaInfo}.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isTrimmable( { name : 'harbour.mp3' , type : '' } ) ; // true
 * isTrimmable( { name : 'voice.webm' , type : 'video/webm' } , 'audio' ) ; // true
 * ```
 */
const isTrimmable = ( file , kind ) =>
{
    if ( !file || ( kind ?? mediaKind( { fileName : file.name , type : file.type } ) ) !== MEDIA_KINDS.AUDIO )
    {
        return false ;
    }

    return file.type ? TYPES.test( file.type ) : NAMES.test( file.name ?? '' ) ;
} ;

export default isTrimmable ;
