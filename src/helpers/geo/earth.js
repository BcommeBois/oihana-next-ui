/**
 * The shape of the Earth the measures are made on : the ellipsoid of GPS, WGS 84.
 *
 * @module helpers/geo/earth
 */

/** The radius at the equator, in metres. */
export const EQUATOR = 6378137 ;

/** How much shorter the way to the poles is. */
export const FLATTENING = 1 / 298.257223563 ;

/** The radius of the ball that has the same surface as the Earth, in metres. */
export const EQUAL_AREA_RADIUS = 6371007.181 ;

/** @param {number} degrees */
export const toRadians = degrees => ( degrees * Math.PI ) / 180 ;

/** The way from one longitude to another, in degrees, by the shorter side : 179° to -179° is 2°. */
export const turn = ( from , to ) =>
{
    const way = to - from ;

    // Left as it is most of the time : any sum with 360 would round off what a small plot is made of.
    return way > 180 || way < -180 ? way - 360 * Math.round( way / 360 ) : way ;
} ;

/** Whether a point can be measured. */
export const isPoint = point => Number.isFinite( point?.latitude ) && Number.isFinite( point?.longitude ) ;
