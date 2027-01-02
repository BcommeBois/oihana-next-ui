'use client' ;

import { useCallback , useEffect , useLayoutEffect , useRef , useState } from 'react' ;

import clamp from 'vegas-js-core/src/maths/clamp';

import cn from '../themes/helpers/cn' ;

import useI18n   from '../contexts/locale/useI18n' ;
import NO_LOCALE from '../contexts/locale/noLocale' ;

import resolveDropdownPosition from '../themes/helpers/resolveDropdownPosition' ;
import useBreakpoint           from '../themes/hooks/useBreakpoint' ;

import Portal from './Portal' ;

/** Always render as a dropdown anchored to the trigger. */
export const DROPDOWN = 'dropdown' ;

/** Always render as a (bottom-sheet on mobile) modal. */
export const MODAL = 'modal' ;

/** Dropdown on `md`+ screens, modal below. */
export const RESPONSIVE = 'responsive' ;

const GAP = 6 ;

/** A panel taller than the screen scrolls, and does not hand the movement to the page. */
const SCROLL = 'overflow-y-auto overscroll-contain' ;

/** The buttons stay in view while the content scrolls. The shadow hides it in the padding under them. */
const FOOTER = '[--focus-room-bottom:0px] sticky bottom-3 z-10 mt-3 flex justify-end gap-2 border-t border-base-300 bg-base-100 pt-3 shadow-[0_0.75rem_0_var(--color-base-100)]' ;

/** With these buttons, what takes the focus is scrolled out from under them. */
const FOOTER_ROOM = '[--focus-room-bottom:5rem]' ;

