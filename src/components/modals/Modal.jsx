'use client' ;

import { useId , useRef } from 'react'

import useI18n   from '../../contexts/locale/useI18n'
import NO_LOCALE from '../../contexts/locale/noLocale'

import useBreakpoint from '../../themes/hooks/useBreakpoint'
import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint'

import Button from '../Button'
import Portal from '../Portal'

import { MdOutlineClose as CloseIcon } from "react-icons/md";

import cn from '../../themes/helpers/cn'

import
{
    getModalClasses,
    getModalBoxClasses,
    getModalActionClasses,
    getModalBackdropClasses,
}
from '../../themes/components/modal' ;

const FOOTER_NODE_OVERRIDE_PROPS =
[
    'agree',
    'disagree',
    'agreeColor',
    'disagreeColor',
    'agreeIcon',
    'disagreeIcon',
    'agreeDisabled',
    'disagreeDisabled',
    'showAgree',
    'showDisagree',
    'showFooter',
    'footerReverse',
    'footerClassName',
    'footerOptions',
    'onAgree',
    'onCancel',
    'busy',
    'closeOnAgree',
    'agreeBusyLabel',
] ;

/**
 * Accessible dialog primitive built on top of the native `<dialog>` element and DaisyUI's `modal` styles.
 *
 * Two layout modes:
 *
 * 1. **Standard mode** (default) — header (sticky top), free-flow content area, optional footer
 *    rendered as a `modal-action` row with `agree` / `disagree` buttons (sticky bottom). The whole
 *    modal-box is the scroll container, header and footer stick to its edges as the user scrolls.
 *
 * 2. **Custom-footer mode** — activated by passing a `footerNode`. The modal-box becomes a vertical
 *    flex column: the content area grows and scrolls internally, while `footerNode` is rendered
 *    in a dedicated, non-scrollable, border-topped slot at the bottom. Use this for forms with
 *    a status text + custom action buttons, or any case where the standard footer is too rigid.
 *
 * When `footerNode` is provided, the standard footer (`agree`, `disagree`, `footerOptions`,
 * `showFooter`, `footerReverse`, `footerClassName`, `onAgree`, `onCancel`, etc.) is **fully
 * ignored** — `footerNode` wins. A `console.warn` is emitted in development if overlapping
 * props are passed alongside.
 *
 * ### Labels and i18n
 *
 * `agree`, `disagree` and `closeTitle` each resolve in three steps : the explicit prop
 * first, then the i18n bundle read at `path`, then an English last resort. Leave the props
 * out and the modal localizes itself from `components.modal` — that is the intended usage,
 * and what keeps a forgotten `disagree` from surfacing a stray "Cancel". Passing a prop
 * stays supported for the one-off label a bundle should not carry.
 *
 * The bundle lookup is non-throwable : with no `LocaleProvider` in the tree the English
 * last resort applies and the component still renders.
 *
 * @example Standard usage with agree / disagree
 * ```jsx
 * <Modal
 *     ref      = { modalRef }
 *     title    = "Save changes?"
 *     agree    = "Save"
 *     disagree = "Cancel"
 *     onAgree  = { handleSave }
 * >
 *     <p>Your unsaved changes will be lost.</p>
 * </Modal>
 * ```
 *
 * @example Custom footer with scrollable form (no `!important` overrides)
 * ```jsx
 * <Modal
 *     ref        = { modalRef }
 *     title      = "Edit profile"
 *     footerNode = {
 *         <div className="flex items-center gap-3 px-4 py-3">
 *             <span className="text-sm text-muted">Saved 2s ago</span>
 *             <div className="ml-auto flex gap-2">
 *                 <Button color="neutral" onClick={ handleCancel }>Cancel</Button>
 *                 <Button color="primary" onClick={ handleSave }>Save</Button>
 *             </div>
 *         </div>
 *     }
 * >
 *     <form className="flex flex-col gap-4">
 *         { /* many fields, the form scrolls — footer stays visible *\/ }
 *     </form>
 * </Modal>
 * ```
 *
 * @param {Object} props
 * @param {string} [props.path='components.modal'] - i18n path the `agree` / `disagree` / `close` labels are read from.
 * @param {React.ReactNode} [props.agree] - Agree button label. Defaults to the i18n `agree` key, then `'OK'`.
 * @param {React.ReactNode} [props.disagree] - Disagree button label. Defaults to the i18n `disagree` key, then `'Cancel'`.
 * @param {string} [props.closeTitle] - Accessible name of the header close button. Defaults to the i18n `close` key, then `'Close'`.
 * @param {React.ReactNode} [props.title] - Modal title (rendered in the header).
 * @param {string} [props.ariaLabel] - Accessible name of a modal that shows no title.
 * @param {React.ReactNode} [props.icon] - Icon shown left of the title.
 * @param {React.ReactNode} [props.headerOptions] - Extra nodes injected in the header row.
 * @param {React.ReactNode} [props.footerOptions] - Extra nodes rendered alongside agree/disagree (standard mode only).
 * @param {(event: MouseEvent) => void} [props.onAgree] - Called with the click event when the agree button is pressed (standard mode ; ignored when `footerNode` is set).
 * @param {boolean} [props.closeOnAgree=true] - Close the modal when the agree button is pressed. Set it to `false` for an action that takes time : the agree button then only calls `onAgree`, and the caller closes the modal once the action is done (`close()` from `useModal`, or unmounting it). Standard mode only.
 * @param {boolean} [props.busy=false] - The agree action is running. The agree button turns `busy` (focusable, spinner, `agreeBusyLabel`), the disagree and close buttons are disabled, and neither `Escape` nor a backdrop click closes the modal. Standard mode only.
 * @param {React.ReactNode} [props.agreeBusyLabel] - Agree button label while `busy`. Defaults to the i18n `agreeBusy` key, then the agree label.
 * @param {(event: MouseEvent) => void} [props.onCancel] - Called with the click event when the disagree button or the header close button is pressed (standard mode ; ignored when `footerNode` is set).
 * @param {React.ReactNode} [props.footerNode] - **Custom footer** that fully replaces the standard footer. Activates the flex-column layout (sticky footer + internal content scroll). When set, all `agree*`/`disagree*`/`footer*`/`onAgree`/`onCancel`/`showFooter` props are ignored.
 * @param {React.ReactNode} [props.children] - Modal body content.
 * @param {string} [props.maxWidth='max-w-2xl'] - Tailwind max-width class for the modal-box. Ignored when `placement` is `'start'` or `'end'` — size those with `width`.
 * @param {string} [props.width] - Tailwind width class for the `'start'` / `'end'` side placements (e.g. `'w-full sm:w-[28rem]'`). daisyUI sizes those panels shrink-to-fit, so without it the panel width follows its content. Ignored by every other placement. See `<SidePanel>` for a ready-made preset.
 * @param {boolean} [props.fullScreen] - Force full-screen modal.
 * @param {string}  [props.fullScreenBreakpoint] - Tailwind breakpoint below which the modal becomes full-screen (e.g. `'md'`).
 * @param {string}  [props.placement='middle'] - `'top'` | `'middle'` | `'bottom'` | `'start'` | `'end'`.
 * @param {string}  [props.responsivePlacement] - Responsive placement (e.g. `'sm:modal-middle'`).
 * @param {boolean} [props.disableBackdropClick=false] - Prevent close on backdrop click.
 * @param {boolean} [props.disableEscapeKeyDown=false] - Prevent close on `Escape`.
 * @param {(event: Event) => void} [props.onClose] - Called with the native `close` event (or the popover `toggle` event) when the modal closes. Fires only for this modal's **own** dialog : lifecycle events bubbled up (through the React tree) from a portaled descendant modal are ignored, so dismissing a nested picker never closes its ancestor.
 * @param {boolean} [props.portal=false] - Render the modal through a portal on `document.body`, detached from the parent DOM subtree. Required when the modal lives inside another `Modal` : two DOM-nested modal `<dialog>` elements trigger the browser's native nested-dialog handling, which closes the ancestor dialog when the inner one is used — and no JS handler can intercept it. A portal has no server-side form, so a portalled modal renders nothing at all until hydration is past — open it through `useModal`, whose `open()` holds an intention until there is a node, rather than through the DOM node itself.
 * @param {boolean} [props.usePopover=false] - Render through the native Popover API instead of `<dialog>`, so the modal can be opened declaratively (`<button popovertarget={id}>`, hence the `id` prop). **It is not a non-modal mode**: the root keeps daisyUI's `modal` class, which is a full-viewport overlay — it still dims the page, its backdrop still catches every click, and it still locks `:root` scrolling through `:root:has()`, which no class on the element can undo. It also self-closes when a `<dialog>` opens above it in the top layer. For a panel the user works alongside, reach for `<SplitPanel>` instead.
 * @param {string}  [props.contentClassName] - Extra classes on the content wrapper. In custom-footer mode, the default is `flex-1 min-h-0 overflow-y-auto p-2 py-4`; in standard mode, `overflow-y-auto h-full p-2 py-4`.
 * @param {string}  [props.modalBoxClassName] - Extra classes on the modal-box.
 *
 * @see https://daisyui.com/components/modal
 */
