'use client' ;

/**
 * AudioPlayer — a sound in the page, with controls that follow the theme.
 *
 * The browser plays ; what is drawn here is only the controls, on
 * {@link module:hooks/useMediaElement}, the same as those of
 * {@link module:components/players/VideoPlayer}.
 *
 * ### In a list
 *
 * `compact` is one row : the play button, the time bar, the time. Nothing is
 * asked of the server before the first play, so twenty of them cost nothing.
 * Give `duration` when you know it : it is shown, and the time bar works, before
 * anything is loaded. A button brings the sound back when it was muted
 * elsewhere, and only then.
 *
 * It keeps no key for itself, they stay with the list : the button and the
 * time bar answer when they have the focus.
 *
 * ### The keyboard
 *
 * With the focus in the full player : Space or K plays, ← and → skip 5 seconds,
 * J and L 10, ↑ and ↓ set the volume, M the sound, 0 to 9 go to that tenth, Home
 * and End to the ends.
 *
 * ### One at a time
 *
 * Starting a player pauses the one that plays, sound or video (`exclusive`).
 *
 * ### Where it was left
 *
 * With `resumeKey`, the sound starts again where it was left on this device.
 *
 * ### The waveform
 *
 * With `peaks`, bars take the place of the time bar, high where the sound is
 * loud. Without them, `waveform` has the browser work them out : at the first
 * play, since it takes the whole file, and up to ten minutes of sound. The time
 * bar stays until then, and for good when it cannot be done.
 *
 * @module components/players/AudioPlayer
 *
 * @example
 * ```jsx
 * <AudioPlayer artwork="/sounds/harbour.jpg" description="Field recording" src="/sounds/harbour.mp3" title="Harbour at dawn" />
 * ```
 *
 * @example
 * ```jsx
 * // One row of a list.
 * <AudioPlayer compact duration={ 33 } src="/sounds/harbour.mp3" title="Harbour at dawn" />
 * ```
 */

import { useRef , useState } from 'react' ;

import { MdErrorOutline , MdMusicNote , MdRefresh } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDebouncedValue from '../../hooks/useDebouncedValue' ;
import useMediaElement   from '../../hooks/useMediaElement' ;

import handlePlayerKey   from '../../helpers/players/handlePlayerKey' ;
import readSources       from '../../helpers/players/readSources' ;
import withKnownDuration from '../../helpers/players/withKnownDuration' ;

import { PLAYER_ACTIONS } from '../../helpers/players/playerKeyAction' ;

import cn from '../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import Loading from '../Loading' ;

import MediaButton     from './controls/MediaButton' ;
import MediaPlayButton from './controls/MediaPlayButton' ;
import MediaRateMenu   from './controls/MediaRateMenu' ;
import MediaTime       from './controls/MediaTime' ;
import MediaTimeSlider from './controls/MediaTimeSlider' ;
import MediaVolume     from './controls/MediaVolume' ;

import useKeptPosition from './hooks/useKeptPosition' ;
import usePlayerHandle from './hooks/usePlayerHandle' ;
import useStartTime    from './hooks/useStartTime' ;
import useWaveform     from './hooks/useWaveform' ;

import useKeptVolume , { PLAYER_VOLUME_KEY } from './hooks/useKeptVolume' ;

import FOCUS_RING from './focusRing' ;

const FULL_FRAME = '@container flex w-full flex-col gap-2 rounded-box border border-base-300 bg-base-100 p-3 text-base-content' ;

const COMPACT_FRAME = '@container flex w-full min-w-0 items-center gap-1' ;

/**
 * How long a wait lasts before it is said, in milliseconds.
 * @type {number}
 */
const WAITING_DELAY = 300 ;

/**
 * The keys of a player that mean nothing without an image.
 * @type {ReadonlyArray<string>}
 */