/**
 * Responsive popover that hosts arbitrary content (a calendar, a time picker, a
 * menu…) as either a dropdown anchored to a trigger or a modal, with an optional
 * Apply / Cancel footer.
 *
 * - **dropdown** — portaled, `position: fixed` panel anchored to the trigger. The
 *   opening `direction` (top / bottom) and `placement` (start / center / end) come
 *   from {@link module:themes/hooks/useDropdownPosition} (computed from where the
 *   trigger sits in the viewport); the panel is then clamped to stay fully on-screen.
 *   No clipping by overflow ancestors. Dismissed on outside click / `Escape` /
 *   scroll / resize.
 * - **modal** — portaled bottom-sheet on mobile (centered card on `sm`+), `w-fit`
 *   so it hugs the content. Dismissed on backdrop click / `Escape`.
 *
 * In both, a content taller than the screen scrolls inside the panel, its footer in view.
 *
 * `display='responsive'` (default) picks dropdown on `md`+ and modal below.
 *
 * **`autoPosition`** lets the dropdown choose its own side instead of taking
 * `direction` / `placement` : at the opening, before paint, it reads the
 * anchor's rect and resolves them with
 * {@link module:themes/helpers/resolveDropdownPosition} — below if the panel
 * fits there, else above, else the roomier side ; aligned against the edge that
 * has room. The judgement runs on `panelWidth` / `panelHeight`, an ESTIMATE of
 * the full panel : a list that loads after the opening measures empty at that
 * moment, and a panel judged on it would open downward and overflow a moment
 * later. The fine clamp that keeps the panel on screen still measures the real
 * box.
 *
 * When the trigger sits inside an open `<dialog>` (a {@link Modal}),
 * the panel portals **into that dialog** instead of `document.body` : body-level
 * content under a modal dialog is inert and paints below the top layer, so the
 * panel would be invisible and unclickable. Children of the dialog stay
 * interactive and paint within its top-layer entry (same technique as the toast
 * provider).
 *
 * **Outside click.** A click in the panel, on the trigger, or in anything the
 * panel renders through a portal — a nested picker's calendar, a dropdown, a
 * floating tooltip — keeps it open : such content sits outside the panel in the
 * DOM but inside it in the React tree, and the panel's `onMouseDown` sees it.
 * Any other click closes it. Known limit : a portalled descendant with its OWN
 * scrolling area still closes the popover when it scrolls, since scroll events
 * do not travel the React tree the same way.
 *
 * @module components/Popover
 *
 * @param {Object} props
 * @param {React.RefObject<HTMLElement>} props.anchorRef - The trigger element to anchor to.
 * @param {boolean} props.isOpen - Open state.
 * @param {() => void} props.onClose - Close handler.
 * @param {'responsive'|'dropdown'|'modal'} [props.display='responsive'] - Display mode.
 * @param {'top'|'bottom'} [props.direction='bottom'] - Opening direction (from useDropdownPosition). Ignored with `autoPosition`.
 * @param {'start'|'center'|'end'} [props.placement='start'] - Horizontal alignment (from useDropdownPosition). Ignored with `autoPosition`.
 * @param {boolean} [props.autoPosition=false] - **Dropdown only.** Resolve `direction` and `placement` from the anchor at the opening, on the estimated panel size.
 * @param {number} [props.panelWidth=288] - With `autoPosition` : the estimated panel width, in px.
 * @param {number} [props.panelHeight=360] - With `autoPosition` : the estimated FULL panel height, in px — its content loaded. An over-estimate flips it for nothing.
 * @param {string} [props.panelClassName] - Extra classes for the panel.
 * @param {React.ReactNode} [props.title] - **Full-screen only.** Heading of the panel, beside the close button.
 * @param {string} [props.closeLabel] - Close button label. Defaults to the i18n `close` key read at `path`, then `'Close'`.
 * @param {boolean} [props.fullScreen=false] - **Modal mode only.** The panel fills the viewport instead of hugging its content. Right when the content is a list of unknown length — a day's events, an editor — where a card that grows with its content is worse than one that simply owns the screen. Ignored by the dropdown, which is anchored and sized by its trigger.
 * @param {boolean} [props.showFooter=false] - Render the Apply / Cancel footer.
 * @param {() => void} [props.onApply] - Apply button handler.
 * @param {() => void} [props.onCancel] - Cancel button handler.
 * @param {boolean} [props.applyDisabled=false] - Disable the Apply button.
 * @param {string} [props.applyLabel] - Apply button label. Defaults to the i18n `apply` key read at `path`, then `'Apply'`.
 * @param {string} [props.cancelLabel] - Cancel button label. Defaults to the i18n `cancel` key read at `path`, then `'Cancel'`.
 * @param {string} [props.path='components.picker'] - i18n path the `apply` / `cancel` labels are read from.
 * @param {string} [props.ariaLabel] - Accessible name for the panel (when there is no visible title).
 * @param {string} [props.ariaLabelledBy] - Id of the element that labels the panel (takes precedence over ariaLabel).
 * @param {React.RefObject<HTMLElement>} [props.initialFocusRef] - Element to focus on open (defaults to the panel itself).
 * @param {boolean} [props.trapFocus] - Trap Tab inside the panel (defaults to true in modal mode, false as a dropdown).
 * @param {React.ReactNode} props.children - The popover content.
 */
