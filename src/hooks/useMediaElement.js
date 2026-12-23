'use client' ;

import { useEffect , useMemo , useState , useSyncExternalStore } from 'react' ;

import createMediaStore from '../helpers/players/createMediaStore' ;

import { IDLE_MEDIA_STATE } from '../helpers/players/readMediaState' ;

const getServerState = () => IDLE_MEDIA_STATE ;

const createStore = () => createMediaStore() ;

/**
 * The state of a `<video>` or an `<audio>` tag, and the actions that drive it :
 * everything a player needs to draw its own controls. The browser does the
 * rest — decoding, buffering, captions.
 *
 * **The state** : `ready`, `paused`, `waiting`, `ended`, `currentTime`,
 * `duration`, `bufferedEnd`, `volume`, `muted`, `rate`, `error`, `blocked`,
 * `fullscreen`, `pictureInPicture`, `captions`, `caption`, and what this browser allows here —
 * `canSetVolume`, `canFullscreen`, `canPictureInPicture`. Each one is described
 * in {@link module:helpers/players/readMediaState}.
 *
 * **The actions** never change from a render to the next, never throw, and do
 * nothing without a tag :
 *
 * | Action | What it does |
 * |:--|:--|
 * | `play()` | Resolves to whether it plays. A browser that wants a gesture first raises `blocked` |
 * | `pause()` , `toggle()` | At the end, `toggle` starts again |
 * | `seek( seconds )` , `skip( delta )` | Kept within the duration. Asked before the duration is known, the position is kept and applied then |
 * | `setVolume( value )` | From `0` to `1`. Turning it up brings the sound back |
 * | `setMuted( muted )` , `toggleMuted()` | Out of a volume of `0`, the sound comes back at the last audible volume |
 * | `setRate( rate )` | Holds when the file changes |
 * | `setCaption( rank )` , `toggleCaptions()` | One of `captions`, or `null` for none ; the last one shown comes back |
 * | `toggleFullscreen()` , `togglePictureInPicture()` | To call from a click or a key |
 * | `retry()` | Loads again, back where it was, and plays if it was playing |
 *
 * 🚨 **Full screen on an iPhone is Apple's.** Everywhere else `container` goes
 * fullscreen, your controls with it ; an iPhone only takes the `<video>` tag,
 * with its own controls.
 *
 * ⚠️ **The tag is rendered by the component that calls the hook**, or one that
 * renders with it : the ref is read again each time that component renders. And
 * that component renders several times a second while it plays — call it in the
 * player, not in the page around it.
 *
 * @module hooks/useMediaElement
 *
 * @param {React.RefObject<HTMLMediaElement>} ref - The `<video>` or the `<audio>`.
 * @param {Object} [options]
 * @param {React.RefObject<HTMLElement>} [options.container] - What goes fullscreen : the tag and its controls. The tag alone by default.
 * @param {boolean} [options.exclusive=false] - One at a time : starting it pauses the other exclusive one that plays in the page.
 *
 * @returns {import('../helpers/players/readMediaState').MediaState & Object<string, Function>} The same object as long as the state does not change.
 *
 * @example
 * ```jsx
 * const frameRef = useRef( null ) ;
 * const videoRef = useRef( null ) ;
 *
 * const media = useMediaElement( videoRef , { container : frameRef } ) ;
 *
 * <div ref={ frameRef }>
 *     <video ref={ videoRef } src={ url } playsInline preload="metadata" />
 *     <button type="button" onClick={ media.toggle }>{ media.paused ? 'Play' : 'Pause' }</button>
 * </div>
 * ```
 *
 * @example
 * ```jsx
 * // A sound, and a button in a row of a list.
 * const media = useMediaElement( audioRef ) ;
 *
 * <audio ref={ audioRef } src={ url } preload="none" />
 * <Button onClick={ media.toggle }>{ media.paused ? 'Listen' : 'Pause' }</Button>
 * ```
 */
const useMediaElement = ( ref , { container , exclusive = false } = {} ) =>
{
    const [ store ] = useState( createStore ) ;

    const state = useSyncExternalStore( store.subscribe , store.getState , getServerState ) ;

    // After every render : a tag may come, go or be replaced. The same one costs a comparison.
    useEffect( () =>
    {
        store.attach( ref?.current ?? null , container?.current ?? null , exclusive ) ;
    } ) ;

    useEffect( () => () => store.detach() , [ store ] ) ;

    return useMemo( () => ( { ...state , ...store.actions } ) , [ state , store ] ) ;
} ;

export default useMediaElement ;
