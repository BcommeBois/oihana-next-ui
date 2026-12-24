'use client' ;

/**
 * VideoPlayer — a video in the page, with controls that follow the theme.
 *
 * The browser plays ; what is drawn here is only the controls, on
 * {@link module:hooks/useMediaElement}. To draw others, take the hook and the
 * parts of `components/players/controls` : each one only needs `media`.
 *
 * ### The controls
 *
 * They sit on the image, and go away after three seconds without a gesture
 * while it plays — never paused, nor with a menu open, nor with the keyboard on
 * one of them. What does not work here is not drawn : the picture in picture,
 * the full screen, the volume slider on an iPhone, the captions of a video that
 * has none.
 *
 * With a mouse, a click plays or pauses and a double click goes fullscreen. With
 * a finger, a tap shows or hides the controls, and never pauses ; two taps on
 * the left or the right of the image skip 10 seconds, and each one more 10 again.
 *
 * ### The keyboard
 *
 * With the focus in the player : Space or K plays, ← and → skip 5 seconds, J
 * and L 10, ↑ and ↓ set the volume, M the sound, F the full screen, C the
 * captions, 0 to 9 go to that tenth, Home and End to the ends. Space on a button
 * presses that button.
 *
 * ### Captions
 *
 * `tracks` are WebVTT files, drawn by the browser — in Apple's full screen too.
 * They are lifted while the controls are shown. A file on another domain needs
 * `crossOrigin`.
 *
 * ### Behind a page
 *
 * `background` fills its parent with a silent image that starts again at the
 * end. It does not start when the reader asked for less motion. A button to
 * pause stays in a corner : an image that moves by itself for more than five
 * seconds has to have one (WCAG 2.2.2). `controls={ false }` takes it away, and
 * the host then gives its own.
 *
 * ### Before anything is loaded
 *
 * Give `duration` when you know it : with `preload="none"`, it is shown and the
 * time bar works before the first play, while nothing is asked of the server.
 *
 * ### Where it was left
 *
 * With `resumeKey`, the video starts again where it was left on this device :
 * placed there, not started. Nothing is kept in its first ten seconds nor in
 * its last ten.
 *
 * ### The volume
 *
 * Kept on the device, and shared by the players of the application
 * (`volumeKey`).
 *
 * @module components/players/VideoPlayer
 *
 * @example
 * ```jsx
 * <VideoPlayer
 *     poster = "/films/harbour.jpg"
 *     src    = "/films/harbour.mp4"
 *     title  = "The harbour at dawn"
 *     tracks = { [ { default : true , label : 'English' , src : '/films/harbour.en.vtt' , srcLang : 'en' } ] }
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Your own button, and two controls less.
 * <VideoPlayer
 *     actions  = { <MediaButton as="a" download href={ url } icon={ MdDownload } label="Download" /> }
 *     controls = { { pictureInPicture : false , rate : false } }
 *     src      = { url }
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Behind a heading : the parent is `relative`, and so is what goes over the image.
 * <header className="relative grid h-96 place-items-center">
 *     <VideoPlayer background poster="/films/harbour.jpg" src="/films/harbour.mp4" />
 *     <h1 className="relative text-white">The harbour</h1>
 * </header>
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import { MdErrorOutline , MdPlayArrow , MdRefresh , MdReplay } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDebouncedValue from '../../hooks/useDebouncedValue' ;
import useMediaElement   from '../../hooks/useMediaElement' ;
import useNumberFormat   from '../../hooks/useNumberFormat' ;

import captionLine       from '../../helpers/players/captionLine' ;
import captionTracks     from '../../helpers/players/captionTracks' ;
import countTap          from '../../helpers/players/countTap' ;
import handlePlayerKey   from '../../helpers/players/handlePlayerKey' ;
import placeCaptions     from '../../helpers/players/placeCaptions' ;
import readSources       from '../../helpers/players/readSources' ;
import withKnownDuration from '../../helpers/players/withKnownDuration' ;

import { PLAYER_ACTIONS } from '../../helpers/players/playerKeyAction' ;

import cn                   from '../../themes/helpers/cn' ;
import prefersReducedMotion from '../../themes/helpers/prefersReducedMotion' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import Button     from '../Button' ;
import EmptyState from '../EmptyState' ;
import Loading    from '../Loading' ;

import MediaCaptionsMenu     from './controls/MediaCaptionsMenu' ;
import MediaFullscreenButton from './controls/MediaFullscreenButton' ;
import MediaPipButton        from './controls/MediaPipButton' ;
import MediaPlayButton       from './controls/MediaPlayButton' ;
import MediaRateMenu         from './controls/MediaRateMenu' ;
import MediaTime             from './controls/MediaTime' ;
import MediaTimeSlider       from './controls/MediaTimeSlider' ;
import MediaVolume           from './controls/MediaVolume' ;

import useControlsVisible from './hooks/useControlsVisible' ;
import useKeptPosition    from './hooks/useKeptPosition' ;
import usePlayerHandle    from './hooks/usePlayerHandle' ;
import useStartTime       from './hooks/useStartTime' ;

import useKeptVolume , { PLAYER_VOLUME_KEY } from './hooks/useKeptVolume' ;

import FOCUS_RING from './focusRing' ;

export { PLAYER_VOLUME_KEY } ;

/**
 * How the image fills a frame of another shape.
 * @type {Readonly<Object<string, string>>}
 */
