import measureDistance from './measureDistance' ;
import readOutline     from './readOutline' ;

/**
 * The length of the outside of a zone : what a fence around it would take. The holes are not counted.
 *
 * @module helpers/geo/measurePerimeter
 *
 * @param {Object|Array<{ latitude : number , longitude : number }>} shape - A `GeoShape`, a `Place` holding one in `geo`, a GeoJSON `Feature`, or the corners in order.
 * @returns {number|null} In metres. `null` when it is not an area : a line, two points, or nothing.
 *
 * @example
 * ```js
 * formatDistance( measurePerimeter( zone ) , 'fr' ) ; // '620 m'
 * ```
 */
const measurePerimeter = shape =>
{
    const { radius , rings } = ( Array.isArray( shape ) ? { rings : [ shape ] } : readOutline( shape ) ) ?? {} ;

    if ( radius )
    {
        return 2 * Math.PI * radius ;
    }

    const [ corners = [] ] = rings ?? [] ;

    // A ring that is closed already adds a way of nothing.
    return corners.length < 3 ? null : measureDistance( [ ...corners , corners[ 0 ] ] ) ;
} ;

export default measurePerimeter ;
