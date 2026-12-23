/**
 * What is not worth coming back to, at both ends of a file, in seconds.
 * @type {number}
 */
const MARGIN = 10 ;

/**
 * Where to start again a file left at a position, or `null` when it should
 * start from the beginning : barely begun, all but finished, or without a
 * known duration.
 *
 * @module helpers/players/resumeTime
 *
 * @param {number} currentTime - In seconds.
 * @param {?number} duration
 * @returns {?number} In whole seconds.
 *
 * @example
 * ```js
 * resumeTime( 754.3 , 3600 ) ;  // 754
 * resumeTime( 4 , 3600 ) ;      // null
 * resumeTime( 3595 , 3600 ) ;   // null
 * ```
 */
const resumeTime = ( currentTime , duration ) =>
    Number.isFinite( duration ) && currentTime >= MARGIN && currentTime < duration - MARGIN ? Math.floor( currentTime ) : null ;

export default resumeTime ;
