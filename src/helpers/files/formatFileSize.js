import getNumberFormat from '../numbers/getNumberFormat' ;

const UNITS = [ 'byte' , 'kilobyte' , 'megabyte' , 'gigabyte' ] ;

/**
 * An English locale, whatever its region.
 * @type {RegExp}
 */
const ENGLISH = /^en(-|$)/ ;

/**
 * A weight in bytes, written the way the locale writes it : `7,2 Mo` in
 * French, `7.2 MB` in English.
 *
 * Steps of 1024 — the way a system counts a file. Bytes and kilobytes whole,
 * a decimal from megabytes on.
 *
 * English has no short form for bytes : `Intl` writes the word, always in the
 * singular (`218 byte`). They are then written in full, `218 bytes`.
 *
 * @module helpers/files/formatFileSize
 *
 * @param {number} bytes
 * @param {string} [locale] - A BCP 47 tag.
 * @returns {string}
 *
 * @example
 * ```js
 * formatFileSize( 7549747 , 'en-US' ) ; // '7.2 MB'
 * formatFileSize( 2048 , 'fr-FR' ) ;    // '2 ko'
 * formatFileSize( 218 , 'en-US' ) ;     // '218 bytes'
 * ```
 */
const formatFileSize = ( bytes , locale ) =>
{
    let value = Math.max( 0 , Number( bytes ) || 0 ) ;
    let unit  = 0 ;

    while ( value >= 1024 && unit < UNITS.length - 1 )
    {
        value /= 1024 ;
        unit++ ;
    }

    const options = { maximumFractionDigits : unit >= 2 ? 1 : 0 , style : 'unit' , unit : UNITS[ unit ] , unitDisplay : 'short' } ;

    let formatter = getNumberFormat( locale , options ) ;

    if ( unit === 0 && ENGLISH.test( formatter.resolvedOptions().locale ) )
    {
        formatter = getNumberFormat( locale , { ...options , unitDisplay : 'long' } ) ;
    }

    return formatter.format( value ) ;
} ;

export default formatFileSize ;
