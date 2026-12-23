/**
 * The longest time between two taps that go together, in milliseconds.
 * @type {number}
 */
const TOGETHER = 350 ;

/**
 * @typedef {Object} TapRun
 * @property {number} at - When the last tap came.
 * @property {number} count - How many taps in a row on this side.
 * @property {-1|0|1} side - The left third, the middle, the right third.
 */

/**
 * Counts the taps made in a row on the same side of an image : two on the left
 * go back, two on the right go forward, and each one more goes further. Taps in
 * the middle never add up.
 *
 * @module helpers/players/countTap
 *
 * @param {?TapRun} former - What the tap before gave.
 * @param {Object} tap
 * @param {number} tap.at - In milliseconds, on any clock.
 * @param {number} tap.width - The width of the image.
 * @param {number} tap.x - From its left edge.
 * @returns {TapRun}
 *
 * @example
 * ```js
 * const first = countTap( null , { at : 0 , width : 300 , x : 280 } ) ; // { at : 0 , count : 1 , side : 1 }
 *
 * countTap( first , { at : 200 , width : 300 , x : 270 } ) ;            // { at : 200 , count : 2 , side : 1 }
 * ```
 */
const countTap = ( former , { at , width , x } ) =>
{
    const third = width / 3 ;
    const right = x > width - third ? 1 : 0 ;
    const side  = x < third ? -1 : right ;

    const follows = former !== null && side !== 0 && former.side === side && at - former.at <= TOGETHER ;

    return { at , count : follows ? former.count + 1 : 1 , side } ;
} ;

export default countTap ;
