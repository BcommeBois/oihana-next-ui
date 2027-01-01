/**
 * Drawer layout component for DaisyUI.
 *
 * Note — `drawer-content` MUST keep its `relative` class. daisyUI's `.drawer` grid is
 * `position:relative` while `.drawer-content` is unpositioned by default. An absolutely
 * positioned descendant (e.g. `Pagination`'s `sr-only` live region, a JS-less tooltip…)
 * would then take `.drawer` as its containing block — which sits *above* the scroll
 * container. `overflow` only clips descendants whose containing block is the scroll
 * container or below it, so such an element escapes `drawer-content`'s `overflow-y-auto`
 * clip, settles at its static position (bottom of a long list) and inflates the drawer's
 * scrollable height — leaving any outer scroll wrapper adrift in empty space. Making
 * `drawer-content` `relative` re-anchors those descendants on it, restoring the clip.
 * Do not remove `relative` in a refactor.
 *
 * Open under its breakpoint, it takes the focus, keeps the page behind out of reach, and closes
 * with `Escape`.
 *
 * @module display/Drawer
 * @see https://daisyui.com/components/drawer
 */

'use client' ;

import { Suspense , useId , useEffect , useLayoutEffect , useRef } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

import useResetScroll from '../../hooks/useResetScroll' ;

import useDrawerFocus from './useDrawerFocus' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import { breakpoints } from '../../themes/enums/breakpoints' ;

/**
 * @typedef {'start' | 'end'} DrawerAlign
 */

export const START = 'start' ;
export const END   = 'end' ;

/**
 * No transition on the sidebar nor on what it holds, while the breakpoint flips.
 * Important, to hold back a transition written in a `style` too, without erasing it.
 */
const FREEZE_CLASSES = [ 'transition-none!' , '**:transition-none!' ] ;

/** Holds back the transitions of an element for the time of two frames. */
const freeze = element =>
{
    if ( !element )
    {
        return ;
    }

    element.classList.add( ...FREEZE_CLASSES ) ;

    requestAnimationFrame( () =>
    {
        requestAnimationFrame( () => element.classList.remove( ...FREEZE_CLASSES ) ) ;
    } ) ;
} ;

/**
 * Resets the content's scroll on a route change, and renders nothing.
 *
 * A component of its own because `useResetScroll` reads the search parameters :
 * on a prerendered page whatever reads them is left to the client, up to the
 * nearest `Suspense`. Called in `Drawer` itself, that would be the whole shell.
 *
 * @param {Object} props
 * @param {Object} [props.options] - The options of `useResetScroll`.
 * @param {React.RefObject} props.target - The scroll container.
 */
const DrawerScrollReset = ( { options , target } ) =>
{
    useResetScroll( target , options ) ;

    return null ;
} ;

/**
 * @param {Object} props
 * @param {DrawerAlign} [props.align='start'] - Sidebar placement.
 * @param {string} [props.breakpoint='lg'] - Responsive breakpoint for permanent sidebar : `md`, `lg`, `xl` or `2xl`. Wider when the reader enlarges the texts.
 * @param {React.ReactNode} props.children - Page content.
 * @param {string} [props.className] - Additional class on root.
 * @param {string} [props.closeAriaLabel] - Aria label for overlay. Defaults to the i18n `close` key read at `path`, then `'Close sidebar'`.
 * @param {string} [props.contentClassName] - Additional class on drawer-content.
 * @param {string} [props.mainId] - The `id` of the `main` of the page.
 * @param {React.ReactNode} [props.navBar] - Navbar element.
 * @param {Function} [props.onClose] - Called when overlay is clicked.
 * @param {boolean} [props.open=false] - Drawer open state (mobile only).
 * @param {string} [props.path='components.dashboard'] - i18n path this label is read from.
 * @param {React.Ref} [props.ref] - Forwarded ref.
 * @param {Object|boolean} [props.scrollReset] - How the content scrolls back to the top on a route change — `{ behavior , disabled , ignore }`, or `false` to turn it off. `ignore` names the query parameters that do not move the page : a control swapping one card in place writes one, and sending the reader back to the top is the one thing nobody asked for. See `useResetScroll`.
 * @param {React.ReactNode} [props.sideBar] - Sidebar content.
 * @param {string} [props.sideBarClassName] - Additional class on drawer-side.
 * @param {string} [props.sideBarId] - The `id` of drawer-side.
 */
