import playerKeyAction , { PLAYER_ACTIONS } from './playerKeyAction' ;

/**
 * What each action does to a player.
 * @type {Object<string, function(Object, number): void>}
 */
const RUN = Object.freeze(
{
    [ PLAYER_ACTIONS.CAPTIONS   ] : media => media.toggleCaptions() ,
    [ PLAYER_ACTIONS.FULLSCREEN ] : media => media.toggleFullscreen() ,
    [ PLAYER_ACTIONS.MUTED      ] : media => media.toggleMuted() ,
    [ PLAYER_ACTIONS.PLAY       ] : media => media.toggle() ,
    [ PLAYER_ACTIONS.SKIP       ] : ( media , seconds ) => media.skip( seconds ) ,
    [ PLAYER_ACTIONS.VOLUME     ] : ( media , step ) => media.setVolume( ( media.muted ? 0 : media.volume ) + step ) ,

    [ PLAYER_ACTIONS.SEEK ] : ( media , share ) =>
    {
        if ( media.duration !== null )
        {
            media.seek( share * media.duration ) ;
        }
    } ,
} ) ;

/**
 * Answers a key pressed in a player ({@link module:helpers/players/playerKeyAction}
 * says which), once : a key a part of the player has answered is left alone.
 *
 * @module helpers/players/handlePlayerKey
 *
 * @param {KeyboardEvent} event
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {Object} [options]
 * @param {string[]} [options.except=[]] - The {@link PLAYER_ACTIONS} this player does not have : their keys stay the browser's.
 * @returns {boolean} Whether the key was for the player.
 *
 * @example
 * ```jsx
 * <div onKeyDown={ event => handlePlayerKey( event , media ) } tabIndex={ 0 }>…</div>
 * ```
 */
const handlePlayerKey = ( event , media , { except = [] } = {} ) =>
{
    const asked = event.defaultPrevented ? null : playerKeyAction( event ) ;

    if ( !asked || except.includes( asked.action ) )
    {
        return false ;
    }

    event.preventDefault() ;

    // Held down, a key goes on skipping ; it does not play and pause in turn.
    if ( !event.repeat || asked.value !== undefined )
    {
        RUN[ asked.action ]( media , asked.value ) ;
    }

    return true ;
} ;

export default handlePlayerKey ;
