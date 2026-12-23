import decodeText from '../files/decodeText' ;

import srtToVtt from './srtToVtt' ;

/**
 * Past this weight, in bytes, it is no captions : those of a long film weigh 200 KB.
 * @type {number}
 */
const HEAVIEST = 5 * 1024 * 1024 ;

const VTT = 'text/vtt' ;

/**
 * A captions file, `.srt` or `.vtt`, as a `.vtt` in UTF-8, ready to be sent. The
 * accents of an old Windows file are read.
 *
 * @module helpers/players/toVttFile
 *
 * @param {Blob} file
 * @returns {Promise<?File>} `null` when it holds no caption.
 *
 * @example
 * ```js
 * const captions = await toVttFile( input.files[ 0 ] ) ; // harbour.fr.srt → harbour.fr.vtt
 * ```
 */
const toVttFile = async file =>
{
    if ( file.size > HEAVIEST )
    {
        return null ;
    }

    const text = srtToVtt( decodeText( new Uint8Array( await file.arrayBuffer() ) ) ) ;

    return text === null ? null : new File( [ text ] , `${ ( file.name ?? 'captions' ).replace( /\.[^.]*$/ , '' ) }.vtt` , { type : VTT } ) ;
} ;

export default toVttFile ;