const Drawer =
({
    align = START ,
    breakpoint : breakpointAtDefault = 'lg' ,
    children ,
    className ,
    closeAriaLabel ,
    contentClassName ,
    mainId ,
    navBar ,
    onClose ,
    open = false ,
    path = 'components.dashboard' ,
    ref ,
    scrollReset ,
    sideBar ,
    sideBarClassName ,
    sideBarId ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    // Larger texts need a wider screen to keep the menu beside the page.
    const breakpoint = useScaledBreakpoint( breakpointAtDefault ) ;

    const drawerId   = useId() ;
    const contentRef = useRef( null ) ;
    const sideRef    = useRef( null ) ;

    // The size of the texts moves the menu as a change of window does : at once.
    const drawnRef = useRef( breakpoint ) ;

    useLayoutEffect( () =>
    {
        if ( drawnRef.current !== breakpoint )
        {
            drawnRef.current = breakpoint ;

            freeze( sideRef.current ) ;
        }
    }
    , [ breakpoint ] ) ;

    // Handle responsive breakpoint changes
    useEffect( () =>
    {
        const width = breakpoints[ breakpoint ] ;
        if ( !width ) return ;

        const mq = window.matchMedia( `(min-width: ${ width })` ) ;

        const handleChange = ( e ) =>
        {
            // Reset mobile drawer state when entering desktop
            if ( e.matches )
            {
                onClose?.() ;
            }

            // Disable transition during breakpoint change
            freeze( sideRef.current ) ;
        } ;

        if ( mq.matches )
        {
            onClose?.() ;
        }

        mq.addEventListener( 'change' , handleChange ) ;

        return () => mq.removeEventListener( 'change' , handleChange ) ;
    }
    , [ breakpoint , onClose ] ) ;

    useDrawerFocus( { breakpoint , contentRef , onClose , open , sideRef } ) ;

    const close = () => onClose?.() ;

    const closeLabel = closeAriaLabel ?? labels.close ?? 'Close sidebar' ;

    const breakpointClass =
    {
        md : 'md:drawer-open' ,
        lg : 'lg:drawer-open' ,
        xl : 'xl:drawer-open' ,
        '2xl' : '2xl:drawer-open' ,
    } ;

    const classNames = cn
    (
        'drawer' ,
        breakpointClass[ breakpoint ] ,
        { 'drawer-end' : align === END } ,
        className ,
    ) ;

    const contentClassNames = cn
    (
        'drawer-content relative flex flex-col h-dvh min-w-0 overflow-y-auto' ,
        contentClassName ,
    ) ;

    const sideBarClassNames = cn
    (
        'drawer-side z-50' ,
        sideBarClassName ,
    ) ;

    return (
        <div className={ classNames } ref={ ref }>

            <input
                id        = { drawerId }
                className = "drawer-toggle"
                type      = "checkbox"
                checked   = { open }
                onChange  = { close }
                tabIndex  = { -1 }
                aria-hidden
            />

            <div className={ contentClassNames } ref={ contentRef }>
                { navBar }
                <main className="flex flex-1 flex-col *:min-w-0" id={ mainId }>
                    { children }
                </main>
            </div>

            <div className={ sideBarClassNames } id={ sideBarId } ref={ sideRef }>
                { /* A label cannot be reached nor pressed by the keyboard. A button would be, even with the menu beside the page. */ }
                { open
                    ? <button aria-label={ closeLabel } className="drawer-overlay" onClick={ close } type="button" />
                    : <label htmlFor={ drawerId } className="drawer-overlay" aria-label={ closeLabel } /> }
                { sideBar }
            </div>

            { /* Last, so its effect still runs after those of the content and the sidebar.
                 `false` is the shorthand for `{ disabled : true }` — the whole shell stops
                 resetting, which is coarse and occasionally what a page wants. */ }
            <Suspense fallback={ null }>
                <DrawerScrollReset
                    options = { scrollReset === false ? { disabled : true } : scrollReset }
                    target  = { contentRef }
                />
            </Suspense>

        </div>
    ) ;
} ;

export default Drawer ;