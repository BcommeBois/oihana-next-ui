import textOf from './textOf' ;

/**
 * The base of a Google Maps search link.
 *
 * @type {string}
 */
export const MAPS_SEARCH_URL = 'https://maps.google.com/?q=' ;

/**
 * A link that opens a place in Google Maps : by its coordinates when it has
 * them, else by its address.
 *
 * Coordinates of `0 , 0` are read as missing — the value a blank form leaves,
 * not a place in the Gulf of Guinea.
 *
 * @module core/schema/mapsHref
 *
 * @param {?Object} address - A schema.org `PostalAddress` : `{ streetAddress? , extendedAddress? , postalCode? , addressLocality? , addressCountry? }`.
 * @param {?Object} [geo]   - A schema.org `GeoCoordinates` : `{ latitude , longitude }`, numbers or numeric strings.
 *
 * @returns {?string} `null` when there is neither a place nor an address.
 *
 * @example
 * ```js
 * import mapsHref from 'oihana-next-ui/core/schema/mapsHref' ;
 *
 * mapsHref( null , { latitude : 48.8566 , longitude : 2.3522 } ) ; // 'https://maps.google.com/?q=48.8566,2.3522'
 * mapsHref( { streetAddress : '12 Rue des Lilas' , addressLocality : 'Paris' } ) ;
 * // 'https://maps.google.com/?q=12%20Rue%20des%20Lilas%20Paris'
 * ```
 */
const mapsHref = ( address , geo ) =>
{
    const latitude  = geo?.latitude  === null || geo?.latitude  === '' ? Number.NaN : Number( geo?.latitude ) ;
    const longitude = geo?.longitude === null || geo?.longitude === '' ? Number.NaN : Number( geo?.longitude ) ;

    if ( Number.isFinite( latitude ) && Number.isFinite( longitude ) && ( latitude !== 0 || longitude !== 0 ) )
    {
        return `${ MAPS_SEARCH_URL }${ latitude },${ longitude }` ;
    }

    const query = [
        address?.streetAddress ,
        address?.extendedAddress ,
        address?.postalCode ,
        address?.addressLocality ,
        address?.addressCountry ,
    ]
    .map( textOf )
    .filter( part => part !== '' )
    .join( ' ' ) ;

    return query === '' ? null : `${ MAPS_SEARCH_URL }${ encodeURIComponent( query ) }` ;
} ;

export default mapsHref ;
