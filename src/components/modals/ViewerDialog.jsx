'use client' ;

import Modal     from './Modal' ;
import SidePanel from '../panels/SidePanel' ;

import cn from '../../themes/helpers/cn' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

/**
 * How a viewer is shown in a dialog.
 * @type {Readonly<{ FULLSCREEN : string , MODAL : string , PANEL : string }>}
 */
export const VIEWER_PRESENTATIONS = Object.freeze(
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
    '2xl' : '2xl:h-[85vh]' ,
} ;

/**
 * The most a modal that fits its content may take, from the same breakpoints.
 * @type {Object<string, string>}
 */
const FIT_HEIGHTS =
{
    none : 'max-h-[85vh]' ,
    sm   : 'sm:max-h-[85vh]' ,
    md   : 'md:max-h-[85vh]' ,
    lg   : 'lg:max-h-[85vh]' ,
    xl   : 'xl:max-h-[85vh]' ,
    '2xl' : '2xl:max-h-[85vh]' ,
} ;

/**
 * A sheet : at the bottom of the screen, then in the middle from the breakpoint — literal
 * classes, for Tailwind to see them.
 * @type {Object<string, string>}
 */
const SHEET_PLACEMENTS =
{
    sm : 'modal-bottom sm:modal-middle' ,
    md : 'modal-bottom md:modal-middle' ,
    lg : 'modal-bottom lg:modal-middle' ,
    xl : 'modal-bottom xl:modal-middle' ,
    '2xl' : 'modal-bottom 2xl:modal-middle' ,
} ;

/**
 * The box of a sheet : never the whole height, and its buttons above the bar of a phone.
 * @type {string}
 */
const SHEET_CLASS = 'max-h-[85dvh] pb-[max(0.75rem,env(safe-area-inset-bottom))]' ;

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
 * The dialog around a viewer that fills it, in one of three presentations : a
 * modal in the middle of the screen, a side panel, or the whole window.
 *
 * @module components/modals/ViewerDialog
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The viewer, a flex item : `min-h-0 flex-1`.
 * @param {string} [props.className] - Classes on the dialog.
 * @param {boolean} [props.fit=false] - The modal (`'modal'`) takes the height of its content, `85vh` at most, instead of always `85vh`.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint a modal or a panel covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {boolean} [props.locked=false] - Neither Escape nor a press beside the dialog closes it : there is work to lose.
 * @param {string} [props.maxWidth='max-w-5xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose]
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal']
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {boolean} [props.sheet=false] - Below the breakpoint, the modal (`'modal'`) sits at the bottom of the screen with the height of its content, instead of covering it : for a content that is short. It goes with `fit`.
 * @param {React.ReactNode} [props.title]
 * @param {string} [props.width='w-full sm:w-[36rem] lg:w-[48rem]'] - The width of the panel (`'panel'`).
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <ViewerDialog presentation={ VIEWER_PRESENTATIONS.PANEL } ref={ modalRef } title="The plan">
 *     <PlanViewer className="min-h-0 flex-1" />
 * </ViewerDialog>
 * ```
 */
const ViewerDialog =
({
    children ,
    className ,
    fit = false ,
    fullScreenBreakpoint = 'sm' ,
    icon ,
    locked = false ,
    maxWidth = 'max-w-5xl' ,
    onClose ,
    presentation = VIEWER_PRESENTATIONS.MODAL ,
    ref ,
    sheet = false ,
    title ,
    width = 'w-full sm:w-[36rem] lg:w-[48rem]' ,
}) =>
{
    const fullscreen = presentation === VIEWER_PRESENTATIONS.FULLSCREEN ;

    // The one `Modal` goes by, for the classes. It is given the other : it does the same.
    const step = useScaledBreakpoint( fullScreenBreakpoint ) ;

    if ( presentation === VIEWER_PRESENTATIONS.PANEL )
    {
        return (
            <SidePanel
                className            = { className }
                contentClassName     = { CONTENT_CLASS }
                disableBackdropClick = { locked }
                disableEscapeKeyDown = { locked }
                fullScreenBreakpoint = { fullScreenBreakpoint }
                icon                 = { icon }
                modalBoxClassName    = { BOX_CLASS }
                onClose              = { onClose }
                ref                  = { ref }
                showFooter           = { false }
                title                = { title }
                width                = { width }
            >
                { children }
            </SidePanel>
        ) ;
    }

    const low = sheet && !fullscreen ? SHEET_PLACEMENTS[ step ] : undefined ;

    return (
        <Modal
            className            = { className }
            contentClassName     = { CONTENT_CLASS }
            disableBackdropClick = { locked }
            disableEscapeKeyDown = { locked }
            fullScreen           = { fullscreen }
            fullScreenBreakpoint = { fullscreen || low ? undefined : fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            modalBoxClassName    = { cn( BOX_CLASS , low && SHEET_CLASS , !fullscreen && ( fit ? FIT_HEIGHTS : MODAL_HEIGHTS )[ step ?? 'none' ] ) }
            onClose              = { onClose }
            ref                  = { ref }
            responsivePlacement  = { low }
            showFooter           = { false }
            title                = { title }
        >
            { children }
        </Modal>
    ) ;
} ;

ViewerDialog.displayName = 'ViewerDialog' ;

export default ViewerDialog ;
