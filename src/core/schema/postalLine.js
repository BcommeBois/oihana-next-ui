import textOf from './textOf' ;

/**
 * A schema.org `PostalAddress` on one line : the street, then the postal code
 * and the locality — `'12 Rue des Lilas, 75011 Paris'`. A missing part is left
 * out with its separator ; `''` when nothing is left.
 *
 * @module core/schema/postalLine
 *
 * @param {?Object} address - `{ streetAddress? , postalCode? , addressLocality? }`.
 * @returns {string}
 *
 * @example
 * ```js
 * import postalLine from 'oihana-next-ui/core/schema/postalLine' ;
 *
 * postalLine( { streetAddress : '12 Rue des Lilas' , postalCode : '75011' , addressLocality : 'Paris' } ) ;
 * // '12 Rue des Lilas, 75011 Paris'
 * postalLine( { addressLocality : 'Paris' } ) ; // 'Paris'
 * ```
 */
const postalLine = address =>
{
    const city = [ textOf( address?.postalCode ) , textOf( address?.addressLocality ) ].filter( part => part !== '' ).join( ' ' ) ;

    return [ textOf( address?.streetAddress ) , city ].filter( part => part !== '' ).join( ', ' ) ;
} ;

export default postalLine ;
