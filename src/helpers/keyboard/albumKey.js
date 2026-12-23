import isEditableTarget from './isEditableTarget' ;

import { KEYS_ATTRIBUTE } from '../players/playerKeyAction' ;

/**
 * Where a key leads in an album.
 *
 * @type {Readonly<{ FIRST : string , LAST : string , NEXT : string , PREVIOUS : string }>}
 */
export const ALBUM_MOVES = Object.freeze(
{
    FIRST    : 'first' ,
    LAST     : 'last' ,
    NEXT     : 'next' ,
    PREVIOUS : 'previous' ,
} ) ;

const ARROWS = Object.freeze( { ArrowLeft : ALBUM_MOVES.PREVIOUS , ArrowRight : ALBUM_MOVES.NEXT } ) ;

const ENDS = Object.freeze( { End : ALBUM_MOVES.LAST , Home : ALBUM_MOVES.FIRST } ) ;

const RANGE = 'range' ;

/**
 * Where a key pressed in an album leads, whatever is shown in it : ← and → go to
 * the file before and after, in a video as on an image. `null` when the key is
 * not the album's : typed in a field, on a slider or in a menu, or held with
 * Ctrl, Alt or ⌘.
 *
 * @module helpers/keyboard/albumKey
 *
 * @param {KeyboardEvent} event
 * @param {Object} [options]
 * @param {boolean} [options.ends=true] - Home and End go to the first and the last file. `false` leaves them to what is shown.
 * @returns {?string} One of {@link ALBUM_MOVES}.
 *
 * @example
 * ```js
 * albumKey( event ) ; // 'next'
 * ```
 */
const albumKey = ( { altKey , ctrlKey , key , metaKey , target } , { ends = true } = {} ) =>
{
    if ( altKey || ctrlKey || metaKey || isEditableTarget( target ) || target?.type === RANGE || target?.closest?.( `[${ KEYS_ATTRIBUTE }]` ) )
    {
        return null ;
    }

    return ARROWS[ key ] ?? ( ends ? ENDS[ key ] : null ) ?? null ;
} ;

export default albumKey ;
