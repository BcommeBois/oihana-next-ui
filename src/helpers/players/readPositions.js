import readStorage from '../storage/readStorage' ;

/**
 * Where the positions are kept on the device.
 * @type {string}
 */
export const PLAYER_POSITIONS_KEY = 'player__positions' ;

const isPosition = entry => typeof entry?.key === 'string' && Number.isFinite( entry.time ) ;

/**
 * The files left on the way on this device, the last one first.
 *
 * @module helpers/players/readPositions
 *
 * @returns {Array<{ key : string , time : number }>} `time` in seconds. Empty on the server.
 *
 * @example
 * ```js
 * readPositions() ; // [ { key : 'harbour' , time : 754 } ]
 * ```
 */
const readPositions = () =>
{
    const stored = readStorage( PLAYER_POSITIONS_KEY ) ;

    return Array.isArray( stored ) ? stored.filter( isPosition ) : [] ;
} ;

export default readPositions ;
