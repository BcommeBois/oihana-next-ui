/**
 * The words of a text, ready to be compared : without accents nor capitals,
 * cut at everything that is neither a letter nor a digit — « File d’envoi » is
 * found with either apostrophe, or none.
 *
 * @module helpers/search/toSearchWords
 *
 * @param {string|string[]} [text] - A text, or several read as one.
 * @returns {string[]}
 *
 * @example
 * ```js
 * toSearchWords( 'Fil d’Ariane' ) ;          // [ 'fil' , 'd' , 'ariane' ]
 * toSearchWords( [ 'Caméra' , 'Webcam' ] ) ; // [ 'camera' , 'webcam' ]
 * toSearchWords( '  ' ) ;                    // []
 * ```
 */

import foldText from '../strings/foldText' ;

const NOT_A_WORD = /[^\p{L}\p{N}]+/u ;

const toSearchWords = text => foldText( Array.isArray( text ) ? text.join( ' ' ) : text )
    .split( NOT_A_WORD )
    .filter( Boolean ) ;

export default toSearchWords ;
