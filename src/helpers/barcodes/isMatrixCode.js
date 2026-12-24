/** The square codes, and PDF417 : they correct what they lose. */
const MATRIX_FORMATS = [ 'aztec' , 'data_matrix' , 'pdf417' , 'qr_code' ] ;

/**
 * Whether a format corrects its own errors, as a QR code does. A linear code has
 * one check digit at most : read from a poor image, it may give a wrong number.
 *
 * @module helpers/barcodes/isMatrixCode
 *
 * @param {string} format - Under the names of the Barcode Detection API.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isMatrixCode( 'qr_code' ) ; // true
 * isMatrixCode( 'ean_13' ) ;  // false
 * ```
 */
const isMatrixCode = ( format ) => MATRIX_FORMATS.includes( format ) ;

export default isMatrixCode ;
