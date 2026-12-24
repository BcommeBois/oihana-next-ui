/**
 * What a reading shows to a reader : a GS1 code as on its label, `(01)…(10)…`,
 * anything else as it was read.
 *
 * @module helpers/barcodes/readingText
 *
 * @param {Object} reading - What the scanner, `detectInImage` or `normalizeScan` gives.
 * @returns {string}
 *
 * @example
 * ```js
 * readingText( { elements : [ { ai : '10' , data : 'LOT-42' } ] , value : '10LOT-42' } ) ; // '(10)LOT-42'
 * ```
 */
const readingText = ( { elements , value } ) =>
    elements ? elements.map( ( { ai , data } ) => `(${ ai })${ data }` ).join( '' ) : value ;

export default readingText ;