const NO_IMAGE_ACTIONS = Object.freeze( [ PLAYER_ACTIONS.CAPTIONS , PLAYER_ACTIONS.FULLSCREEN ] ) ;

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.actions] - Your own buttons, at the end of the row, and still there when the sound cannot be played. {@link module:components/players/controls/MediaButton} has the look of the others.
 * @param {string} [props.artwork] - The address of an image ; an icon otherwise. Not shown in `compact`.
 * @param {string} [props.className] - Classes on the player.
 * @param {boolean} [props.compact=false] - One row : the play button, the time bar, the time.
 * @param {boolean|Object<string, boolean>} [props.controls=true] - `false` for the play button alone ; or those to take away : `rate`, `time`, `volume`.
 * @param {React.ReactNode} [props.description] - A line under the title. Not shown in `compact`.
 * @param {number} [props.duration] - In seconds, when it is known : used until the file gives its own.
 * @param {boolean} [props.exclusive=true] - One player at a time : starting it pauses the one that plays, sound or video.
 * @param {boolean} [props.loop] - Starts again at the end.
 * @param {boolean} [props.muted] - Starts without sound : the volume kept on the device is then left aside.
 * @param {Function} [props.onVolumeChange] - The events of the tag are those of `<audio>` : `onPlay`, `onPause`, `onEnded`, `onTimeUpdate`, `onError`…
 * @param {string} [props.path='components.player'] - i18n path the labels are read from.
 * @param {number[]} [props.peaks] - The waveform, from `0` to `1`, shown in place of the time bar. {@link module:helpers/audio/readPeaks} gives them.
 * @param {string} [props.preload] - `metadata` by default, `none` in `compact`.
 * @param {number[]} [props.rates] - The speeds offered.
 * @param {React.Ref} [props.ref] - The actions of `useMediaElement` (`play`, `pause`, `seek`…), and `element`, the tag.
 * @param {string} [props.resumeKey] - A name for this file : it starts again where it was left on this device. Nothing is kept without one. On a shared device, put the account in it.
 * @param {string|Array<{ src : string , type : string }>} props.src - An address, or the same sound in several formats.
 * @param {number} [props.startTime] - Where to start, in seconds : it comes before the position kept.
 * @param {string} [props.title] - The name of the sound : shown, and read aloud. In `compact`, read aloud only.
 * @param {?string} [props.volumeKey='player__volume'] - Where the volume is kept on the device ; `null` keeps nothing.
 * @param {boolean|{ maxDuration : number }} [props.waveform=false] - Without `peaks`, reads them in the file at the first play. `maxDuration` is in seconds, 600 by default.
 * @param {Object} [props.rest] - Any other attribute of `<audio>` : `autoPlay`, `crossOrigin`…
 * @returns {React.JSX.Element}
 */
