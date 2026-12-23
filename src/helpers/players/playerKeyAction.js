import isEditableTarget from '../keyboard/isEditableTarget' ;

/**
 * What a key asks of a player.
 *
 * @type {Readonly<Object<string, string>>}
 */
export const PLAYER_ACTIONS = Object.freeze(
{
    CAPTIONS   : 'captions' ,
    FULLSCREEN : 'fullscreen' ,
    MUTED      : 'muted' ,
    PLAY       : 'play' ,
    SEEK       : 'seek' ,
    SKIP       : 'skip' ,
    VOLUME     : 'volume' ,
} ) ;

/**
 * The attribute that says what a part of a player does with the keys.
 * @type {string}
 */
export const KEYS_ATTRIBUTE = 'data-player-keys' ;

/**
 * The parts of a player that change what a key does, for {@link KEYS_ATTRIBUTE} :
 * a menu keeps its arrows, and the time slider moves as the player does.
 *
 * @type {Readonly<{ MENU : string , TIME : string }>}
 */
export const PLAYER_KEY_ZONES = Object.freeze( { MENU : 'menu' , TIME : 'time' } ) ;

const SMALL_SKIP = 5 ;

const LARGE_SKIP = 10 ;

const VOLUME_STEP = 0.1 ;

const TENTHS = 10 ;

const { CAPTIONS , FULLSCREEN , MUTED , PLAY , SEEK , SKIP , VOLUME } = PLAYER_ACTIONS ;

const PRESSES = Object.freeze( { ' ' : { action : PLAY } , Enter : null } ) ;

const ARROWS = Object.freeze(
{
    ArrowDown  : { action : VOLUME , value : -VOLUME_STEP } ,
    ArrowLeft  : { action : SKIP   , value : -SMALL_SKIP } ,
    ArrowRight : { action : SKIP   , value : SMALL_SKIP } ,
    ArrowUp    : { action : VOLUME , value : VOLUME_STEP } ,
    End        : { action : SEEK   , value : 1 } ,
    Home       : { action : SEEK   , value : 0 } ,
} ) ;

/**
 * What the keys of a slider do on the time : the four arrows and the ends.
 *
 * @type {Readonly<Object<string, { action : string , value : number }>>}
 */
export const TIME_KEYS = Object.freeze(
{
    ...ARROWS ,
    ArrowDown : ARROWS.ArrowLeft ,
    ArrowUp   : ARROWS.ArrowRight ,
} ) ;

const LETTERS = Object.freeze(
{
    c : { action : CAPTIONS } ,
    f : { action : FULLSCREEN } ,
    j : { action : SKIP , value : -LARGE_SKIP } ,
    k : { action : PLAY } ,
    l : { action : SKIP , value : LARGE_SKIP } ,
    m : { action : MUTED } ,
} ) ;

const PRESSED_TAGS = Object.freeze( [ 'A' , 'BUTTON' , 'SUMMARY' ] ) ;

const RANGE = 'range' ;

/**
 * What a key pressed in a player asks for, or `null` when it is not for the
 * player : Space on a button presses that button, the arrows in a menu or on a
 * slider are theirs, and a key held with Ctrl, Alt or ⌘ is the browser's.
 *
 * Space or K plays, ← and → skip 5 seconds, J and L 10, ↑ and ↓ set the volume,
 * M the sound, F the full screen, C the captions, 0 to 9 go to that tenth, Home
 * and End to the ends.
 *
 * @module helpers/players/playerKeyAction
 *
 * @param {KeyboardEvent} event
 * @returns {?{ action : string , value : (number|undefined) }} `value` : seconds for `skip`, a share of the duration for `seek`, a difference for `volume`.
 *
 * @example
 * ```js
 * playerKeyAction( event ) ; // { action : 'skip' , value : 5 }
 * ```
 */
const playerKeyAction = ( { altKey , ctrlKey , key , metaKey , target } ) =>
{
    if ( altKey || ctrlKey || metaKey || typeof key !== 'string' || isEditableTarget( target ) )
    {
        return null ;
    }

    const zone = target?.closest?.( `[${ KEYS_ATTRIBUTE }]` )?.getAttribute( KEYS_ATTRIBUTE ) ;

    if ( key in PRESSES )
    {
        return PRESSED_TAGS.includes( target?.tagName ) ? null : PRESSES[ key ] ;
    }

    if ( key in ARROWS )
    {
        if ( zone === PLAYER_KEY_ZONES.TIME )
        {
            return TIME_KEYS[ key ] ;
        }

        return zone === PLAYER_KEY_ZONES.MENU || target?.type === RANGE ? null : ARROWS[ key ] ;
    }

    if ( key.length === 1 && key >= '0' && key <= '9' )
    {
        return { action : SEEK , value : Number( key ) / TENTHS } ;
    }

    return LETTERS[ key.toLowerCase() ] ?? null ;
} ;

export default playerKeyAction ;
