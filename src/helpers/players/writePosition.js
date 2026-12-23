import writeStorage from '../storage/writeStorage' ;

import readPositions , { PLAYER_POSITIONS_KEY } from './readPositions' ;

/**
 * How many files are kept : the one left longest ago goes first.
 * @type {number}
 */
const MAX = 50 ;

/**
 * Keeps where a file was left, on this device only.
 *
 * @module helpers/players/writePosition
 *
 * @param {string} key - The `resumeKey` of the player.
 * @param {?number} time - In seconds ; `null` forgets it.
 *
 * @example
 * ```js
 * writePosition( 'harbour' , 754 ) ;
 * writePosition( 'harbour' , null ) ;
 * ```
 */
const writePosition = ( key , time ) =>
{
    const kept   = readPositions() ;
    const others = kept.filter( entry => entry.key !== key ) ;

    if ( time === null && others.length === kept.length )
    {
        return ;
    }

    try
    {
        writeStorage( PLAYER_POSITIONS_KEY , time === null ? others : [ { key , time } , ...others ].slice( 0 , MAX ) , { cookie : false } ) ;
    }
    catch
    {
        // A full or closed storage : the file starts from the beginning next time.
    }
} ;

export default writePosition ;
