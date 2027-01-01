'use client' ;

/**
 * VideoPlayerModal — the video player in a dialog, in the presentation the
 * screen that opens it chooses :
 *
 * | `presentation` | Rendered as |
 * |:--|:--|
 * | `'modal'` (default) | a modal in the middle of the screen ; the whole screen below `fullScreenBreakpoint` |
 * | `'panel'` | a side panel at the end of the screen ; the whole screen below `fullScreenBreakpoint` |
 * | `'fullscreen'` | the whole window of the application, at once |
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`, and
 * takes every prop of {@link module:components/players/VideoPlayer}. The video
 * is only asked for when the dialog opens, and is gone once it closes : a list
 * of twenty dialogs loads nothing. With `autoPlay` it starts at once where the
 * browser allows a sound without a press on Play ; the play button waits elsewhere.
 *
 * In `'fullscreen'`, the full-screen button of the player is taken away : the
 * dialog already covers the window. On an iPhone, it is the way to a large image
 * that keeps the controls of the player — its own full screen has Apple's.
 *
 * Escape closes the menu of the player first, then the dialog.
 *
 * @module components/players/VideoPlayerModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>Watch the film</Button>
 *
 * <VideoPlayerModal
 *     autoPlay
 *     presentation = "panel"
 *     ref          = { modalRef }
 *     src          = "/films/harbour.mp4"
 *     title        = "The harbour at dawn"
 * />
 * ```
 */

import { useLayoutEffect , useRef , useState } from 'react' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;

import cn from '../../themes/helpers/cn' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import Modal     from '../modals/Modal' ;
import SidePanel from '../panels/SidePanel' ;

import VideoPlayer from './VideoPlayer' ;

/**
 * The presentations of the player in a dialog.
 * @type {Readonly<{ FULLSCREEN : string , MODAL : string , PANEL : string }>}
 */
export const VIDEO_PLAYER_PRESENTATIONS = Object.freeze(
{
    FULLSCREEN : 'fullscreen' ,
    MODAL      : 'modal' ,
    PANEL      : 'panel' ,
} ) ;

/**
 * The frame in the middle of the screen, from the breakpoint where the modal
 * stops covering the screen : the shape of the video, as long as the window is
 * high enough — literal classes, for Tailwind to see them.
 * @type {Object<string, string>}
 */
const MODAL_FRAMES =
{
    none : 'flex-none aspect-(--player-ratio) max-h-[calc(85vh-4rem)]' ,
    sm   : 'sm:flex-none sm:aspect-(--player-ratio) sm:max-h-[calc(85vh-4rem)]' ,
    md   : 'md:flex-none md:aspect-(--player-ratio) md:max-h-[calc(85vh-4rem)]' ,
    lg   : 'lg:flex-none lg:aspect-(--player-ratio) lg:max-h-[calc(85vh-4rem)]' ,
    xl   : 'xl:flex-none xl:aspect-(--player-ratio) xl:max-h-[calc(85vh-4rem)]' ,
    '2xl' : '2xl:flex-none 2xl:aspect-(--player-ratio) 2xl:max-h-[calc(85vh-4rem)]' ,
} ;

/**
 * The content of every presentation : a column the player fills.
 * @type {string}
 */
const CONTENT_CLASS = 'flex min-h-0 flex-1 flex-col overflow-hidden p-0' ;

/**
 * The box of every presentation : a column, the header above, the player below.
 * @type {string}
 */
const BOX_CLASS = 'flex flex-col overflow-hidden' ;

/**
 * The player while its dialog is open, and the room it takes the rest of the
 * time : the dialog has its size before the video is there.
 *
 * @param {Object} props
 * @param {string} props.aspectRatio
 * @param {string} [props.className] - Classes on the player.
 * @param {string} [props.frameClassName]
 * @param {Object} [props.rest] - The props of the player.
 * @returns {React.JSX.Element}
 */
