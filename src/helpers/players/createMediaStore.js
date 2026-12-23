import canRequestFullscreen from '../fullscreen/canRequestFullscreen' ;
import exitFullscreen       from '../fullscreen/exitFullscreen' ;
import getFullscreenElement from '../fullscreen/getFullscreenElement' ;
import requestFullscreen    from '../fullscreen/requestFullscreen' ;
import subscribeFullscreen  from '../fullscreen/subscribeFullscreen' ;

import canPictureInPicture from './canPictureInPicture' ;
import captionTracks , { SHOWING } from './captionTracks' ;
import hasVolumeControl    from './hasVolumeControl' ;
import isNativeFullscreen  from './isNativeFullscreen' ;
import isPictureInPicture  from './isPictureInPicture' ;
import isSameMediaState    from './isSameMediaState' ;
import isVideoElement      from './isVideoElement' ;

import pagePlayback from './pagePlayback' ;

import { CAPTION_EVENTS , MEDIA_EVENTS } from './mediaEvents' ;

import readMediaState , { HAVE_METADATA , IDLE_MEDIA_STATE } from './readMediaState' ;

/**
 * The mode of the captions that are not shown, and whose file is not even read.
 * @type {string}
 */
const DISABLED = 'disabled' ;

/**
 * The volume below which a sound is not worth coming back to : dragged down to
 * silence, a slider passes by every value on its way.
 * @type {number}
 */
const AUDIBLE = 0.1 ;

/**
 * `networkState` of a tag that has no source to read.
 * @type {number}
 */
const NETWORK_NO_SOURCE = 3 ;

/**
 * The refusal of a browser that wants a gesture before it plays.
 * @type {string}
 */
const NOT_ALLOWED = 'NotAllowedError' ;

const clamp = ( value , min , max ) => Math.min( max , Math.max( min , value ) ) ;

/**
 * The state of a `<video>` or an `<audio>`, and what drives it — without React.
 *
 * {@link module:hooks/useMediaElement} is this store plugged into a component ;
 * the store alone serves a tag that lives outside of one.
 *
 * - `attach( element , container , exclusive )` starts to follow a tag, and
 *   reads it at once. Called again with the same ones, it does nothing ; with
 *   others, it leaves the former. An `exclusive` tag that starts pauses the
 *   other exclusive one that was playing.
 * - `getState()` gives the same object as long as nothing changed.
 * - `actions` never change and never throw ; without a tag they do nothing.
 *
 * @module helpers/players/createMediaStore
 *
 * @param {Object} [options]
 * @param {function(): Promise<boolean>} [options.detectVolume] - Tells whether the volume can be set here.
 * @param {{ claim : Function , release : Function }} [options.playback] - The turn of the exclusive ones ; the one of the page by default.
 *
 * @returns {{ actions : Object<string, Function> , attach : Function , detach : Function , getState : function(): import('./readMediaState').MediaState , subscribe : Function }}
 *
 * @example
 * ```js
 * const store = createMediaStore() ;
 *
 * store.attach( document.querySelector( 'video' ) ) ;
 * store.subscribe( () => console.log( store.getState().currentTime ) ) ;
 * store.actions.play() ;
 * ```
 */
