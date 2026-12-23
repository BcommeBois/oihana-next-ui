import getNumberFormat from '../numbers/getNumberFormat' ;

/** From the longest to the shortest, in seconds. */
const UNITS =
[
    [ 'day'    , 86_400 ] ,
    [ 'hour'   , 3_600 ] ,
    [ 'minute' , 60 ] ,
    [ 'second' , 1 ] ,
] ;

/**
 * Writes a length of time in words — `1 h 30 min`, `2 days`.
 *
 * @module helpers/date/formatDuration
 *
 * @param {number}  ms     - The length, in milliseconds.
 * @param {?string} locale - A BCP 47 tag or a language code.
 *
 * @returns {string} `''` for a length that is negative, or not a number.
 *
 * @example
 * ```js
 * formatDuration( 5_400_000 , 'fr' ) ; // '1 h 30 min'
 * formatDuration( 5_400_000 , 'en' ) ; // '1 hr 30 min'
 * ```
 */
const formatDuration = ( ms , locale ) =>
{
    if ( !Number.isFinite( ms ) || ms < 0 )
    {
        return '' ;
    }

    const write = ( number , unit ) => getNumberFormat( locale , { style : 'unit' , unit , unitDisplay : 'short' } ).format( number ) ;

    const parts = [] ;

    let left = Math.round( ms / 1000 ) ;

    for ( const [ unit , seconds ] of UNITS )
    {
        const number = Math.floor( left / seconds ) ;

        if ( number > 0 )
        {
            parts.push( write( number , unit ) ) ;
            left -= number * seconds ;
        }
    }

    return parts.length > 0 ? parts.join( ' ' ) : write( 0 , 'minute' ) ;
} ;

export default formatDuration ;