const PlayerFrame = ( { aspectRatio , className , frameClassName , ...rest } ) =>
{
    const frame = useRef( null ) ;

    const [ dialog , setDialog ] = useState( null ) ;

    const open = useDialogOpen( dialog ) ;

    useLayoutEffect( () =>
    {
        setDialog( frame.current?.closest( 'dialog' ) ?? null ) ;
    }
    , [] ) ;

    return (
        <div className={ cn( 'flex min-h-0 flex-1 flex-col bg-black' , frameClassName ) } ref={ frame } style={ { '--player-ratio' : aspectRatio } }>
            { open && (
                <VideoPlayer
                    autoFocus
                    { ...rest }
                    aspectRatio = "auto"
                    className   = { cn( 'min-h-0 flex-1 focus-visible:outline-transparent' , className ) }
                />
            ) }
        </div>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.aspectRatio='16/9'] - The shape of the frame in the middle of the screen (`'modal'`) ; elsewhere the player fills its dialog.
 * @param {string} [props.className] - Classes on the dialog.
 * @param {boolean|Object<string, boolean>} [props.controls=true] - As on the player.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint a modal or a panel covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {string} [props.maxWidth='max-w-5xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose] - Called when the dialog closes.
 * @param {string} [props.playerClassName] - Classes on the player.
 * @param {React.Ref} [props.playerRef] - The player's handle : `play`, `pause`, `seek`… ; `null` while the dialog is closed.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {string} [props.title] - The title of the dialog, and the name of the player.
 * @param {string} [props.width='w-full sm:w-[36rem] lg:w-[48rem]'] - The width of the panel (`'panel'`).
 * @param {Object} [props.playerProps] - Every other prop goes to {@link module:components/players/VideoPlayer}.
 * @returns {React.JSX.Element}
 */
const VideoPlayerModal =
({
    aspectRatio = '16/9' ,
    className ,
    controls = true ,
    fullScreenBreakpoint = 'sm' ,
    icon ,
    maxWidth = 'max-w-5xl' ,
    onClose ,
    playerClassName ,
    playerRef ,
    presentation = VIDEO_PLAYER_PRESENTATIONS.MODAL ,
    ref ,
    title ,
    width = 'w-full sm:w-[36rem] lg:w-[48rem]' ,
    ...playerProps
}) =>
{
    const fullscreen = presentation === VIDEO_PLAYER_PRESENTATIONS.FULLSCREEN ;
    const panel      = presentation === VIDEO_PLAYER_PRESENTATIONS.PANEL ;

    // The one `Modal` goes by, for the classes.
    const step = useScaledBreakpoint( fullScreenBreakpoint ) ;

    const player = (
        <PlayerFrame
            { ...playerProps }
            aspectRatio    = { aspectRatio }
            className      = { playerClassName }
            controls       = { fullscreen && controls !== false ? { fullscreen : false , ...( typeof controls === 'object' ? controls : null ) } : controls }
            frameClassName = { fullscreen || panel ? undefined : MODAL_FRAMES[ step ?? 'none' ] }
            ref            = { playerRef }
            title          = { title }
        />
    ) ;

    if ( panel )
    {
        return (
            <SidePanel
                className            = { className }
                contentClassName     = { CONTENT_CLASS }
                fullScreenBreakpoint = { fullScreenBreakpoint }
                icon                 = { icon }
                modalBoxClassName    = { BOX_CLASS }
                onClose              = { onClose }
                ref                  = { ref }
                showFooter           = { false }
                title                = { title }
                width                = { width }
            >
                { player }
            </SidePanel>
        ) ;
    }

    return (
        <Modal
            className            = { className }
            contentClassName     = { CONTENT_CLASS }
            fullScreen           = { fullscreen }
            fullScreenBreakpoint = { fullscreen ? undefined : fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            modalBoxClassName    = { BOX_CLASS }
            onClose              = { onClose }
            ref                  = { ref }
            showFooter           = { false }
            title                = { title }
        >
            { player }
        </Modal>
    ) ;
} ;

VideoPlayerModal.displayName = 'VideoPlayerModal' ;

export default VideoPlayerModal ;
