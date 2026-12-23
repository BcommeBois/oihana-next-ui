import padTo2Digits from 'vegas-js-core/src/numbers/padTo2Digits' ;

const SECONDS_PER_HOUR = 3600 ;

const SECONDS_PER_MINUTE = 60 ;

/**
 * What a time that is not known shows.
 * @type {string}
 */
const UNKNOWN = '--:--' ;

/**
 * A position or a duration as a player shows it : `0:33`, `4:10`, `1:02:03`.
 *
 * @module helpers/players/formatMediaTime
 *
 * @param {?number} seconds - `null` when unknown.
 * @param {?number} [duration] - The whole : past an hour, the position shows its hours too, and does not change width on the way.
 * @returns {string}
 *
 * @example
 * ```js
 * formatMediaTime( 250.4 ) ;     // '4:10'
 * formatMediaTime( 12 , 7200 ) ; // '0:00:12'
 * formatMediaTime( null ) ;      // '--:--'
 * ```
 */
const formatMediaTime = ( seconds , duration = seconds ) =>
{
    if ( !Number.isFinite( seconds ) || seconds < 0 )
    {
        return UNKNOWN ;
    }

    const whole   = Math.floor( seconds ) ;
    const hours   = Math.floor( whole / SECONDS_PER_HOUR ) ;
    const minutes = Math.floor( whole / SECONDS_PER_MINUTE ) % SECONDS_PER_MINUTE ;
    const rest    = padTo2Digits( whole % SECONDS_PER_MINUTE ) ;

    return hours > 0 || duration >= SECONDS_PER_HOUR
        ? `${ hours }:${ padTo2Digits( minutes ) }:${ rest }`
        : `${ minutes }:${ rest }` ;
} ;

export default formatMediaTime ;