const createMediaStore = ( { detectVolume = hasVolumeControl , playback = pagePlayback } = {} ) =>
{
    const listeners = new Set() ;

    let element   = null ;
    let container = null ;
    let state     = IDLE_MEDIA_STATE ;

    let blocked      = false ;
    let canSetVolume = false ;
    let exclusive    = false ;
    let noSource     = false ;
    let pending      = null ; // a position asked for before the tag could go there
    let lastCaption  = 0 ;    // the captions to come back to
    let audible      = 1 ;    // the last volume worth coming back to
    let controls     = null ; // the `controls` of the tag before Apple's full screen

    let sourceTimer      = 0 ;
    let leaveFullscreens = null ;

    const refresh = () =>
    {
        const next = readMediaState( element , { blocked , canSetVolume , container , noSource , pending } ) ;

        lastCaption = next.caption ?? lastCaption ;

        if ( isSameMediaState( state , next ) )
        {
            return ;
        }

        state = next ;

        for ( const listener of listeners )
        {
            listener() ;
        }
    } ;

    // The tag also says « no source » for an instant each time it starts to load : only what it
    // still says once that is over counts.
    const checkSources = () =>
    {
        clearTimeout( sourceTimer ) ;

        sourceTimer = setTimeout( () =>
        {
            noSource = element?.networkState === NETWORK_NO_SOURCE ;
            refresh() ;
        }
        , 0 ) ;
    } ;

    const takeTurn = () =>
    {
        if ( exclusive )
        {
            playback.claim( element ) ;
        }
    } ;

    const keepAudible = () =>
    {
        if ( element.volume >= AUDIBLE )
        {
            audible = element.volume ;
        }
    } ;

    const keepControls = () =>
    {
        controls ??= element.controls ;
    } ;

    const reactions =
    {
        [ MEDIA_EVENTS.EMPTIED ] : () =>
        {
            blocked  = false ;
            noSource = false ;
        } ,

        [ MEDIA_EVENTS.ERROR ] : checkSources ,

        [ MEDIA_EVENTS.LOADED_METADATA ] : () =>
        {
            if ( pending !== null )
            {
                const position = pending ;

                pending = null ;
                actions.seek( position ) ;
            }
        } ,

        [ MEDIA_EVENTS.LOAD_START ] : () =>
        {
            noSource = false ;
        } ,

        [ MEDIA_EVENTS.PAUSE ] : () => playback.release( element ) ,

        [ MEDIA_EVENTS.PLAY ] : takeTurn ,

        [ MEDIA_EVENTS.PLAYING ] : () =>
        {
            blocked = false ;
        } ,

        [ MEDIA_EVENTS.VOLUME_CHANGE ] : keepAudible ,

        [ MEDIA_EVENTS.WEBKIT_BEGIN_FULL ] : keepControls ,

        // Safari may leave its own controls on the tag on the way out.
        [ MEDIA_EVENTS.WEBKIT_END_FULL ] : () =>
        {
            if ( controls !== null )
            {
                element.controls = controls ;
                controls = null ;
            }
        } ,
    } ;

    const onEvent = event =>
    {
        reactions[ event.type ]?.() ;
        refresh() ;
    } ;

    // The error of a `<source>` does not bubble up to its tag : it is caught on the way down.
    const CAPTURE = { capture : true } ;

    const detach = () =>
    {
        if ( !element )
        {
            return ;
        }

        for ( const type of Object.values( MEDIA_EVENTS ) )
        {
            element.removeEventListener( type , onEvent , CAPTURE ) ;
        }

        for ( const type of CAPTION_EVENTS )
        {
            element.textTracks?.removeEventListener( type , refresh ) ;
        }

        leaveFullscreens?.() ;
        clearTimeout( sourceTimer ) ;
        playback.release( element ) ;

        element          = null ;
        container        = null ;
        blocked          = false ;
        lastCaption      = 0 ;
        noSource         = false ;
        pending          = null ;
        controls         = null ;
        leaveFullscreens = null ;

        refresh() ;
    } ;

    const setExclusive = value =>
    {
        if ( value === exclusive )
        {
            return ;
        }

        exclusive = value ;

        if ( !exclusive )
        {
            playback.release( element ) ;
        }
        else if ( element && !element.paused )
        {
            takeTurn() ;
        }
    } ;

    const attach = ( nextElement , nextContainer = null , nextExclusive = false ) =>
    {
        if ( nextElement === element )
        {
            if ( element && nextContainer !== container )
            {
                container = nextContainer ;
                refresh() ;
            }

            setExclusive( nextExclusive ) ;

            return ;
        }

        detach() ;

        exclusive = nextExclusive ;

        if ( !nextElement )
        {
            return ;
        }

        element   = nextElement ;
        container = nextContainer ;

        for ( const type of Object.values( MEDIA_EVENTS ) )
        {
            element.addEventListener( type , onEvent , CAPTURE ) ;
        }

        for ( const type of CAPTION_EVENTS )
        {
            element.textTracks?.addEventListener( type , refresh ) ;
        }

        leaveFullscreens = subscribeFullscreen( refresh ) ;

        // It may have started before anyone listened.
        if ( !element.paused )
        {
            takeTurn() ;
        }

        keepAudible() ;
        refresh() ;
        checkSources() ;

        detectVolume().then( answer =>
        {
            canSetVolume = answer ;
            refresh() ;
        } ) ;
    } ;

    const actions =
    {
        pause : () => element?.pause() ,

        play : async () =>
        {
            const asked = element ;

            if ( !asked )
            {
                return false ;
            }

            try
            {
                await asked.play() ;
                return true ;
            }
            catch ( failure )
            {
                if ( failure?.name === NOT_ALLOWED && asked === element )
                {
                    blocked = true ;
                    refresh() ;
                }

                return false ;
            }
        } ,

        retry : () =>
        {
            if ( !element )
            {
                return ;
            }

            const position = pending ?? element.currentTime ;
            const resume   = !element.paused ;

            pending  = position > 0 ? position : null ;
            noSource = false ;

            element.load() ;

            if ( resume )
            {
                void actions.play() ;
            }

            refresh() ;
        } ,

        seek : seconds =>
        {
            if ( !element || !Number.isFinite( seconds ) )
            {
                return ;
            }

            if ( element.readyState < HAVE_METADATA )
            {
                pending = Math.max( 0 , seconds ) ;
            }
            else
            {
                element.currentTime = clamp( seconds , 0 , Number.isFinite( element.duration ) ? element.duration : Number.POSITIVE_INFINITY ) ;
            }

            refresh() ;
        } ,

        setCaption : index =>
        {
            captionTracks( element ).forEach( ( track , rank ) =>
            {
                track.mode = rank === index ? SHOWING : DISABLED ;
            } ) ;

            refresh() ;
        } ,

        setMuted : muted =>
        {
            if ( !element )
            {
                return ;
            }

            element.muted = muted === true ;

            if ( !element.muted && element.volume === 0 )
            {
                element.volume = audible ;
            }

            refresh() ;
        } ,

        setRate : rate =>
        {
            if ( !element || !Number.isFinite( rate ) || rate <= 0 )
            {
                return ;
            }

            // Loading a file puts the speed back to the default one : both are set, so that it holds.
            try
            {
                element.defaultPlaybackRate = rate ;
                element.playbackRate        = rate ;
            }
            catch
            {
                // A speed this browser does not have : the current one stays.
                element.defaultPlaybackRate = element.playbackRate ;
            }

            refresh() ;
        } ,

        setVolume : volume =>
        {
            if ( !element || !Number.isFinite( volume ) )
            {
                return ;
            }

            element.volume = clamp( volume , 0 , 1 ) ;

            if ( element.volume > 0 )
            {
                element.muted = false ;
            }

            refresh() ;
        } ,

        skip : delta =>
        {
            if ( element )
            {
                actions.seek( ( pending ?? element.currentTime ) + delta ) ;
            }
        } ,

        toggle : () => element?.paused || element?.ended ? actions.play() : actions.pause() ,

        toggleCaptions : () => actions.setCaption( state.caption === null ? Math.min( lastCaption , state.captions.length - 1 ) : null ) ,

        toggleFullscreen : () =>
        {
            if ( !isVideoElement( element ) )
            {
                return ;
            }

            const target = container ?? element ;

            if ( isNativeFullscreen( element ) )
            {
                element.webkitExitFullscreen?.() ;
            }
            else if ( getFullscreenElement() === target )
            {
                void exitFullscreen() ;
            }
            else if ( canRequestFullscreen( target ) )
            {
                void requestFullscreen( target ) ;
            }
            else if ( element.webkitSupportsFullscreen === true )
            {
                keepControls() ;

                try
                {
                    element.webkitEnterFullscreen() ;
                }
                catch
                {
                    controls = null ;
                }
            }
        } ,

        toggleMuted : () =>
        {
            if ( element )
            {
                actions.setMuted( !element.muted && element.volume > 0 ) ;
            }
        } ,

        togglePictureInPicture : async () =>
        {
            try
            {
                if ( isPictureInPicture( element ) )
                {
                    await document.exitPictureInPicture() ;
                }
                else if ( canPictureInPicture( element ) )
                {
                    await element.requestPictureInPicture() ;
                }
            }
            catch
            {
                // Refused : the state did not change, there is nothing to undo.
            }
        } ,
    } ;

    return {
        actions ,
        attach ,
        detach ,
        getState  : () => state ,
        subscribe : listener =>
        {
            listeners.add( listener ) ;
            return () => listeners.delete( listener ) ;
        } ,
    } ;
} ;

export default createMediaStore ;
