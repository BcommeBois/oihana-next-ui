import formatNumber from '../numbers/formatNumber' ;

const SECONDS_PER_HOUR = 3600 ;

const SECONDS_PER_MINUTE = 60 ;

const LONG_UNIT = Object.freeze( { style : 'unit' , unitDisplay : 'long' } ) ;

/**
 * A position or a duration in words, for a screen reader : `4:10` would be read
 * as a time of the day.
 *
 * @module helpers/players/spokenMediaTime
 *
 * @param {?number} seconds
 * @param {string} [locale] - Where the units take their words.
 * @returns {string} Empty when the time is not known.
 *
 * @example
 * ```js
 * spokenMediaTime( 83 , 'fr-FR' ) ; // '1 minute 23 secondes'
 * ```
 */
const spokenMediaTime = ( seconds , locale ) =>
{
    if ( !Number.isFinite( seconds ) || seconds < 0 )
    {
        return '' ;
    }

    const whole = Math.floor( seconds ) ;

    const parts =
    [
        [ 'hour'   , Math.floor( whole / SECONDS_PER_HOUR ) ] ,
        [ 'minute' , Math.floor( whole / SECONDS_PER_MINUTE ) % SECONDS_PER_MINUTE ] ,
        [ 'second' , whole % SECONDS_PER_MINUTE ] ,
    ] ;

    return parts
        .filter( ( [ unit , value ] ) => value > 0 || ( unit === 'second' && whole === 0 ) )
        .map( ( [ unit , value ] ) => formatNumber( value , locale , { ...LONG_UNIT , unit } ) )
        .join( ' ' ) ;
} ;

export default spokenMediaTime ;