const AudioPlayer =
({
    actions ,
    artwork ,
    className ,
    compact = false ,
    controls = true ,
    description ,
    duration ,
    exclusive = true ,
    loop ,
    muted ,
    onVolumeChange ,
    path = 'components.player' ,
    peaks ,
    preload = compact ? 'none' : 'metadata' ,
    rates ,
    ref ,
    resumeKey ,
    src ,
    startTime ,
    title ,
    volumeKey = PLAYER_VOLUME_KEY ,
    waveform = false ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const audio = useRef( null ) ;

    const state = useMediaElement( audio , { exclusive } ) ;

    const media = withKnownDuration( state , duration ) ;

    const { error } = media ;

    const all = controls !== false ;

    const shown =
    {
        rate   : all ,
        time   : all ,
        volume : all ,
        ...( typeof controls === 'object' ? controls : null ) ,
    } ;

    const waiting = useDebouncedValue( media.waiting , WAITING_DELAY ) && media.waiting ;

    const { address , sources } = readSources( src ) ;

    const keepVolume = useKeptVolume( state , { muted , onVolumeChange , volumeKey } ) ;

    usePlayerHandle( ref , state , audio ) ;

    useStartTime( state.seek , address , startTime ) ;

    useKeptPosition( state , { address , resumeKey , startTime } ) ;

    const bars = useWaveform( audio , state , { address , peaks , waveform } ) ;

    // The height is there from the start : nothing moves when the bars come.
    const drawn = Boolean( waveform ) || bars !== null ;

    // --------- A row has no volume : muted by another player, it would have no way to be heard

    const silent = media.muted || media.volume === 0 ;

    const [ unmutable , setUnmutable ] = useState( false ) ;

    // Once there it stays, or the focus would go away with it.
    if ( silent && !unmutable )
    {
        setUnmutable( true ) ;
    }

    // --------- The parts

    const tag = (
        <audio
            { ...rest }
            key            = { sources ? address : undefined }
            loop           = { loop }
            muted          = { muted }
            onVolumeChange = { keepVolume }
            preload        = { preload }
            ref            = { audio }
            src            = { sources ? undefined : src }
        >
            { sources?.map( source => <source key={ source.src } src={ source.src } type={ source.type } /> ) }
        </audio>
    ) ;

    const failure = error && (
        <div className="flex min-w-0 flex-1 items-center gap-2 text-sm" role="status">
            <MdErrorOutline aria-hidden="true" className="size-5 shrink-0 text-error" />
            <span className="min-w-0 flex-1">{ labels.errors?.[ error.code ] ?? 'This file could not be played.' }</span>
            <MediaButton icon={ MdRefresh } label={ labels.retry ?? 'Retry' } onClick={ media.retry } tooltipAlign="end" />
        </div>
    ) ;

    // The spinner takes the place of the time, whose width it keeps.
    const time = (
        <span className="relative inline-flex items-center justify-center">
            <MediaTime className={ cn( waiting && 'invisible' ) } media={ media } />
            { waiting && (
                <span className="absolute inset-0 flex items-center justify-center" role="status">
                    <Loading color={ null } size="xs" />
                    <span className="sr-only">{ labels.loading ?? 'Loading…' }</span>
                </span>
            ) }
        </span>
    ) ;

    if ( compact )
    {
        return (
            // biome-ignore lint/a11y/useSemanticElements: a `<fieldset>` belongs to a form.
            <div aria-label={ title ?? labels.region ?? 'Player' } className={ cn( COMPACT_FRAME , className ) } role="group">
                { tag }
                { failure || (
                    <>
                        <MediaPlayButton media={ media } path={ path } tooltipAlign="start" />
                        { shown.time && <MediaTimeSlider className={ cn( 'mx-1 min-w-0 flex-1' , drawn && 'h-8' ) } media={ media } path={ path } peaks={ bars } /> }
                        { shown.time && time }
                        { shown.volume && unmutable && <MediaVolume media={ media } path={ path } sliderClassName="hidden @md:hidden" /> }
                    </>
                ) }
                { actions }
            </div>
        ) ;
    }

    const usable = all && !error ;

    return (
        <section
            aria-label = { title ?? labels.region ?? 'Player' }
            className  = { cn( FULL_FRAME , FOCUS_RING , className ) }
            onKeyDown  = { usable ? event => handlePlayerKey( event , media , { except : NO_IMAGE_ACTIONS } ) : undefined }
            tabIndex   = { usable ? 0 : undefined }
        >
            { tag }

            { ( title || description || artwork ) && (
                <div className="flex items-center gap-3">
                    <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-field bg-base-200 text-base-content/60">
                        {
                            artwork
                            // biome-ignore lint/performance/noImgElement: the host's own address, not for next/image to rewrite.
                            ? <img alt="" className="size-full object-cover" src={ artwork } />
                            : <MdMusicNote className="size-6" />
                        }
                    </div>
                    <div className="min-w-0 flex-1">
                        { title && <p className={ cn( 'font-medium' , TRUNCATE_NAME ) }>{ title }</p> }
                        { description && <p className={ cn( 'text-sm text-muted' , TRUNCATE_NAME ) }>{ description }</p> }
                    </div>
                </div>
            ) }

            { failure ? (
                <div className="flex items-center gap-1">
                    { failure }
                    { actions }
                </div>
            ) : (
                <>
                    { shown.time && <MediaTimeSlider className={ cn( 'mx-1' , drawn && 'h-12' ) } media={ media } path={ path } peaks={ bars } /> }

                    <div className="flex items-center">
                        <MediaPlayButton media={ media } path={ path } tooltipAlign="start" />
                        { shown.volume && <MediaVolume media={ media } path={ path } /> }
                        { shown.time && time }

                        <div className="ms-auto flex items-center">
                            { shown.rate && <MediaRateMenu media={ media } path={ path } rates={ rates } /> }
                            { actions }
                        </div>
                    </div>
                </>
            ) }
        </section>
    ) ;
} ;

AudioPlayer.displayName = 'AudioPlayer' ;

export default AudioPlayer ;
