import { isPoint , turn } from './earth' ;

/** On which side of the line from `a` to `b` the point `c` is. */
const side = ( a , b , c ) => Math.sign( ( b[ 0 ] - a[ 0 ] ) * ( c[ 1 ] - a[ 1 ] ) - ( b[ 1 ] - a[ 1 ] ) * ( c[ 0 ] - a[ 0 ] ) ) ;

const cross = ( a , b , c , d ) => side( a , b , c ) * side( a , b , d ) < 0 && side( c , d , a ) * side( c , d , b ) < 0 ;

/**
 * Whether two sides of a closed outline cross each other : its area then means nothing.
 *
 * @module helpers/geo/isCrossed
 *
 * @param {Array<{ latitude : number , longitude : number }>} points - The corners, in order.
 * @returns {boolean}
 */
const isCrossed = points =>
{
    const corners = ( points ?? [] ).filter( isPoint ) ;
    const start   = corners[ 0 ]?.longitude ;

    const flat = corners.map( ( { latitude , longitude } ) => [ turn( start , longitude ) , latitude ] ) ;
    const at   = rank => flat[ rank % flat.length ] ;

    return flat.some( ( a , i ) => flat.some( ( c , j ) => j > i && cross( a , at( i + 1 ) , c , at( j + 1 ) ) ) ) ;
} ;

export default isCrossed ;