const FITS = Object.freeze( { contain : 'object-contain' , cover : 'object-cover' } ) ;

/**
 * The player in the page. Its controls are white in every theme, and so the
 * knob of the volume is black in every theme.
 * @type {string}
 */
const PLAYER_FRAME = '@container [--player-thumb:black] relative isolate w-full overflow-hidden bg-black text-white [&:fullscreen]:rounded-none' ;

/**
 * The player behind a page. Neither `isolate` nor a container query : its button
 * has to come over what the host lays on the image.
 * @type {string}
 */
const BACKGROUND_FRAME = 'absolute inset-0 overflow-hidden text-white' ;

/**
 * How long a wait lasts before it is said, in milliseconds : a jump always
 * waits a little.
 * @type {number}
 */
const WAITING_DELAY = 300 ;

/**
 * What each tap after the first skips, in seconds.
 * @type {number}
 */
const TAP_SKIP = 10 ;

/**
 * How long the seconds skipped stay written, in milliseconds.
 * @type {number}
 */
const SKIPPED_DELAY = 800 ;

/**
 * The seconds skipped by taps, signed : `+20 s`.
 * @type {Intl.NumberFormatOptions}
 */
const SKIPPED_FORMAT = Object.freeze( { signDisplay : 'always' , style : 'unit' , unit : 'second' , unitDisplay : 'short' } ) ;

const AUTO = 'auto' ;

const MOUSE = 'mouse' ;

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.actions] - Your own buttons, before the full screen, and offered again when the video cannot be played. {@link module:components/players/controls/MediaButton} has the look of the others.
 * @param {string} [props.aspectRatio='16/9'] - The room kept before the video is loaded : the page does not jump. `auto` lets `className` set the height.
 * @param {boolean} [props.autoFocus=false] - Takes the focus as it is mounted, so the keys work at once.
 * @param {boolean} [props.background=false] - Behind a page : silent, in a loop, filling its parent, with a button to pause and nothing else.
 * @param {string} [props.className] - Classes on the player.
 * @param {boolean|Object<string, boolean>} [props.controls=true] - `false` for none ; or those to take away : `captions`, `fullscreen`, `pictureInPicture`, `rate`, `time`, `volume`.
 * @param {number} [props.duration] - In seconds, when it is known : used until the file gives its own.
 * @param {boolean} [props.exclusive=true] - One player at a time : starting it pauses the one that plays, video or sound. A `background` is out of it.
 * @param {'contain'|'cover'} [props.fit='contain'] - `cover` fills the frame and crops the image ; the default of a `background`.
 * @param {boolean} [props.loop] - Starts again at the end.
 * @param {boolean} [props.muted] - Starts without sound : the volume kept on the device is then left aside.
 * @param {Function} [props.onEmptied] - The events of the tag are those of `<video>` : `onPlay`, `onPause`, `onEnded`, `onTimeUpdate`, `onError`…
 * @param {Function} [props.onPlay]
 * @param {Function} [props.onVolumeChange]
 * @param {string} [props.path='components.player'] - i18n path the labels are read from.
 * @param {string} [props.poster] - The image shown before the first play ; the first one of the video otherwise.
 * @param {string} [props.preload='metadata']
 * @param {number[]} [props.rates] - The speeds offered.
 * @param {React.Ref} [props.ref] - The actions of `useMediaElement` (`play`, `pause`, `seek`…), and `element`, the tag.
 * @param {string} [props.resumeKey] - A name for this file : it starts again where it was left on this device. Nothing is kept without one. On a shared device, put the account in it.
 * @param {string|Array<{ src : string , type : string }>} props.src - An address, or the same video in several formats.
 * @param {number} [props.startTime] - Where to start, in seconds : it comes before the position kept.
 * @param {string} [props.title] - The name of the video, read aloud.
 * @param {Array<{ default : boolean , label : string , src : string , srcLang : string }>} [props.tracks=[]] - The captions, in WebVTT.
 * @param {string} [props.videoClassName] - Classes on the tag.
 * @param {?string} [props.volumeKey='player__volume'] - Where the volume is kept on the device ; `null` keeps nothing.
 * @param {Object} [props.rest] - Any other attribute of `<video>` : `autoPlay`, `crossOrigin`…
 * @returns {React.JSX.Element}
 */
