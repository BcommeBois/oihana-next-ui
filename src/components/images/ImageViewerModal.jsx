'use client' ;

/**
 * ImageViewerModal — the image viewer in a dialog, in the presentation the
 * screen that opens it chooses :
 *
 * | `presentation` | Rendered as |
 * |:--|:--|
 * | `'modal'` (default) | a modal in the middle of the screen ; the whole screen below `fullScreenBreakpoint` |
 * | `'panel'` | a side panel at the end of the screen ; the whole screen below `fullScreenBreakpoint` |
 * | `'fullscreen'` | the whole window of the application, at once |
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`, and
 * takes every prop of {@link module:components/images/ImageViewer} — `items`,
 * `navigation`, `zoom`, `actions`, `onReachEnd`… The title is the one given,
 * else the `title` of the image shown, which follows the navigation.
 *
 * In `'fullscreen'`, the viewer's own full-screen button is taken away : the
 * dialog already covers the window. The viewer takes the focus when the dialog
 * opens, without the outline it shows on a page : it is the only one there.
 *
 * @module components/images/ImageViewerModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>See the photos</Button>
 *
 * <ImageViewerModal
 *     items        = { photos }
 *     navigation
 *     presentation = "fullscreen"
 *     ref          = { modalRef }
 * />
 * ```
 */

import { useState } from 'react' ;

import Modal     from '../modals/Modal' ;
import SidePanel from '../panels/SidePanel' ;

import ImageViewer from './ImageViewer' ;

import cn from '../../themes/helpers/cn' ;

/**
 * The presentations of the viewer in a dialog.
 * @type {Readonly<{ FULLSCREEN : string , MODAL : string , PANEL : string }>}
 */
export const IMAGE_VIEWER_PRESENTATIONS = Object.freeze(
{
    FULLSCREEN : 'fullscreen' ,
    MODAL      : 'modal' ,
    PANEL      : 'panel' ,
} ) ;

/**
 * The height of the modal in the middle of the screen, from the breakpoint where
 * it stops covering the screen — literal classes, for Tailwind to see them.
 * @type {Object<string, string>}
 */
const MODAL_HEIGHTS =
{
    none : 'h-[85vh]' ,
    sm   : 'sm:h-[85vh]' ,
    md   : 'md:h-[85vh]' ,
    lg   : 'lg:h-[85vh]' ,
    xl   : 'xl:h-[85vh]' ,
} ;

/**
 * The content of every presentation : a column the viewer fills.
 * @type {string}
 */
const CONTENT_CLASS = 'flex min-h-0 flex-1 flex-col overflow-hidden p-0' ;

/**
 * The box of every presentation : a column, the header above, the viewer filling the rest.
 * @type {string}
 */
const BOX_CLASS = 'flex flex-col overflow-hidden' ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes on the dialog.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint a modal or a panel covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {string} [props.maxWidth='max-w-5xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose] - Called when the dialog closes.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {React.ReactNode} [props.title] - The title ; the `title` of the image shown by default.
 * @param {string} [props.viewerClassName] - Classes on the viewer.
 * @param {React.Ref} [props.viewerRef] - The viewer's handle : `next`, `previous`, `goTo`, `zoomIn`, `zoomOut`, `reset`, `toggleFullscreen`.
 * @param {string} [props.width='w-full sm:w-[36rem] lg:w-[48rem]'] - The width of the panel (`'panel'`).
 * @param {Object} [props.viewerProps] - Every other prop goes to {@link module:components/images/ImageViewer}.
 * @returns {JSX.Element}
 */
const ImageViewerModal =
({
    className ,
    fullScreenBreakpoint = 'sm' ,
    icon ,
    maxWidth = 'max-w-5xl' ,
    onClose ,
    presentation = IMAGE_VIEWER_PRESENTATIONS.MODAL ,
    ref ,
    title ,
    viewerClassName ,
    viewerRef ,
    width = 'w-full sm:w-[36rem] lg:w-[48rem]' ,
    ...viewerProps
}) =>
{
    const { defaultIndex = 0 , index , items = [] , onIndexChange , toolbarProps } = viewerProps ;

    // The image shown, followed for the title — the viewer may be left uncontrolled.
    const [ shown , setShown ] = useState( typeof index === 'number' ? index : defaultIndex ) ;

    const current = typeof index === 'number' ? index : shown ;

    const heading = title ?? items[ current ]?.title ?? null ;

    const fullscreen = presentation === IMAGE_VIEWER_PRESENTATIONS.FULLSCREEN ;

    const viewer = (
        <ImageViewer
            autoFocus
            { ...viewerProps }
            className     = { cn( 'min-h-0 flex-1 focus-within:outline-transparent' , viewerClassName ) }
            onIndexChange = { next =>
            {
                setShown( next ) ;
                onIndexChange?.( next ) ;
            } }
            ref           = { viewerRef }
            toolbarProps  = { fullscreen ? { showFullscreen : false , ...toolbarProps } : toolbarProps }
        />
    ) ;

    if ( presentation === IMAGE_VIEWER_PRESENTATIONS.PANEL )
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
                title                = { heading }
                width                = { width }
            >
                { viewer }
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
            modalBoxClassName    = { cn( BOX_CLASS , !fullscreen && MODAL_HEIGHTS[ fullScreenBreakpoint ?? 'none' ] ) }
            onClose              = { onClose }
            ref                  = { ref }
            showFooter           = { false }
            title                = { heading }
        >
            { viewer }
        </Modal>
    ) ;
} ;

ImageViewerModal.displayName = 'ImageViewerModal' ;

export default ImageViewerModal ;
