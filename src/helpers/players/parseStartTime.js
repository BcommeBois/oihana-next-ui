const CLOCK = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i ;

const SECONDS_PER_HOUR   = 3600 ;
const SECONDS_PER_MINUTE = 60 ;

/**
 * The seconds a shared address starts at : `90`, `90s`, `1m30s`, `1h2m3s`.
 *
 * @module helpers/players/parseStartTime
 *
 * @param {?string} value
 * @returns {number|undefined} `undefined` for nothing, for `0` and for what is not a time.
 *
 * @example
 * ```js
 * parseStartTime( '1m30s' ) ; // 90
 * ```
 */
const parseStartTime = value =>
{
    const parts = value ? CLOCK.exec( value.trim() ) : null ;

    if ( !parts )
    {
        return undefined ;
    }

    const [ , hours = 0 , minutes = 0 , seconds = 0 ] = parts ;

    return Number( hours ) * SECONDS_PER_HOUR + Number( minutes ) * SECONDS_PER_MINUTE + Number( seconds ) || undefined ;
} ;

export default parseStartTime ;
