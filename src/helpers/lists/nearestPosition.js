/**
 * Where a rank stands among the ranks kept from a list : its own position, else
 * the one of the next rank kept, else the last.
 *
 * @module helpers/lists/nearestPosition
 *
 * @param {number[]} ranks - In ascending order.
 * @param {number} rank
 * @returns {number} `0` when nothing is kept.
 *
 * @example
 * ```js
 * nearestPosition( [ 0 , 2 , 5 ] , 2 ) ; // 1
 * nearestPosition( [ 0 , 2 , 5 ] , 3 ) ; // 2
 * nearestPosition( [ 0 , 2 , 5 ] , 9 ) ; // 2
 * ```
 */
const nearestPosition = ( ranks , rank ) =>
{
    const position = ranks.findIndex( kept => kept >= rank ) ;

    return position < 0 ? Math.max( 0 , ranks.length - 1 ) : position ;
} ;

export default nearestPosition ;
