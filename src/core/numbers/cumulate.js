/**
 * The running total of a list : each item is the sum of the values up to it.
 * A value that is not a finite number adds nothing — the curve stays flat
 * through a gap.
 *
 * @module core/numbers/cumulate
 *
 * @param {Array<*>} values
 * @param {Object}   [options]
 * @param {number}   [options.to] - The last index of the series ; the end of the list when left out.
 *
 * @returns {number[]} `[]` when `values` is not an array or `to` is negative.
 *
 * @example
 * ```js
 * import cumulate from 'oihana-next-ui/core/numbers/cumulate' ;
 *
 * cumulate( [ 3 , null , 2 , 5 ] ) ;           // [ 3 , 3 , 5 , 10 ]
 * cumulate( [ 3 , null , 2 , 5 ] , { to : 1 } ) ; // [ 3 , 3 ]
 * cumulate( [ 4 , -1 ] ) ;                     // [ 4 , 3 ] — a negative value, a credit, lowers it
 * ```
 */
const cumulate = ( values , { to } = {} ) =>
{
    if ( !Array.isArray( values ) )
    {
        return [] ;
    }

    const last = to === undefined ? values.length - 1 : Math.min( to , values.length - 1 ) ;

    const series = [] ;

    let total = 0 ;

    for ( let index = 0 ; index <= last ; index++ )
    {
        const value = values[ index ] ;

        if ( Number.isFinite( value ) )
        {
            total += value ;
        }

        series.push( total ) ;
    }

    return series ;
} ;

export default cumulate ;
