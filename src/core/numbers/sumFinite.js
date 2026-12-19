/**
 * The sum of the finite numbers of a list between two indices, both included —
 * and `null`, not `0`, while none of them is finite.
 *
 * « No data » is not « zero » : a year whose months are all missing reads
 * « — », a year whose months sum to zero reads « 0 ». A gap (`null`, `NaN`, a
 * string) is skipped ; a real zero is added.
 *
 * @module core/numbers/sumFinite
 *
 * @param {Array<*>} values
 * @param {Object}   [range]
 * @param {number}   [range.from=0] - The first index read.
 * @param {number}   [range.to]     - The last index read ; the end of the list when left out. Beyond the end, the end.
 *
 * @returns {?number} `null` when `values` is not an array, the range is empty or not whole numbers, or nothing in it is finite.
 *
 * @example
 * ```js
 * import sumFinite from 'oihana-next-ui/core/numbers/sumFinite' ;
 *
 * sumFinite( [ 10 , null , 5 , 7 ] ) ;           // 22
 * sumFinite( [ 10 , null , 5 , 7 ] , { to : 1 } ) ; // 10
 * sumFinite( [ null , null ] ) ;                 // null — no data
 * sumFinite( [ 0 , null ] ) ;                    // 0
 * ```
 */
const sumFinite = ( values , { from = 0 , to } = {} ) =>
{
    if ( !Array.isArray( values ) )
    {
        return null ;
    }

    const last = to === undefined ? values.length - 1 : to ;

    if ( !Number.isInteger( from ) || !Number.isInteger( last ) )
    {
        return null ;
    }

    let total = null ;

    for ( let index = Math.max( from , 0 ) ; index <= Math.min( last , values.length - 1 ) ; index++ )
    {
        const value = values[ index ] ;

        if ( Number.isFinite( value ) )
        {
            total = ( total ?? 0 ) + value ;
        }
    }

    return total ;
} ;

export default sumFinite ;
