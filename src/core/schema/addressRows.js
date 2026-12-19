import textOf from './textOf' ;

/**
 * The fields of a schema.org `PostalAddress`, in reading order, and the
 * label of each when none is given.
 *
 * @type {ReadonlyArray<{ field : string , label : string , fallback : string }>}
 */
const FIELDS = Object.freeze(
[
    { field : 'name'            , label : 'name'       , fallback : 'Name'            } ,
    { field : 'streetAddress'   , label : 'street'     , fallback : 'Address'         } ,
    { field : 'extendedAddress' , label : 'extended'   , fallback : 'Additional line' } ,
    { field : 'postalCode'      , label : 'postalCode' , fallback : 'Postal code'     } ,
    { field : 'addressLocality' , label : 'city'       , fallback : 'City'            } ,
    { field : 'addressCountry'  , label : 'country'    , fallback : 'Country'         } ,
] ) ;

/**
 * The rows of a label / value table for a schema.org `PostalAddress` : one row
 * per field that holds some text, in reading order (name, street, additional
 * line, postal code, locality, country).
 *
 * Each row carries the name of its field (`key`), for a list key or a copy
 * button.
 *
 * @module core/schema/addressRows
 *
 * @param {?Object} address
 * @param {Object}  [labels] - `{ name? , street? , extended? , postalCode? , city? , country? }` ; English words for the ones left out.
 *
 * @returns {Array<{ key : string , label : string , value : string }>} `[]` without an address.
 *
 * @example
 * ```js
 * import addressRows from 'oihana-next-ui/core/schema/addressRows' ;
 *
 * addressRows( { streetAddress : '12 Rue des Lilas' , addressLocality : 'Paris' } , { city : 'Ville' } ) ;
 * // [
 * //   { key : 'streetAddress'   , label : 'Address' , value : '12 Rue des Lilas' } ,
 * //   { key : 'addressLocality' , label : 'Ville'   , value : 'Paris' } ,
 * // ]
 * ```
 */
const addressRows = ( address , labels = {} ) =>
{
    if ( address === null || typeof address !== 'object' )
    {
        return [] ;
    }

    const rows = [] ;

    for ( const { field , label , fallback } of FIELDS )
    {
        const value = textOf( address[ field ] ) ;

        if ( value !== '' )
        {
            rows.push( { key : field , label : labels?.[ label ] ?? fallback , value } ) ;
        }
    }

    return rows ;
} ;

export default addressRows ;
