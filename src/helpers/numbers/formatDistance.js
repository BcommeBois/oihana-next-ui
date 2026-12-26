import formatNumber from './formatNumber' ;

/** Three figures are enough to read a measure : 1.25, 12.4, 391. */
export const digitsOf = value => ( value < 10 ? 2 : value < 100 ? 1 : 0 ) ;

const METRES_PER_KILOMETRE = 1000 ;

/**
 * A distance, in metres or in kilometres.
 *
 * @module helpers/numbers/formatDistance
 *
 * @param {number} metres
 * @param {?string} locale - A BCP 47 tag (`fr-FR`) or a language code (`fr`).
 * @returns {string} Empty when there is nothing to format.
 *
 * @example
 * ```js
 * formatDistance( 850 , 'fr' ) ;   // '850 m'
 * formatDistance( 12440 , 'fr' ) ; // '12,4 km'
 * ```
 */
const formatDistance = ( metres , locale ) =>
{
    // Rounded first : 999.6 m is 1 km, not 1,000 m.
    const small = Math.round( metres ) < METRES_PER_KILOMETRE ;
    const value = small ? metres : metres / METRES_PER_KILOMETRE ;

    return formatNumber( value , locale ,
    {
        maximumFractionDigits : small ? 0 : digitsOf( value ) ,
        style                 : 'unit' ,
        unit                  : small ? 'meter' : 'kilometer' ,
    } ) ;
} ;

export default formatDistance ;