const Popover =
({
    anchorRef ,
    isOpen ,
    onClose ,
    display = RESPONSIVE ,
    direction = 'bottom' ,
    placement = 'start' ,
    autoPosition = false ,
    panelWidth   = 288 ,
    panelHeight  = 360 ,
    panelClassName ,
    closeLabel ,
    fullScreen = false ,
    title ,
    showFooter = false ,
    onApply ,
    onCancel ,
    applyDisabled = false ,
    applyLabel ,
    cancelLabel ,
    ariaLabel ,
    ariaLabelledBy ,
    initialFocusRef ,
    trapFocus ,
    path = 'components.picker' ,
    children ,
}) =>
{
    // Same resolution order as `Modal` : the explicit prop wins, then the i18n
    // bundle at `path`, then the English last resort — non-throwable, so the
    // popover renders with no LocaleProvider in the tree.
    const {
        apply  : applyFromI18n  = 'Apply' ,
        cancel : cancelFromI18n = 'Cancel' ,
        close  : closeFromI18n  = 'Close' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const applyText  = applyLabel  ?? applyFromI18n ;
    const cancelText = cancelLabel ?? cancelFromI18n ;
    const closeText  = closeLabel  ?? closeFromI18n ;

    const isMdUp  = useBreakpoint( 'md' , { scaled : true } ) ;
    const asModal = display === MODAL || ( display === RESPONSIVE && !isMdUp ) ;

    const shouldTrap = trapFocus ?? asModal ;

    const panelRef = useRef( null ) ;

    // Set by the panel's React `onMouseDown`, read by the document listener. A
    // descendant rendered through a portal — a nested picker's calendar, a
    // dropdown, a floating tooltip — sits outside the panel in the DOM, so
    // `contains` calls its click « outside ». React, though, bubbles the event
    // along the component tree, portals included, and runs before a listener
    // on `document` : the flag says the click came from inside.
    const insideRef = useRef( false ) ;

    const markInside = useCallback( () => { insideRef.current = true ; } , [] ) ;
    const [ coords , setCoords ] = useState( null ) ;

    // A callback ref is what says *when* the panel arrives, and the positioning
    // effect below depends on it rather than on `isOpen` alone. Measuring on
    // `isOpen` is measuring on the wrong signal : the two coincide only while the
    // panel mounts in the same commit that opens it. A portal renders nothing
    // through hydration, so a popover opened that early has no panel to measure
    // yet — and a layout effect that reads an empty ref gives up and is never
    // asked again, leaving the dropdown `visibility: hidden` for good.
    //
    // Detaching is the other half : dropping the measurement with the node keeps
    // the next opening from painting a frame at the previous trigger's position.
    const [ panel , setPanel ] = useState( null ) ;

    const setPanelRef = useCallback( ( node ) =>
    {
        panelRef.current = node ;
        setPanel( node ) ;

        // Closing drops the measurement with the node : kept, it would paint the
        // next opening at the previous trigger's position for a frame.
        if ( !node )
        {
            setCoords( null ) ;
        }
    }
    , [] ) ;

    // ---- Dropdown positioning (fixed, from the anchor rect + computed direction/placement).
    useLayoutEffect( () =>
    {
        if ( !isOpen || asModal || !anchorRef?.current || !panel )
        {
            return ;
        }

        const rect = anchorRef.current.getBoundingClientRect() ;
        const pw   = panel.offsetWidth ;
        const ph   = panel.offsetHeight ;
        const vw   = window.innerWidth ;
        const vh   = window.innerHeight ;

        // The side is judged on the ESTIMATED panel ; the clamp below on the real one.
        const side = autoPosition
            ? resolveDropdownPosition( rect , { panelWidth , panelHeight , viewportWidth : vw , viewportHeight : vh } )
            : { direction , placement } ;

        let top = side.direction === 'top' ? rect.top - GAP - ph : rect.bottom + GAP ;
        let left = side.placement === 'end'
            ? rect.right - pw
            : side.placement === 'center'
                ? rect.left + rect.width / 2 - pw / 2
                : rect.left ;

        top  = clamp( top  , GAP , Math.max( GAP , vh - ph - GAP ) ) ;
        left = clamp( left , GAP , Math.max( GAP , vw - pw - GAP ) ) ;

        setCoords({ top , left }) ;
    }
    , [ isOpen , asModal , anchorRef , direction , placement , autoPosition , panelWidth , panelHeight , panel ] ) ;

    // ---- Dismiss : outside click, Escape, scroll / resize (dropdown only).
    useEffect( () =>
    {
        if ( !isOpen )
        {
            return ;
        }

        // A flag left over from a click that closed the previous opening must not
        // spare the first outside click of this one.
        insideRef.current = false ;

        const onKey = ( event ) =>
        {
            if ( event.key === 'Escape' )
            {
                // Consume the key : without preventDefault a host <dialog> (Modal)
                // would also receive its native Escape-cancel and close along with
                // the popover — Escape must dismiss the topmost surface only.
                event.preventDefault() ;
                onClose?.() ;
                return ;
            }

            // Focus trap (modal) : keep Tab cycling inside the panel.
            if ( event.key === 'Tab' && shouldTrap && panelRef.current )
            {
                const focusables = panelRef.current.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                ) ;

                if ( focusables.length === 0 )
                {
                    event.preventDefault() ;
                    panelRef.current.focus() ;
                    return ;
                }

                const first = focusables[ 0 ] ;
                const last  = focusables[ focusables.length - 1 ] ;

                if ( event.shiftKey && document.activeElement === first )
                {
                    event.preventDefault() ;
                    last.focus() ;
                }
                else if ( ! event.shiftKey && document.activeElement === last )
                {
                    event.preventDefault() ;
                    first.focus() ;
                }
            }
        } ;

        const onPointerDown = ( event ) =>
        {
            if ( insideRef.current )
            {
                insideRef.current = false ;
                return ;
            }

            if ( panelRef.current?.contains( event.target ) || anchorRef?.current?.contains( event.target ) )
            {
                return ;
            }
            onClose?.() ;
        } ;

        const onResize = () =>
        {
            if ( !asModal )
            {
                onClose?.() ;
            }
        } ;

        // Page scroll closes the dropdown (it would detach from the anchor) — but a
        // scroll **inside** the panel (e.g. a time-picker column, or the columns'
        // auto-centering) must NOT close it.
        const onScroll = ( event ) =>
        {
            if ( asModal || panelRef.current?.contains( event.target ) )
            {
                return ;
            }
            onClose?.() ;
        } ;

        document.addEventListener( 'keydown'   , onKey         ) ;
        document.addEventListener( 'mousedown' , onPointerDown ) ;

        window.addEventListener( 'resize' , onResize ) ;
        window.addEventListener( 'scroll' , onScroll , true ) ;

        return () =>
        {
            document.removeEventListener( 'keydown' , onKey ) ;
            document.removeEventListener( 'mousedown' , onPointerDown ) ;

            window.removeEventListener( 'resize' , onResize ) ;
            window.removeEventListener( 'scroll' , onScroll , true ) ;
        } ;
    }
    , [ isOpen , asModal , onClose , anchorRef , shouldTrap ] ) ;

    // ---- Focus management : move focus into the panel on open and restore it to
    // the trigger on close — a dialog should capture focus, not leave it behind.
    useEffect( () =>
    {
        if ( !isOpen )
        {
            return ;
        }

        // Restore to whatever held focus when we opened (the trigger the user
        // clicked) ; fall back to the anchor. Captured now, before we move focus.
        const active    = typeof document !== 'undefined' ? document.activeElement : null ;
        const restoreTo = ( active instanceof HTMLElement ) ? active : ( anchorRef?.current ?? null ) ;

        // Next frame : the portal is mounted and (for dropdowns) positioned.
        const raf = requestAnimationFrame( () =>
        {
            const target = initialFocusRef?.current ?? panelRef.current ;
            target?.focus?.() ;
        } ) ;

        return () =>
        {
            cancelAnimationFrame( raf ) ;
            restoreTo?.focus?.() ;
        } ;
    }
    , [ isOpen , anchorRef , initialFocusRef ] ) ;

    if ( !isOpen )
    {
        return null ;
    }

    // Inside a top-layer host — a modal <dialog> (Modal) or an open popover
    // element (Modal usePopover) — the panel must portal INTO that host, not to
    // document.body : children of the host stay interactive (not inert) and
    // paint within its top-layer entry, while a body-level panel would sit
    // under the host's backdrop / surface (and be inert under a modal dialog).
    // The panel is position:fixed, so it stays out of the .modal grid flow and
    // its viewport coordinates remain valid. Standalone (no top-layer
    // ancestor) : document.body. `:popover-open` can be unsupported (older
    // browsers) — fall back to the dialog-only lookup rather than throwing.
    let hostTopLayer = null ;

    try
    {
        hostTopLayer = anchorRef?.current?.closest?.( 'dialog[open], [popover]:popover-open' ) ?? null ;
    }
    catch
    {
        hostTopLayer = anchorRef?.current?.closest?.( 'dialog[open]' ) ?? null ;
    }

    const containerRef = hostTopLayer ? { current : hostTopLayer } : undefined ;

    const footer = showFooter
        ? (
            <div className={ FOOTER }>
                <button type="button" className="btn btn-ghost btn-sm" onClick={ onCancel }>
                    { cancelText }
                </button>
                <button type="button" className="btn btn-primary btn-sm" disabled={ applyDisabled } onClick={ onApply }>
                    { applyText }
                </button>
            </div>
        )
        : null ;

    if ( asModal )
    {
        return (
            <Portal containerRef={ containerRef }>
                <div className={ cn( 'fixed inset-0 z-60 flex' , !fullScreen && 'items-center justify-center p-3' ) }>
                    {/* biome-ignore lint/a11y/noStaticElementInteractions: the backdrop is a decorative dismiss surface — Escape is the keyboard equivalent */}
                    {/* biome-ignore lint/a11y/useKeyWithClickEvents: same — keyboard dismissal goes through Escape, not the backdrop */}
                    <div className="absolute inset-0 bg-black/40" onClick={ onClose } />
                    <div
                        ref             = { setPanelRef }
                        aria-label      = { ariaLabel }
                        aria-labelledby = { ariaLabelledBy }
                        aria-modal      = "true"
                        onMouseDown     = { markInside }
                        className       = { cn
                        (
                            'relative z-10 border-base-300 bg-base-100 p-3 shadow-xl' ,
                            fullScreen
                                ? 'flex h-full w-full flex-col rounded-none border-0'
                                : cn( 'w-fit max-h-full max-w-full border rounded-box' , SCROLL , showFooter && FOOTER_ROOM ) ,
                            panelClassName ,
                        ) }
                        role            = "dialog"
                        tabIndex        = { -1 }
                    >
                        {/* A panel filling the screen hides whatever was behind it, so the
                            way out has to be visible rather than remembered : a cross where
                            every dialog puts one, and a button at the bottom for the thumb
                            that will never reach the top of a phone. */}
                        { fullScreen && (
                            <div className="mb-2 flex shrink-0 items-center gap-2 border-b border-base-300 pb-2">
                                <span className="min-w-0 flex-1 truncate text-longer:whitespace-normal text-longer:wrap-break-word text-base font-semibold first-letter:uppercase">{ title }</span>
                                <button
                                    type       = "button"
                                    className  = "btn btn-ghost btn-sm btn-square"
                                    onClick    = { onClose }
                                    aria-label = { closeText }
                                >
                                    <span aria-hidden="true" className="text-lg leading-none">×</span>
                                </button>
                            </div>
                        ) }

                        <div className={ fullScreen ? 'min-h-0 flex-1 overflow-y-auto' : undefined }>
                            { children }
                        </div>

                        { footer }

                        { fullScreen && !showFooter && (
                            <div className="mt-2 shrink-0 border-t border-base-300 pt-2">
                                <button type="button" className="btn btn-block btn-sm" onClick={ onClose }>
                                    { closeText }
                                </button>
                            </div>
                        ) }
                    </div>
                </div>
            </Portal>
        ) ;
    }

    return (
        <Portal containerRef={ containerRef }>
            <div
                ref             = { setPanelRef }
                aria-label      = { ariaLabel }
                aria-labelledby = { ariaLabelledBy }
                className       = { cn( 'fixed z-60 w-fit max-h-[calc(100dvh-12px)] max-w-[calc(100vw-12px)] border border-base-300 bg-base-100 p-3 shadow-lg rounded-box' , SCROLL , showFooter && FOOTER_ROOM , panelClassName ) }
                onMouseDown     = { markInside }
                role            = "dialog"
                style           = { coords ? { top : coords.top , left : coords.left } : { top : 0 , left : 0 , visibility : 'hidden' } }
                tabIndex        = { -1 }
            >
                { children }
                { footer }
            </div>
        </Portal>
    ) ;
} ;

Popover.displayName = 'Popover' ;

export default Popover ;
