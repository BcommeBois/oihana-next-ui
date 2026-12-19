/**
 * Whether a schema.org thing carries a yes / no `additionalProperty` set to
 * yes : a `PropertyValue` with this `propertyID` and the value `true`.
 *
 * Only the boolean `true` counts — not `'true'`, not `1`.
 *
 * @module core/schema/hasAdditionalFlag
 *
 * @param {?Object} thing      - `{ additionalProperty : [ { propertyID , value } ] }`.
 * @param {string}  propertyID
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * import hasAdditionalFlag from 'oihana-next-ui/core/schema/hasAdditionalFlag' ;
 *
 * const site = { additionalProperty : [ { propertyID : 'main' , value : true } ] } ;
 *
 * hasAdditionalFlag( site , 'main' ) ;    // true
 * hasAdditionalFlag( site , 'billing' ) ; // false
 * ```
 */
const hasAdditionalFlag = ( thing , propertyID ) =>
    Array.isArray( thing?.additionalProperty )
    && thing.additionalProperty.some( property => property?.propertyID === propertyID && property?.value === true ) ;

export default hasAdditionalFlag ;
