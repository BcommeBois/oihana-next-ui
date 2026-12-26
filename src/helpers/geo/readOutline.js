import parseGeoShape from './parseGeoShape' ;

/**
 * What a zone is made of, to measure it : a radius for a circle, its rings otherwise.
 *
 * @module helpers/geo/readOutline
 *
 * @param {Object} shape - A `GeoShape`, a `Place` holding one in `geo`, or a GeoJSON `Feature`.
 * @returns {{ radius : number }|{ rings : Array<Array<{ latitude : number , longitude : number }>> }|null} The first ring is the outside, the others are holes. `null` when it is not an area.
 */
const readOutline = shape =>
{
    const { geometry , properties } = ( shape?.type === 'Feature' ? shape : parseGeoShape( shape?.geo ?? shape ) ) ?? {} ;

    if ( geometry?.type === 'Point' && properties?.radius > 0 )
    {
        return { radius : properties.radius } ;
    }

    return geometry?.type === 'Polygon'
        ? { rings : geometry.coordinates.map( ring => ring.map( ( [ longitude , latitude ] ) => ( { latitude , longitude } ) ) ) }
        : null ;
} ;

export default readOutline ;
