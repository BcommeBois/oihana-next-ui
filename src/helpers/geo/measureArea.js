import { EQUAL_AREA_RADIUS , FLATTENING , isPoint , toRadians , turn } from './earth' ;

const SQUARED      = FLATTENING * ( 2 - FLATTENING ) ;
const ECCENTRICITY = Math.sqrt( SQUARED ) ;

/** The surface from the equator up to a latitude, given by its sine. */
const surface = sine => sine / ( 1 - SQUARED * sine * sine ) + Math.atanh( ECCENTRICITY * sine ) / ECCENTRICITY ;

const HALF = surface( 1 ) ;

/** The same, as a share of the half of the Earth : it takes the place of the sine on a ball. */
const share = latitude => surface( Math.sin( toRadians( latitude ) ) ) / HALF ;

/**
 * The area inside points taken in order, the last one joined to the first.
 *
 * It is the area seen from above : a slope is not counted.
 *
 * The sides must not cross : the halves of an eight are taken away from each other.
 * {@link module:helpers/geo/isCrossed} says when they do.
 *
 * @module helpers/geo/measureArea
 *
 * @param {Array<{ latitude : number , longitude : number }>} points - One that is not a position is skipped.
 * @returns {number} In square metres, 0 under three points.
 *
 * @example
 * ```js
 * formatArea( measureArea( corners ) , 'en' ) ; // '3.2 ha'
 * ```
 */
const measureArea = points =>
{
    const corners = ( points ?? [] ).filter( isPoint ) ;

    if ( corners.length < 3 )
    {
        return 0 ;
    }

    const sum = corners.reduce( ( total , from , rank ) =>
    {
        const to = corners[ ( rank + 1 ) % corners.length ] ;

        return total + toRadians( turn( from.longitude , to.longitude ) )
            * ( 2 + share( from.latitude ) + share( to.latitude ) ) ;
    }
    , 0 ) ;

    return Math.abs( sum * EQUAL_AREA_RADIUS * EQUAL_AREA_RADIUS / 2 ) ;
} ;

export default measureArea ;
