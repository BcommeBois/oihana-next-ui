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

import ViewerDialog , { VIEWER_PRESENTATIONS } from '../modals/ViewerDialog' ;

import ImageViewer from './ImageViewer' ;

import cn from '../../themes/helpers/cn' ;

/**
 * The presentations of the viewer in a dialog.
 * @type {Readonly<{ FULLSCREEN : string , MODAL : string , PANEL : string }>}
 */
export const IMAGE_VIEWER_PRESENTATIONS = VIEWER_PRESENTATIONS ;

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
    fullScreenBreakpoint ,
    icon ,
    maxWidth ,
    onClose ,
    presentation = IMAGE_VIEWER_PRESENTATIONS.MODAL ,
    ref ,
    title ,
    viewerClassName ,
    viewerRef ,
    width ,
    ...viewerProps
}) =>
{
    const { defaultIndex = 0 , index , items = [] , onIndexChange , toolbarProps } = viewerProps ;

    // The image shown, followed for the title — the viewer may be left uncontrolled.
    const [ shown , setShown ] = useState( typeof index === 'number' ? index : defaultIndex ) ;

    const current = typeof index === 'number' ? index : shown ;

    const heading = title ?? items[ current ]?.title ?? null ;

    const fullscreen = presentation === IMAGE_VIEWER_PRESENTATIONS.FULLSCREEN ;

    return (
        <ViewerDialog
            className            = { className }
            fullScreenBreakpoint = { fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            onClose              = { onClose }
            presentation         = { presentation }
            ref                  = { ref }
            title                = { heading }
            width                = { width }
        >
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
        </ViewerDialog>
    ) ;
} ;

ImageViewerModal.displayName = 'ImageViewerModal' ;

export default ImageViewerModal ;
