/**
 * The bases of a « round » step : 1, 2, 5, then 10 — times a power of ten.
 *
 * @type {ReadonlyArray<number>}
 */
const BASES = Object.freeze( [ 1 , 2 , 5 , 10 ] ) ;

/**
 * The smallest « round » step — 1, 2 or 5 times a power of ten — that is at
 * least `raw` : 0.2, 0.5, 1, 2, 5, 10, 20…
 *
 * @module core/numbers/niceStep
 *
 * @param {number} raw - A positive number.
 * @returns {number} `NaN` when `raw` is not a positive finite number.
 *
 * @example
 * ```js
 * import niceStep from 'oihana-next-ui/core/numbers/niceStep' ;
 *
 * niceStep( 3.4 ) ;  // 5
 * niceStep( 17 ) ;   // 20
 * niceStep( 0.03 ) ; // 0.05
 * ```
 */
const niceStep = raw =>
{
    if ( !Number.isFinite( raw ) || raw <= 0 )
    {
        return Number.NaN ;
    }

    const exponent  = Math.floor( Math.log10( raw ) ) ;
    const magnitude = 10 ** exponent ;
    const decimals  = Math.max( 0 , -exponent ) ;

    for ( const base of BASES )
    {
        const step = Number( ( base * magnitude ).toFixed( decimals ) ) ;

        if ( step >= raw )
        {
            return step ;
        }
    }

    return 10 * magnitude ;
} ;

export default niceStep ;
