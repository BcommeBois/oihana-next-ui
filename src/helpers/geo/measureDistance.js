import { EQUATOR , FLATTENING , isPoint , toRadians , turn } from './earth' ;

/** The latitude as seen from the centre of the ellipsoid. */
const reduce = latitude => Math.atan( ( 1 - FLATTENING ) * Math.tan( toRadians( latitude ) ) ) ;

/** Lambert's formula : a way on a ball, corrected by the flattening. A few metres over thousands of kilometres. */
const between = ( from , to ) =>
{
    const start = reduce( from.latitude ) ;
    const end   = reduce( to.latitude ) ;

    const middle = ( start + end ) / 2 ;
    const half   = ( end - start ) / 2 ;
    const across = Math.sin( toRadians( turn( from.longitude , to.longitude ) ) / 2 ) ;

    const sine   = Math.sin( half ) ** 2 + Math.cos( start ) * Math.cos( end ) * across ** 2 ;
    const cosine = 1 - sine ;
    const angle  = 2 * Math.asin( Math.min( 1 , Math.sqrt( sine ) ) ) ;

    // The same point, or the other end of the Earth : nothing to correct by.
    if ( sine === 0 || cosine < 1e-9 )
    {
        return EQUATOR * angle ;
    }

    const x = ( angle - Math.sin( angle ) ) * ( Math.sin( middle ) * Math.cos( half ) ) ** 2 / cosine ;
    const y = ( angle + Math.sin( angle ) ) * ( Math.cos( middle ) * Math.sin( half ) ) ** 2 / sine ;

    return EQUATOR * ( angle - ( FLATTENING / 2 ) * ( x + y ) ) ;
} ;

/**
 * The length of a path, from its first point to its last, **as the crow flies** : not the road.
 *
 * @module helpers/geo/measureDistance
 *
 * @param {Array<{ latitude : number , longitude : number }>} points - One that is not a position is skipped.
 * @returns {number} In metres, 0 under two points.
 *
 * @example
 * ```js
 * measureDistance( [ { latitude : 48.8566 , longitude : 2.3522 } , { latitude : 45.764 , longitude : 4.8357 } ] ) ; // 392k
 * ```
 */
const measureDistance = points => ( points ?? [] )
    .filter( isPoint )
    .reduce( ( total , point , rank , all ) => ( rank === 0 ? 0 : total + between( all[ rank - 1 ] , point ) ) , 0 ) ;

export default measureDistance ;
