/**
 * A line serie of a chart (nivo's `{ id , data : [ { x , y } ] }`) from a row of
 * values — twelve months, seven days —, with **gaps** where a value is
 * missing.
 *
 * A value that is not a finite number becomes `y : null`, never `0` : a
 * missing measurement drawn as zero is the most common way a chart ends up
 * lying, and nivo draws `null` as a break in the line. `upTo` cuts the serie
 * after an index — the last closed month of a running year — so that the
 * months to come are not drawn as a fall.
 *
 * @module helpers/charts/toLineSerie
 *
 * @param {string|number} id       - The serie's name, already translated ; a number is written as text.
 * @param {Array<*>}      values   - The values, in order.
 * @param {Object}        [options]
 * @param {Array<string>} [options.labels] - The `x` of each value ; its index when missing.
 * @param {number}        [options.upTo]   - The last index kept ; all of them without it.
 *
 * @returns {?{ id : string , data : Array<{ x : * , y : ?number }> }} `null` without values, or when `upTo` keeps none.
 *
 * @example
 * ```js
 * import toLineSerie from 'oihana-next-ui/helpers/charts/toLineSerie' ;
 *
 * toLineSerie( 2026 , [ 120 , null , 80 , 95 ] , { labels : [ 'Jan' , 'Feb' , 'Mar' , 'Apr' ] , upTo : 2 } ) ;
 * // { id : '2026' , data : [ { x : 'Jan' , y : 120 } , { x : 'Feb' , y : null } , { x : 'Mar' , y : 80 } ] }
 * ```
 */
const toLineSerie = ( id , values , { labels , upTo } = {} ) =>
{
    if ( !Array.isArray( values ) || values.length === 0 )
    {
        return null ;
    }

    const last = Number.isInteger( upTo ) ? Math.min( upTo , values.length - 1 ) : values.length - 1 ;

    if ( last < 0 )
    {
        return null ;
    }

    return {
        id   : String( id ) ,
        data : values.slice( 0 , last + 1 ).map( ( value , index ) => ( {
            x : labels?.[ index ] ?? index ,
            y : typeof value === 'number' && Number.isFinite( value ) ? value : null ,
        } ) ) ,
    } ;
} ;

export default toLineSerie ;
