'use client' ;

import { useEffect , useRef } from 'react' ;

import useStoredValue from '../../../hooks/useStoredValue' ;

/**
 * Where the volume is kept on the device.
 * @type {string}
 */
export const PLAYER_VOLUME_KEY = 'player__volume' ;

const isStoredVolume = stored => typeof stored === 'object' && Number.isFinite( stored?.volume ) && typeof stored.muted === 'boolean' ;

/**
 * The volume of a player, kept on the device and shared by those with the same
 * key.
 *
 * @module components/players/hooks/useKeptVolume
 *
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {Object} options
 * @param {boolean} [options.muted] - The player starts without sound : what is kept is left aside.
 * @param {Function} [options.onVolumeChange] - The host's own listener.
 * @param {?string} options.volumeKey - `null` keeps nothing.
 * @returns {Function} The `onVolumeChange` of the tag.
 *
 * @example
 * ```jsx
 * const onVolumeChange = useKeptVolume( media , { volumeKey : PLAYER_VOLUME_KEY } ) ;
 *
 * <audio onVolumeChange={ onVolumeChange } ref={ audio } src={ url } />
 * ```
 */
const useKeptVolume = ( { setMuted , setVolume } , { muted , onVolumeChange , volumeKey } ) =>
{
    const [ stored , save ] = useStoredValue( volumeKey , null , { accept : isStoredVolume , cookie : false } ) ;

    const keptVolume = stored?.volume ?? null ;
    const keptMuted  = stored?.muted ?? null ;

    // The last one saved from here : reading it back while the slider moves on would pull it back.
    const saved = useRef( null ) ;

    useEffect( () =>
    {
        if ( muted || keptVolume === null || ( saved.current?.volume === keptVolume && saved.current.muted === keptMuted ) )
        {
            return ;
        }

        saved.current = null ;

        setVolume( keptVolume ) ;
        setMuted( keptMuted ) ;
    }
    , [ keptMuted , keptVolume , muted , setMuted , setVolume ] ) ;

    return event =>
    {
        const now = { muted : event.currentTarget.muted , volume : event.currentTarget.volume } ;

        onVolumeChange?.( event ) ;

        if ( now.muted !== keptMuted || now.volume !== keptVolume )
        {
            saved.current = now ;
            save( now ) ;
        }
    } ;
} ;

export default useKeptVolume ;
