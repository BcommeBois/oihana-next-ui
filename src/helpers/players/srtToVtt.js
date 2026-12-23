/**
 * Turns SubRip captions (`.srt`) into WebVTT, the only format a browser reads.
 *
 * Bold, italic and underline are kept ; the colours and the places some files
 * carry are not. A text that is already WebVTT comes back as it is.
 *
 * @module helpers/players/srtToVtt
 *
 * @param {string} text
 * @returns {?string} `null` when no caption was found.
 *
 * @example
 * ```js
 * srtToVtt( '1\n00:00:01,000 --> 00:00:02,500\nHello' ) ;
 * // 'WEBVTT\n\n00:00:01.000 --> 00:00:02.500\nHello\n'
 * ```
 */

/** The mark some editors write at the start of a text. */
const BYTE_ORDER_MARK = /^\uFEFF/ ;

const WEBVTT = /^WEBVTT(?=\s|$)/ ;

const TIMING = /^\s*(\d{1,3}):(\d{1,2}):(\d{1,2})[,.](\d{1,3})\s*-->\s*(\d{1,3}):(\d{1,2}):(\d{1,2})[,.](\d{1,3})/ ;

const NUMBER = /^\s*\d+\s*$/ ;

/** `{\an8}` : where to write, for other players. */
const PLACE = /\{\\[^}]*\}/g ;

const KEPT_TAG = /^<\/?[biu]>$/i ;

const TAG = /<\/?(?:font|[biu])\b[^>]*>/gi ;

const ENTITY = /&(?!(?:amp|gt|lrm|lt|nbsp|rlm);)/g ;

/**
 * @param {string[]} parts - Hours, minutes, seconds and the fraction.
 * @returns {string}
 */
const timeOf = ( [ hours , minutes , seconds , fraction ] ) =>
    `${ hours.padStart( 2 , '0' ) }:${ minutes.padStart( 2 , '0' ) }:${ seconds.padStart( 2 , '0' ) }.${ fraction.padEnd( 3 , '0' ) }` ;

/**
 * The words between two tags : `<` and `&` mean something in WebVTT.
 *
 * @param {string} words
 * @returns {string}
 */
const escapeWords = words => words.replace( ENTITY , '&amp;' ).replaceAll( '<' , '&lt;' ).replaceAll( '>' , '&gt;' ) ;

/**
 * One line of a caption.
 *
 * @param {string} line
 * @returns {string}
 */
const lineOf = line =>
{
    const clean = line.replace( PLACE , '' ) ;

    let written = '' ;
    let from    = 0 ;

    for ( const { 0 : tag , index } of clean.matchAll( TAG ) )
    {
        written += escapeWords( clean.slice( from , index ) ) + ( KEPT_TAG.test( tag ) ? tag.toLowerCase() : '' ) ;
        from     = index + tag.length ;
    }

    return ( written + escapeWords( clean.slice( from ) ) ).trim() ;
} ;

const srtToVtt = text =>
{
    const lines = String( text ?? '' ).replace( BYTE_ORDER_MARK , '' ).split( /\r\n|\r|\n/ ) ;

    if ( WEBVTT.test( lines[ 0 ] ) )
    {
        return lines.join( '\n' ) ;
    }

    const cues = [] ;

    for ( const line of lines )
    {
        const found = TIMING.exec( line ) ;

        if ( found )
        {
            // The line above is the number of this caption, not the end of the one before.
            const before = cues.at( -1 )?.lines ;

            if ( before && NUMBER.test( before.at( -1 ) ?? '' ) && ( before.length === 1 || before.at( -2 ).trim() === '' ) )
            {
                before.pop() ;
            }

            cues.push( { lines : [] , times : `${ timeOf( found.slice( 1 , 5 ) ) } --> ${ timeOf( found.slice( 5 , 9 ) ) }` } ) ;
        }
        else
        {
            cues.at( -1 )?.lines.push( line ) ;
        }
    }

    // An empty line would end the caption.
    const written = cues
        .map( cue => ( { ...cue , lines : cue.lines.map( lineOf ).filter( Boolean ) } ) )
        .filter( cue => cue.lines.length > 0 )
        .map( cue => `${ cue.times }\n${ cue.lines.join( '\n' ) }\n` ) ;

    return written.length > 0 ? `WEBVTT\n\n${ written.join( '\n' ) }` : null ;
} ;

export default srtToVtt ;
