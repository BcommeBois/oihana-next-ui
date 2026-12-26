import measureArea from './measureArea' ;
import readOutline from './readOutline' ;

/**
 * The area of a zone : a circle, a rectangle or a polygon. A slope is not counted.
 *
 * @module helpers/geo/measureShape
 *
 * @param {Object} shape - A `GeoShape`, a `Place` holding one in `geo`, or a GeoJSON `Feature`.
 * @returns {number|null} In square metres. `null` when it is not an area : a line, a point, or nothing.
 *
 * @example
 * ```js
 * measureShape( { circle : '48.7489 2.3606 4000' } ) ; // 50265482
 * ```
 */
const measureShape = shape =>
{
    const { radius , rings } = readOutline( shape ) ?? {} ;

    if ( radius )
    {
        return Math.PI * radius * radius ;
    }

    if ( !rings )
    {
        return null ;
    }

    const [ outside , ...holes ] = rings.map( measureArea ) ;

    return holes.reduce( ( total , hole ) => total - hole , outside ) ;
} ;

export default measureShape ;
