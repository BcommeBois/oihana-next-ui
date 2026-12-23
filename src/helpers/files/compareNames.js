const collator = new Intl.Collator( undefined , { numeric : true } ) ;

/**
 * The order of a folder, as a system shows it : « 2.jpg » before « 10.jpg ».
 * A browser gives the files of a folder in the order it likes.
 *
 * @module helpers/files/compareNames
 *
 * @param {string} a
 * @param {string} b
 * @returns {number}
 *
 * @example
 * ```js
 * [ '10.jpg' , '2.jpg' ].sort( compareNames ) ; // [ '2.jpg' , '10.jpg' ]
 * ```
 */
const compareNames = ( a , b ) => collator.compare( a , b ) ;

export default compareNames ;
