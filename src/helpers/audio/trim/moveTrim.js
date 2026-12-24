import clamp from 'vegas-js-core/src/maths/clamp' ;

/** The two edges of an extract. */
export const START = 'start' ;
export const END   = 'end' ;

/**
 * Moves one edge of an extract : it stays in the sound, and never comes closer to the
 * other one than the shortest extract.
 *
 * @module helpers/audio/trim/moveTrim
 *
 * @param {{ start : number , end : number }} range - In seconds.
 * @param {'start'|'end'} edge
 * @param {number} to - Where it goes, in seconds.
 * @param {{ duration : number , min? : number }} limits - The length of the sound, and of the shortest extract.
 * @returns {{ start : number , end : number }}
 *
 * @example
 * ```js
 * moveTrim( { start : 0 , end : 10 } , START , 12 , { duration : 33 , min : 1 } ) ; // { start : 9 , end : 10 }
 * ```
 */
const moveTrim = ( range , edge , to , { duration , min = 0 } ) => edge === START
    ? { ...range , start : clamp( to , 0 , Math.max( 0 , range.end - min ) ) }
    : { ...range , end : clamp( to , Math.min( duration , range.start + min ) , duration ) } ;

export default moveTrim ;