const VideoPlayer =
({
    actions ,
    autoFocus = false ,
    background = false ,
    aspectRatio = background ? AUTO : '16/9' ,
    className ,
    controls = true ,
    duration ,
    exclusive = !background ,
    fit = background ? 'cover' : 'contain' ,
    loop = background ,
    muted = background ,
    onEmptied ,
    onPlay ,
    onVolumeChange ,
    path = 'components.player' ,
    poster ,
    preload = 'metadata' ,
    rates ,
    ref ,
    resumeKey ,
    src ,
    startTime ,
    title ,
    tracks = [] ,
    videoClassName ,
    volumeKey = background ? null : PLAYER_VOLUME_KEY ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const root  = useRef( null ) ;
    const video = useRef( null ) ;
    const bar   = useRef( null ) ;

    const state = useMediaElement( video , { container : root , exclusive } ) ;

    const media = withKnownDuration( state , duration ) ;

    const { caption , error , pause , paused , play } = media ;

    const shown =
    {
        captions         : true ,
        fullscreen       : true ,
        pictureInPicture : true ,
        rate             : true ,
        time             : true ,
        volume           : true ,
        ...( typeof controls === 'object' ? controls : null ) ,
    } ;

    const [ started  , setStarted  ] = useState( false ) ;
    const [ dragging , setDragging ] = useState( false ) ;
    const [ captionsOpen , setCaptionsOpen ] = useState( false ) ;
    const [ rateOpen     , setRateOpen     ] = useState( false ) ;

    const menu = captionsOpen || rateOpen ;

    const { hide , visible , wake } = useControlsVisible( { held : dragging || menu , playing : !paused && !error , root } ) ;

    const waiting = useDebouncedValue( media.waiting , WAITING_DELAY ) && media.waiting ;

    const usable = controls !== false && !background && !error ;

    const { address , sources } = readSources( src ) ;

    const keepVolume = useKeptVolume( state , { muted , onVolumeChange , volumeKey } ) ;

    usePlayerHandle( ref , state , video ) ;

    useStartTime( state.seek , address , startTime ) ;

    useKeptPosition( state , { address , resumeKey : background ? null : resumeKey , startTime } ) ;

    // --------- Behind a page, it starts by itself unless the reader asked for less motion

    const lessMotion = usePrefersReducedMotion() ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `address` is listed for the re-run alone, each video starts by itself.
    useEffect( () =>
    {
        if ( !background )
        {
            return ;
        }

        // The hook answers one render late : the browser is asked too, or the image would move for an instant.
        if ( lessMotion || prefersReducedMotion() )
        {
            pause() ;
        }
        else
        {
            void play() ;
        }
    }
    , [ address , background , lessMotion , pause , play ] ) ;

    // --------- The focus, in a dialog that mounts the player as it opens

    useEffect( () =>
    {
        if ( autoFocus )
        {
            root.current?.focus( { preventScroll : true } ) ;
        }
    }
    , [ autoFocus ] ) ;

    // --------- The captions, clear of the controls

    const lifted = usable && visible ;

    useEffect( () =>
    {
        const track = caption === null ? null : captionTracks( video.current )[ caption ] ;

        if ( !track )
        {
            return undefined ;
        }

        const place = () => placeCaptions( track , lifted ? captionLine( bar.current?.offsetHeight ?? 0 , video.current?.offsetHeight ?? 0 ) : AUTO ) ;

        place() ;

        // Their file is read after they are chosen : the ones that arrive are placed as they come.
        track.addEventListener( 'cuechange' , place ) ;

        return () => track.removeEventListener( 'cuechange' , place ) ;
    }
    , [ caption , lifted ] ) ;

    // --------- The gestures

    const pointer = useRef( MOUSE ) ;

    const onPointerDown = event =>
    {
        pointer.current = event.pointerType ;

        // A tap on the image decides on its own, in `onStageClick`.
        if ( usable && event.target !== video.current )
        {
            wake() ;
        }
    } ;

    const onPointerMove = event =>
    {
        if ( event.pointerType === MOUSE )
        {
            wake() ;
        }
    } ;

    const onPointerLeave = event =>
    {
        if ( event.pointerType === MOUSE )
        {
            hide() ;
        }
    } ;

    const { formatNumber } = useNumberFormat() ;

    const taps = useRef( null ) ;

    const [ skipped , setSkipped ] = useState( 0 ) ;

    useEffect( () =>
    {
        if ( skipped === 0 )
        {
            return undefined ;
        }

        const timer = setTimeout( () => setSkipped( 0 ) , SKIPPED_DELAY ) ;

        return () => clearTimeout( timer ) ;
    }
    , [ skipped ] ) ;

    const onStageClick = event =>
    {
        // The click that closes a menu does only that.
        if ( menu )
        {
            return ;
        }

        if ( pointer.current === MOUSE )
        {
            media.toggle() ;
            return ;
        }

        const { left , width } = event.currentTarget.getBoundingClientRect() ;

        const run = countTap( taps.current , { at : event.timeStamp , width , x : event.clientX - left } ) ;

        taps.current = run ;

        // The first one has shown or hidden the controls at once, without waiting for a second.
        if ( run.count > 1 )
        {
            media.skip( run.side * TAP_SKIP ) ;
            setSkipped( run.side * TAP_SKIP * ( run.count - 1 ) ) ;
            return ;
        }

        if ( visible )
        {
            hide() ;
        }
        else
        {
            wake() ;
        }
    } ;

    const onStageDoubleClick = () =>
    {
        if ( pointer.current === MOUSE && shown.fullscreen )
        {
            media.toggleFullscreen() ;
        }
    } ;

    const onKeyDown = event =>
    {
        wake() ;
        handlePlayerKey( event , media , { except : shown.fullscreen ? [] : [ PLAYER_ACTIONS.FULLSCREEN ] } ) ;
    } ;

    // --------- The parts

    const inviting = usable && paused && ( !started || media.ended ) ;

    return (
        <section
            aria-label     = { title ?? ( background ? undefined : labels.region ?? 'Player' ) }
            className      = { cn( background ? BACKGROUND_FRAME : PLAYER_FRAME , FOCUS_RING , className ) }
            onFocus        = { usable ? wake : undefined }
            onKeyDown      = { usable ? onKeyDown : undefined }
            onPointerDown  = { onPointerDown }
            onPointerLeave = { usable ? onPointerLeave : undefined }
            onPointerMove  = { usable ? onPointerMove : undefined }
            ref            = { root }
            style          = { { aspectRatio } }
            tabIndex       = { usable ? 0 : undefined }
        >
            <video
                playsInline
                { ...rest }
                aria-hidden    = { background && !title ? true : undefined }
                className      = { cn( 'absolute inset-0 size-full' , FITS[ fit ] ?? FITS.contain , usable && 'touch-manipulation select-none' , usable && !visible && 'cursor-none' , videoClassName ) }
                key            = { sources ? address : undefined }
                disablePictureInPicture = { background || undefined }
                loop           = { loop }
                muted          = { muted }
                onClick        = { usable ? onStageClick : undefined }
                onDoubleClick  = { usable ? onStageDoubleClick : undefined }
                onEmptied      = { event =>
                {
                    setStarted( false ) ;
                    onEmptied?.( event ) ;
                } }
                onPlay         = { event =>
                {
                    setStarted( true ) ;
                    onPlay?.( event ) ;
                } }
                onVolumeChange = { keepVolume }
                poster         = { poster }
                preload        = { preload }
                ref            = { video }
                src            = { sources ? undefined : src }
            >
                { sources?.map( source => <source key={ source.src } src={ source.src } type={ source.type } /> ) }
                { tracks.map( track => (
                    <track
                        default = { track.default }
                        key     = { track.src }
                        kind    = "subtitles"
                        label   = { track.label }
                        src     = { track.src }
                        srcLang = { track.srcLang }
                    />
                ) ) }
            </video>

            { skipped !== 0 && (
                <div aria-hidden="true" className={ cn( 'pointer-events-none absolute inset-y-0 flex w-1/3 items-center justify-center' , skipped < 0 ? 'left-0' : 'right-0' ) }>
                    <span className="rounded-field bg-black/60 px-3 py-1 text-sm whitespace-nowrap tabular-nums">{ formatNumber( skipped , SKIPPED_FORMAT ) }</span>
                </div>
            ) }

            { waiting && !background && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center" role="status">
                    <Loading color={ null } />
                    <span className="sr-only">{ labels.loading ?? 'Loading…' }</span>
                </div>
            ) }

            { inviting && !waiting && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <Button
                        className = "pointer-events-auto border-transparent bg-black/60 text-white hover:bg-black/80"
                        icon      = { media.ended ? MdReplay : MdPlayArrow }
                        onClick   = { media.toggle }
                        shape     = "circle"
                        size      = "xl"
                        title     = { media.ended ? ( labels.replay ?? 'Replay' ) : ( labels.play ?? 'Play' ) }
                    />
                    { media.blocked && (
                        <span className="rounded-field bg-black/60 px-3 py-1 text-sm" role="status">
                            { labels.blocked ?? 'Press Play to start.' }
                        </span>
                    ) }
                </div>
            ) }

            { usable && (
                <div
                    className = { cn(
                        'absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-black/80 to-transparent px-2 pt-6 pb-1 transition-opacity duration-200 motion-reduce:transition-none' ,
                        !visible && 'pointer-events-none opacity-0' ,
                    ) }
                    ref = { bar }
                >
                    { shown.time && <MediaTimeSlider className="mx-1" media={ media } onDraggingChange={ setDragging } path={ path } /> }

                    <div className="flex items-center">
                        <MediaPlayButton media={ media } path={ path } tooltipAlign="start" />
                        { shown.volume && <MediaVolume media={ media } path={ path } /> }
                        { shown.time && <MediaTime media={ media } /> }

                        <div className="ms-auto flex items-center">
                            { shown.captions && <MediaCaptionsMenu media={ media } onOpenChange={ setCaptionsOpen } path={ path } /> }
                            { shown.rate && <MediaRateMenu media={ media } onOpenChange={ setRateOpen } path={ path } rates={ rates } /> }
                            { shown.pictureInPicture && <MediaPipButton media={ media } path={ path } /> }
                            { actions }
                            { shown.fullscreen && <MediaFullscreenButton media={ media } path={ path } /> }
                        </div>
                    </div>
                </div>
            ) }

            { background && controls !== false && !error && (
                <div className="absolute end-3 bottom-3 z-10">
                    <MediaPlayButton className="bg-black/40" media={ media } path={ path } tooltipAlign="end" />
                </div>
            ) }

            { error && !background && (
                <div className="absolute inset-0 flex items-center justify-center overflow-auto bg-neutral text-neutral-content">
                    <EmptyState
                        actions =
                        { (
                            <>
                                <Button className="border-transparent text-white shadow-none hover:bg-white/20" icon={ MdRefresh } onClick={ media.retry } size="sm" style="ghost">
                                    { labels.retry ?? 'Retry' }
                                </Button>
                                { actions }
                            </>
                        ) }
                        announce
                        icon           = { <MdErrorOutline /> }
                        iconClassName  = "text-neutral-content/50"
                        size           = "sm"
                        title          = { labels.errors?.[ error.code ] ?? 'This file could not be played.' }
                        titleClassName = "text-neutral-content"
                    />
                </div>
            ) }
        </section>
    ) ;
} ;

VideoPlayer.displayName = 'VideoPlayer' ;

export default VideoPlayer ;
