import niceStep from './niceStep' ;

/**
 * The graduations of a chart axis that covers `low..high` : about `count`
 * marks, a « round » step apart (1, 2 or 5 times a power of ten), the first at
 * or below `low`, the last at or above `high` — never fewer than two.
 *
 * @module core/numbers/niceTicks
 *
 * @param {number} low
 * @param {number} high
 * @param {Object} [options]
 * @param {number} [options.count=6]   - The number of steps wished ; the step is rounded up, so there may be fewer.
 * @param {number} [options.minStep=0] - The smallest step allowed — `1` for counts, which have no halves.
 *
 * @returns {number[]} `[]` when a bound is not a finite number or `low` is above `high`.
 *
 * @example
 * ```js
 * import niceTicks from 'oihana-next-ui/core/numbers/niceTicks' ;
 *
 * niceTicks( 0 , 87 ) ;                  // [ 0 , 20 , 40 , 60 , 80 , 100 ]
 * niceTicks( 0 , 3 , { minStep : 1 } ) ; // [ 0 , 1 , 2 , 3 ]
 * niceTicks( 0 , 0.9 ) ;                 // [ 0 , 0.2 , 0.4 , 0.6 , 0.8 , 1 ]
 * ```
 */
const niceTicks = ( low , high , { count = 6 , minStep = 0 } = {} ) =>
{
    if ( !Number.isFinite( low ) || !Number.isFinite( high ) || low > high || !( count > 0 ) )
    {
        return [] ;
    }

    const floor = Number.isFinite( minStep ) && minStep > 0 ? minStep : 0 ;
    const span  = Math.max( high - low , floor ) || Math.abs( high ) || 1 ;
    const step  = Math.max( niceStep( span / count ) , floor ) ;

    const decimals = Math.max( 0 , -Math.floor( Math.log10( step ) ) ) + 1 ;
    const round    = value => Number( value.toFixed( decimals ) ) ;

    const first = Math.floor( low / step ) ;
    const last  = Math.max( Math.ceil( high / step ) , first + 1 ) ;

    const ticks = [] ;

    for ( let index = first ; index <= last ; index++ )
    {
        ticks.push( round( index * step ) ) ;
    }

    return ticks ;
} ;

export default niceTicks ;
