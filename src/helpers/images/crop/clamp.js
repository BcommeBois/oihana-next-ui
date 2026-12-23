/**
 * @module helpers/images/crop/clamp
 *
 * @param {number} value
 * @param {number} low
 * @param {number} high - Wins over `low` : what is asked never leaves the image.
 * @returns {number}
 *
 * @example
 * ```js
 * clamp( 12 , 0 , 10 ) ; // 10
 * ```
 */
const clamp = ( value , low , high ) => Math.min( Math.max( value , low ) , high ) ;

export default clamp ;
