'use client' ;

/**
 * MediaViewerModal — the {@link module:components/media/MediaViewer} in a
 * dialog : in the middle of the screen, as a side panel, or over the whole
 * window (`presentation`).
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`, and
 * takes every prop of the viewer. The title is the one given, else the `title`
 * of the file shown, which follows the navigation.
 *
 * **The files are only there while the dialog is open** : nothing is asked of
 * the server before, and a video stops when it closes. Opened again, the viewer
 * shows the file it was left on.
 *
 * @module components/media/MediaViewerModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>See the files</Button>
 *
 * <MediaViewerModal items={ files } navigation presentation="fullscreen" ref={ modalRef } />
 * ```
 */

import { useLayoutEffect , useRef , useState } from 'react' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;

import viewableRanks   from '../../helpers/files/viewableRanks' ;
import nearestPosition from '../../helpers/lists/nearestPosition' ;

import cn from '../../themes/helpers/cn' ;

import useMediaItems from './hooks/useMediaItems' ;

import ViewerDialog , { VIEWER_PRESENTATIONS } from '../modals/ViewerDialog' ;

import MediaViewer from './MediaViewer' ;

/**
 * The presentations of the viewer in a dialog.
 * @type {Readonly<{ FULLSCREEN : string , MODAL : string , PANEL : string }>}
 */
export const MEDIA_VIEWER_PRESENTATIONS = VIEWER_PRESENTATIONS ;

/**
 * The viewer, for as long as the dialog around it is open.
 *
 * @param {Object} props - Those of `MediaViewer`.
 * @returns {React.JSX.Element}
 */
const OpenViewer = props =>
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
        <div className="flex min-h-0 flex-1 flex-col bg-base-200" ref={ frame }>
            { open && <MediaViewer autoFocus { ...props } /> }
        </div>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes on the dialog.
 * @param {number} [props.defaultIndex=0] - The file shown first, uncontrolled.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint a modal or a panel covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {number} [props.index] - The file shown (controlled), with `onIndexChange`.
 * @param {boolean|import('./MediaViewer').MediaViewerInfo} [props.info=false] - What is known of the file. Its name is left to the title of the dialog, unless you give another title.
 * @param {Array<import('./MediaViewer').MediaViewerItem|Object>} [props.items=[]] - The files, or schema.org medias with `schema`.
 * @param {string} [props.maxWidth='max-w-5xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose] - Called when the dialog closes.
 * @param {Function} [props.onIndexChange] - `( index , item ) => void`.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {boolean|{ addressOf : Function , prefer : string }} [props.schema=false] - Read the items as schema.org medias.
 * @param {boolean} [props.skipUnsupported=false] - Pass over the files nothing here can show.
 * @param {React.ReactNode} [props.title] - The `title` of the file shown by default.
 * @param {Object} [props.toolbarProps]
 * @param {string} [props.viewerClassName] - Classes on the viewer.
 * @param {React.Ref} [props.viewerRef] - The handle of the viewer, `null` while the dialog is closed.
 * @param {string} [props.width] - The width of the panel (`'panel'`).
 * @param {Object} [props.viewerProps] - Every other prop, `shortcuts` for one, goes to {@link module:components/media/MediaViewer}.
 * @returns {React.JSX.Element}
 */
const MediaViewerModal =
({
    className ,
    defaultIndex = 0 ,
    fullScreenBreakpoint ,
    icon ,
    index ,
    info = false ,
    items : given = [] ,
    maxWidth ,
    onClose ,
    onIndexChange ,
    presentation = MEDIA_VIEWER_PRESENTATIONS.MODAL ,
    ref ,
    schema = false ,
    skipUnsupported = false ,
    title ,
    toolbarProps ,
    viewerClassName ,
    viewerRef ,
    width ,
    ...viewerProps
}) =>
{
    const items = useMediaItems( given , schema , viewerProps.embedProps?.services ) ;

    const [ shown , setShown ] = useState( defaultIndex ) ;

    const current = index ?? shown ;

    const ranks = skipUnsupported ? viewableRanks( items ) : null ;

    // The title is the one of the file the viewer shows in place of one it passes over.
    const item = items[ ranks ? ranks[ nearestPosition( ranks , current ) ] : current ] ;

    return (
        <ViewerDialog
            className            = { className }
            fullScreenBreakpoint = { fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            onClose              = { onClose }
            presentation         = { presentation }
            ref                  = { ref }
            title                = { title ?? item?.title ?? null }
            width                = { width }
        >
            <OpenViewer
                { ...viewerProps }
                className       = { cn( 'min-h-0 flex-1 focus-within:outline-transparent' , viewerClassName ) }
                index           = { current }
                info            = { info && { title : Boolean( title ) , ...( typeof info === 'object' ? info : null ) } }
                items           = { items }
                onIndexChange   = { ( next , nextItem ) =>
                {
                    setShown( next ) ;
                    onIndexChange?.( next , nextItem ) ;
                } }
                ref             = { viewerRef }
                skipUnsupported = { skipUnsupported }
                toolbarProps    = { presentation === MEDIA_VIEWER_PRESENTATIONS.FULLSCREEN ? { showFullscreen : false , ...toolbarProps } : toolbarProps }
            />
        </ViewerDialog>
    ) ;
} ;

MediaViewerModal.displayName = 'MediaViewerModal' ;

export default MediaViewerModal ;
