import formatMediaTime from '../../players/formatMediaTime' ;

/**
 * A moment of a sound to the tenth of a second : `0:03.2`.
 *
 * @module helpers/audio/trim/formatTrimTime
 *
 * @param {number} seconds
 * @param {string} [separator='.'] - Before the tenths, in the language of the page.
 * @returns {string}
 *
 * @example
 * ```js
 * formatTrimTime( 63.24 , ',' ) ; // '1:03,2'
 * ```
 */
const formatTrimTime = ( seconds , separator = '.' ) =>
{
    const tenths = Math.round( seconds * 10 ) ;

    return `${ formatMediaTime( Math.floor( tenths / 10 ) ) }${ separator }${ tenths % 10 }` ;
} ;

export default formatTrimTime ;
