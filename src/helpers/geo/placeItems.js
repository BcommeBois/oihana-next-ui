/**
 * Every item that has a position, in order, with its point and a key.
 *
 * What cannot be placed is dropped : a map and the list beside it then hold the
 * same points, under the same keys.
 *
 * @module helpers/geo/placeItems
 *
 * @param {Array} items - Places, `GeoCoordinates`, or anything `fromSchema` reads.
 * @param {Object} [options]
 * @param {'geo'|'flat'} [options.prefer] - Forwarded to `fromSchema`.
 * @returns {Array<{ id : string|number , item : * , point : Object }>} `id` is the item's `_key`, its `id`, or its rank.
 *
 * @example
 * ```js
 * placeItems( [ { id : 'a' , latitude : 48.85 , longitude : 2.35 } , { id : 'b' } ] ) ;
 * // → [ { id : 'a' , item : … , point : { latitude : 48.85 , longitude : 2.35 , … } } ]
 * ```
 */
import fromSchema from './fromSchema' ;

const placeItems = ( items , { prefer } = {} ) =>
{
    const placed = [] ;

    for ( const item of Array.isArray( items ) ? items : [] )
    {
        const point = fromSchema( item , { prefer } ) ;

        if ( point )
        {
            placed.push( { id : item._key ?? item.id ?? placed.length , item , point } ) ;
        }
    }

    return placed ;
} ;

export default placeItems ;
