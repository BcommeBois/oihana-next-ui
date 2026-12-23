import readPositions from './readPositions' ;

/**
 * Where a file was left on this device.
 *
 * @module helpers/players/readPosition
 *
 * @param {string} key - The `resumeKey` of the player.
 * @returns {?number} In seconds, or `null` when nothing is kept.
 *
 * @example
 * ```js
 * readPosition( 'harbour' ) ; // 754
 * ```
 */
const readPosition = key => readPositions().find( entry => entry.key === key )?.time ?? null ;

export default readPosition ;