const Modal = ( props ) =>
{
    const
    {
        // i18n
        path = 'components.modal' ,

        // Header
        closeClassName ,
        closeIcon= <CloseIcon size="1.25rem"/>,
        closeTitle ,
        ariaLabel ,
        title,
        icon,
        showHeader = true,
        showTitle = true,
        showIcon = true,
        showCloseButton = true,
        headerClassName,
        headerOptions,

        // Footer (standard mode)
        agree,
        disagree,
        agreeColor = 'primary',
        disagreeColor = 'neutral',
        agreeIcon,
        disagreeIcon,
        agreeDisabled,
        disagreeDisabled,
        showFooter = true,
        showAgree = true,
        showDisagree = true,
        footerReverse = false,
        footerClassName,
        footerOptions,
        onAgree,
        onCancel,
        closeOnAgree = true,
        busy = false,
        agreeBusyLabel,

        // Footer (custom mode)
        footerNode,

        // Layout
        placement = 'middle',
        responsivePlacement,
        maxWidth = 'max-w-2xl',
        width,
        fullScreen,
        fullScreenBreakpoint,
        fullWidth,

        // Backdrop
        showBackdrop = true,
        disableBackdropClick = false,
        backdropClassName,

        // Behavior
        disableEscapeKeyDown = false,
        disabled,
        onClose,
        portal = false,

        // Popover mode (opt-in : render via the native Popover API instead of <dialog>)
        usePopover = false,
        id,

        // Content
        children,

        // Styling
        className,
        modalBoxClassName,
        contentClassName,
        titleClassName,

        // Ref
        ref,
    }
    = props ;

    // --------- i18n
    //
    // Resolution order for every label : the explicit prop wins, then the i18n
    // bundle at `path`, then the English last resort below. The last resort is
    // what keeps the component usable with no LocaleProvider at all — hence the
    // non-throwable form of the hook, unlike `Pagination`.

    const {
        agree     : agreeFromI18n    = 'OK' ,
        disagree  : disagreeFromI18n = 'Cancel' ,
        close     : closeFromI18n    = 'Close' ,
        agreeBusy : agreeBusyFromI18n ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const agreeLabel    = agree      ?? agreeFromI18n ;
    const agreeBusyText = agreeBusyLabel ?? agreeBusyFromI18n ?? agreeLabel ;
    const disagreeLabel = disagree   ?? disagreeFromI18n ;
    const closeLabel    = closeTitle ?? closeFromI18n ;

    const dialogRef = useRef( null ) ;
    const titleId   = useId() ;

    // The title names the modal where it is drawn : in the header.
    const hasTitle = Boolean( showHeader && showTitle && title ) ;

    const hasCustomFooter = footerNode !== undefined && footerNode !== null ;

    // `busy` belongs to the standard footer : with a `footerNode`, the caller's own
    // buttons and props decide, as for every other standard-footer prop.
    const isBusy = busy && !hasCustomFooter ;

    // While the agree action runs, nothing may dismiss the modal behind its back.
    const lockBackdrop = disableBackdropClick || isBusy ;
    const lockEscape   = disableEscapeKeyDown || isBusy ;

    if ( process.env.NODE_ENV !== 'production' && hasCustomFooter )
    {
        const overlap = FOOTER_NODE_OVERRIDE_PROPS.filter( key => key in props && props[ key ] !== undefined ) ;
        if ( overlap.length > 0 )
        {
            console.warn(
                `[Modal] \`footerNode\` is set, the following overlapping prop(s) are ignored: ${ overlap.join( ', ' ) }. ` +
                `Move this content into \`footerNode\` itself.`
            ) ;
        }
    }

    // Hooks must run unconditionally (same order on every render) : when no
    // breakpoint is requested we still call the hook with a fallback key and
    // simply ignore its result below.
    const isAboveBreakpoint = useBreakpoint( useScaledBreakpoint( fullScreenBreakpoint ?? 'md' ) ) ;

    const isFullScreen = fullScreen || ( fullScreenBreakpoint ? !isAboveBreakpoint : false ) ;

    const handleRef = node =>
    {
        dialogRef.current = node ;

        if (typeof ref === 'function')
        {
            ref( node ) ;
        }
        else if ( ref )
        {
            ref.current = node ;
        }
    } ;

    // Close the root, whichever kind it is (popover element vs native <dialog>).
    const closeNode = () =>
    {
        const node = dialogRef.current ;
        if ( !node )
        {
            return ;
        }
        if ( node.popover )
        {
            node.hidePopover?.() ;
        }
        else
        {
            node.close?.() ;
        }
    } ;

    // A portaled descendant is a DOM sibling but a REACT-tree descendant, so React
    // bubbles its close / cancel / toggle events up to THIS modal's handlers. We
    // ignore any lifecycle event that does not emanate from OUR own node, otherwise
    // closing an inner (portaled) modal would fire our onClose and dismiss the
    // ancestor too. We `return` (never stopPropagation) : the guard only prevents
    // THIS modal's onClose from firing for a foreign event, while letting it keep
    // bubbling — composable with 3+ nested modals, and blocking no third-party
    // listener. `dialogRef.current` is the <dialog> (or the popover element in
    // popover mode), so a single guard covers both modes.
    const isOwnEvent = e => e.target === dialogRef.current ;

    const handleAgreeClick = e =>
    {
        if ( isBusy )
        {
            return ;
        }

        // Closing first stays the default. With `closeOnAgree={ false }` the caller
        // keeps the modal up through its action — a spinner, locked buttons, an
        // error it can show — and closes it when it is done.
        if ( closeOnAgree )
        {
            closeNode() ;
        }

        onAgree?.( e ) ;
    } ;

    const handleBackdropClick = ( e ) =>
    {
        if ( lockBackdrop )
        {
            e.preventDefault() ;
            return ;
        }

        if ( e.target === e.currentTarget )
        {
            closeNode() ;
        }
    } ;

    const handleCancelClick = e =>
    {
        if ( isBusy )
        {
            return ;
        }

        closeNode() ;
        onCancel?.( e ) ;
    } ;

    const handleClose = e =>
    {
        if ( !isOwnEvent( e ) )
        {
            return ;
        }

        onClose?.( e ) ;
    } ;

    // Native `cancel` event (Escape). Scoped to our own dialog so an inner portaled
    // modal's Escape is not swallowed here — it stays handled by its own modal, and
    // the host's `disableEscapeKeyDown` never preventDefaults the picker's Escape.
    const handleEscapeKey = event =>
    {
        if ( !isOwnEvent( event ) )
        {
            return ;
        }

        if ( lockEscape )
        {
            event.preventDefault() ;
        }
    } ;

    const handleKeyDown = event =>
    {
        // A keydown target is a child element (input…), not the <dialog>, so we use
        // DOM containment rather than `isOwnEvent`. A portaled descendant is NOT a
        // DOM child, so its keydown is ignored here (and stays handled by its own
        // modal).
        if ( !event.currentTarget.contains( event.target ) )
        {
            return ;
        }

        if ( lockEscape && event.key === 'Escape' )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
        }
    } ;

    const modalClasses = getModalClasses({
        placement           : responsivePlacement || placement,
        responsivePlacement ,
        className,
    }) ;

    const modalBoxClasses = getModalBoxClasses({
        maxWidth,
        width,
        fullScreen : isFullScreen,
        fullWidth,
        placement  : responsivePlacement || placement,
        flexLayout : hasCustomFooter,
        className  : modalBoxClassName,
    }) ;

    const modalActionClasses = getModalActionClasses({
        reverse   : footerReverse,
        className : footerClassName,
    }) ;

    const backdropClasses = getModalBackdropClasses({
        className : backdropClassName,
    }) ;

    const contentClasses = hasCustomFooter
        ? cn( 'flex-1 min-h-0 overflow-y-auto p-2 py-4' , contentClassName )
        : cn
        (
            'overflow-y-auto h-full p-2 py-4' ,
            // The header and the footer stay over the content : what takes the focus is scrolled out from under them.
            showHeader && '[--focus-room-top:5.5rem]' ,
            showFooter && '[--focus-room-bottom:5.5rem]' ,
            contentClassName ,
        ) ;

    const headerClasses = hasCustomFooter
        ? cn( 'shrink-0 bg-base-100 border-b border-base-300/60 z-10 p-2 pb-3' , headerClassName )
        : cn( 'sticky top-0 bg-base-100 border-b border-base-300/60 z-10 p-2 pb-3' , headerClassName ) ;

    // Popover mode : 'manual' disables the browser's auto-dismiss so `disableEscapeKeyDown` is honored ;
    // otherwise 'auto' (Escape closes natively, backdrop click via our handler).
    const popoverMode = usePopover ? ( lockEscape ? 'manual' : 'auto' ) : undefined ;

    const handlePopoverToggle = event =>
    {
        if ( !isOwnEvent( event ) )
        {
            return ;
        }

        if ( event.newState === 'closed' )
        {
            onClose?.( event ) ;
        }
    } ;

    const body = (
        <>
            {/* Backdrop */}
            { showBackdrop && (
                // biome-ignore lint/a11y/noStaticElementInteractions: the backdrop is a decorative dismiss surface — Escape (native dialog cancel) is the keyboard equivalent
                // biome-ignore lint/a11y/useKeyWithClickEvents: same — keyboard dismissal goes through Escape, not the backdrop
                <div
                    className = { backdropClasses }
                    onClick   = { handleBackdropClick }
                />
            )}

            <div className={ modalBoxClasses }>

                { showHeader && (
                    <div className={ headerClasses }>
                        <div className="flex items-center gap-3">

                            { showIcon && icon && (
                                <div className="shrink-0">
                                    { icon }
                                </div>
                            )}

                            { showTitle && title && (
                                <h3
                                    className = { cn( "font-bold text-lg flex-1" , titleClassName ) }
                                    id        = { titleId }
                                >
                                    { title }
                                </h3>
                            )}

                            { headerOptions }

                            { showCloseButton && (
                                <button
                                    type       = "button"
                                    aria-label = { closeLabel }
                                    // `ms-auto` so the close button holds the end of
                                    // the row even with no title to push it there —
                                    // a titled header is unaffected, its `flex-1`
                                    // title having already done the pushing.
                                    className  = { cn( "btn btn-md btn-circle btn-ghost ms-auto" , closeClassName ) }
                                    onClick    = { handleCancelClick }
                                    disabled   = { disabled || isBusy }
                                    title      = { closeLabel }
                                >
                                    { closeIcon }
                                </button>
                            )}
                        </div>
                    </div>
                )}

                <div className={ contentClasses }>
                    { children }
                </div>

                { hasCustomFooter ? (
                    <div className="shrink-0 bg-base-100 border-t border-base-300/60">
                        { footerNode }
                    </div>
                ) : showFooter && (
                    <div className="sticky bottom-0 bg-base-100 border-t border-base-300/60 p-0">

                        <div className={ modalActionClasses }>

                            { footerOptions }

                            { showDisagree && (
                                <Button
                                    color    = { disagreeColor }
                                    onClick  = { handleCancelClick }
                                    disabled = { disabled || disagreeDisabled || isBusy }
                                >
                                    { disagreeIcon }
                                    { disagreeLabel }
                                </Button>
                            )}

                            { showAgree && (
                                <Button
                                    color        = { agreeColor }
                                    disabled     = { disabled || agreeDisabled }
                                    loading      = { isBusy }
                                    loadingLabel = { agreeBusyText }
                                    onClick      = { handleAgreeClick }
                                >
                                    { agreeIcon }
                                    { agreeLabel }
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    ) ;

    const node = usePopover
        ? (
            <div
                role            = "dialog"
                aria-label      = { hasTitle ? undefined : ariaLabel }
                aria-labelledby = { hasTitle ? titleId : undefined }
                ref             = { handleRef }
                id              = { id }
                popover         = { popoverMode }
                className       = { modalClasses }
                onToggle        = { handlePopoverToggle }
            >
                { body }
            </div>
        )
        : (
            <dialog
                aria-label      = { hasTitle ? undefined : ariaLabel }
                aria-labelledby = { hasTitle ? titleId : undefined }
                ref             = { handleRef }
                className       = { modalClasses }
                onClose         = { handleClose }
                onCancel        = { handleEscapeKey }
                onKeyDown       = { handleKeyDown }
            >
                { body }
            </dialog>
        ) ;

    // `Portal` holds the server and hydration gate itself, so there is nothing
    // left to wait for here — and waiting was harmful. Rendering the dialog in
    // place first and portalling it on the next commit puts two different element
    // types at the same position : React unmounts the node and mounts a new one.
    // The ref detaches and re-attaches with it, and a `showModal()` played on the
    // first node dies with it. One element type, one mount, one ref.
    return portal ? <Portal contentRef={ dialogRef }>{ node }</Portal> : node ;
} ;

Modal.displayName = 'Modal' ;

export default Modal ;
