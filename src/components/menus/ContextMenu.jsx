'use client' ;

/**
 * A menu that opens where it is asked : at the pointer of a right click, or
 * under an element from the keyboard. Its open state comes from
 * `hooks/useContextMenu`, spread as `props` :
 *
 * ```jsx
 * const menu = useContextMenu() ;
 *
 * <li { ...menu.bind( file ) }>{ file.name }</li>
 *
 * <ContextMenu { ...menu.props } items={ itemsOf( menu.payload ) } />
 * ```
 *
 * 🔑 **It stays on screen.** Without room on the right or below, it opens on
 * the other side of the point — the way a desktop does — then holds inside
 * the window. It moves again when a sub-menu unfolds.
 *
 * 🔑 **It is drawn above everything.** It goes to the browser's top layer
 * (`popover="manual"`), so a panel, a modal or a transformed parent cannot
 * cover or clip it ; inside an open `<dialog>`, it is drawn in it, where it
 * stays reachable.
 *
 * 🔑 **It closes** on `Escape` (the focus goes back to the target), a press
 * outside, `Tab`, a scroll of the page, a resize, the window losing the focus,
 * and a choice — unless `closeOnSelect` is off.
 *
 * 🔑 **From the keyboard** : `↑` `↓` move from an entry to the next, `Home`
 * and `End` to the first and the last ; `Enter` and `Space` choose.
 *
 * **Entries** take the shape of `Dropdown`'s : an icon, a label, `href` or
 * `onClick`, `active`, `disabled`, a `divider`, a `title`, a `section` with its
 * own `items` — and three more :
 * - `type : 'submenu'` : a label that unfolds its `items` in place ;
 * - `target` : with `href`, a plain link opening there (`'_blank'`) ;
 * - `download` : with `href`, a plain link that downloads (`true`, or the
 *   name of the file).
 *
 * A divider leading, trailing or following another is dropped : entries
 * gathered by rights can leave a group empty without leaving its line.
 *
 * `onClick` receives the event and the `payload` the menu was opened on.
 *
 * @module components/menus/ContextMenu
 *
 * @example
 * ```jsx
 * import ContextMenu    from 'oihana-next-ui/components/menus/ContextMenu' ;
 * import useContextMenu from 'oihana-next-ui/hooks/useContextMenu' ;
 *
 * const menu = useContextMenu() ;
 *
 * <div { ...menu.bind( photo ) }>…</div>
 *
 * <ContextMenu
 *     { ...menu.props }
 *     label = "Photo"
 *     items = {[
 *         { id : 'open'  , label : 'Open'             , href : `/photos/${ menu.payload?.id }` } ,
 *         { id : 'tab'   , label : 'Open in a new tab' , href : `/photos/${ menu.payload?.id }` , target : '_blank' } ,
 *         { id : 'get'   , label : 'Download'         , href : menu.payload?.url , download : true } ,
 *         { id : 'share' , type  : 'submenu' , label : 'Share' , items : [
 *             { id : 'copy' , label : 'Copy the link' , onClick : ( event , photo ) => copy( photo.url ) } ,
 *         ] } ,
 *         { id : 'sep'   , type  : 'divider' } ,
 *         { id : 'del'   , label : 'Delete' , className : 'text-error' , onClick : ( event , photo ) => remove( photo ) } ,
 *     ]}
 * />
 * ```
 */

import { useEffect , useLayoutEffect , useRef } from 'react' ;

import { createPortal } from 'react-dom' ;

import NextLink from 'next/link' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import cn             from '../../themes/helpers/cn' ;
import getMenuClasses from '../../themes/navigation/menu' ;

/**
 * The entries the arrows move between.
 * @type {string}
 */
const ENTRIES = '[role="menuitem"]:not([aria-disabled="true"])' ;

/**
 * The panel's own classes : the browser's popover look undone (`m-0`,
 * `inset-auto`), and hidden until it is placed. The `menu` list sits inside.
 * @type {string}
 */
const PANEL_CLASS = 'fixed inset-auto m-0 z-[1000] outline-none min-w-48 max-w-[calc(100vw-1rem)] max-h-[calc(100vh-1rem)] overflow-auto rounded-box border border-base-300 bg-base-100 p-1 text-base-content shadow-lg invisible' ;

/**
 * @typedef {Object} ContextMenuItem
 * @property {string} [id] - Stable key.
 * @property {'item'|'divider'|'title'|'section'|'submenu'} [type='item'] - Its kind. A `section` heads its `items`, always shown ; a `submenu` unfolds them on demand.
 * @property {React.ReactNode} [label] - Its text.
 * @property {React.ReactNode} [icon] - A leading icon.
 * @property {number} [count] - A small badge at its end.
 * @property {ContextMenuItem[]} [items] - The entries of a `section` or a `submenu`.
 * @property {string} [href] - A link : a `next/link`, or a plain `<a>` with `target`, `download` or `native`.
 * @property {string} [target] - With `href`, where the link opens (`'_blank'`) ; `rel="noopener noreferrer"` goes with `'_blank'`.
 * @property {boolean|string} [download] - With `href`, the link downloads ; a string names the file.
 * @property {boolean} [native=false] - With `href`, a plain `<a>` : a full page load.
 * @property {( event : Event , payload : * ) => void} [onClick] - Called on a choice, also for a link.
 * @property {boolean} [active] - `menu-active`.
 * @property {boolean} [disabled] - Shown, not chosen.
 * @property {string} [className] - Classes for the entry (`text-error` for a destructive one).
 */

/**
 * Drops the dividers that would separate nothing : leading, trailing, or
 * after another one.
 * @param {ContextMenuItem[]} items
 * @returns {ContextMenuItem[]}
 */
const tidy = ( items = [] ) =>
{
    const kept = [] ;

    for ( const item of items )
    {
        if ( !item )
        {
            continue ;
        }

        const divider = item.type === 'divider' ;

        if ( divider && ( kept.length === 0 || kept.at( -1 ).type === 'divider' ) )
        {
            continue ;
        }

        kept.push( item ) ;
    }

    while ( kept.length > 0 && kept.at( -1 ).type === 'divider' )
    {
        kept.pop() ;
    }

    return kept ;
} ;

/**
 * Where an edge goes on one axis : at the point when the panel fits, on the
 * other side of `flip` when it does not, and inside the window in any case.
 * @param {number} point  - The point asked.
 * @param {number} flip   - Where the far edge goes when the panel opens backwards.
 * @param {number} size   - The panel's size on that axis.
 * @param {number} room   - The window's size on that axis.
 * @param {number} margin - The space kept to the window's edges.
 * @returns {number}
 */
const place = ( point , flip , size , room , margin ) =>
{
    let start = point + size <= room - margin ? point : flip - size ;

    start = Math.min( start , room - margin - size ) ;

    return Math.max( margin , start ) ;
} ;

/**
 * @param {Object}  props
 * @param {boolean} [props.open=false]      - Shown.
 * @param {number}  [props.x=0]             - Where it opens, from the window's left (`clientX`).
 * @param {number}  [props.y=0]             - Where it opens, from the window's top (`clientY`).
 * @param {number}  [props.flipX]           - Where its right edge goes when it opens to the left ; `x` by default.
 * @param {number}  [props.flipY]           - Where its bottom edge goes when it opens upwards ; `y` by default.
 * @param {boolean} [props.keyboard=false]  - Opened from the keyboard : its first entry takes the focus.
 * @param {?HTMLElement} [props.target]     - The element it was opened on : the focus goes back to it on `Escape`, and an open `<dialog>` around it holds the menu.
 * @param {*}       [props.payload]         - What it was opened on, handed to each `onClick`.
 * @param {Function} [props.onClose]        - Asked to close it.
 * @param {ContextMenuItem[]} [props.items] - Its entries. Ignored when `children` is given.
 * @param {React.ReactNode | ((state : { close : Function , payload : * }) => React.ReactNode)} [props.children] - Raw `<li>` entries, instead of `items`.
 * @param {string}  [props.label]           - Its accessible name.
 * @param {import('../../themes/navigation/menu').MenuSize} [props.size] - The menu's size (xs, sm, md, lg).
 * @param {string}  [props.className]       - More classes for the panel.
 * @param {boolean} [props.closeOnSelect=true] - Close after a choice.
 * @param {number}  [props.margin=8]        - The space kept to the window's edges, in pixels.
 * @returns {?React.ReactPortal}
 */
const ContextMenu =
({
    open          = false ,
    x             = 0 ,
    y             = 0 ,
    flipX ,
    flipY ,
    keyboard      = false ,
    target        = null ,
    payload       = null ,
    onClose ,
    items ,
    children ,
    label ,
    size ,
    className ,
    closeOnSelect = true ,
    margin        = 8 ,
}) =>
{
    const panel = useRef( null ) ;

    const closeRef = useRef( onClose ) ;

    closeRef.current = onClose ;

    const { formatNumber } = useNumberFormat() ;

    const close = () => closeRef.current?.() ;

    // -------- Show, place, and place again when its size changes

    useLayoutEffect( () =>
    {
        const node = panel.current ;

        if ( !open || !node )
        {
            return ;
        }

        if ( typeof node.showPopover === 'function' && !node.matches( ':popover-open' ) )
        {
            node.showPopover() ;
        }

        const layout = () =>
        {
            const box = node.getBoundingClientRect() ;

            node.style.left = `${ place( x , flipX ?? x , box.width  , window.innerWidth  , margin ) }px` ;
            node.style.top  = `${ place( y , flipY ?? y , box.height , window.innerHeight , margin ) }px` ;

            node.classList.remove( 'invisible' ) ;
        } ;

        layout() ;

        if ( keyboard )
        {
            node.querySelector( ENTRIES )?.focus() ;
        }
        else
        {
            node.focus( { preventScroll : true } ) ;
        }

        if ( typeof ResizeObserver === 'undefined' )
        {
            return ;
        }

        const observer = new ResizeObserver( layout ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    } , [ open , x , y , flipX , flipY , keyboard , margin ] ) ;

    // -------- Close from outside

    // biome-ignore lint/correctness/useExhaustiveDependencies: `close` reads the latest `onClose` through a ref.
    useEffect( () =>
    {
        if ( !open )
        {
            return ;
        }

        const inside = event => panel.current?.contains( event.target ) === true ;

        const press = event =>
        {
            if ( !inside( event ) )
            {
                close() ;
            }
        } ;

        const scroll = event =>
        {
            if ( !inside( event ) )
            {
                close() ;
            }
        } ;

        document.addEventListener( 'pointerdown' , press , true ) ;
        window.addEventListener( 'scroll' , scroll , true ) ;
        window.addEventListener( 'resize' , close ) ;
        window.addEventListener( 'blur' , close ) ;

        return () =>
        {
            document.removeEventListener( 'pointerdown' , press , true ) ;
            window.removeEventListener( 'scroll' , scroll , true ) ;
            window.removeEventListener( 'resize' , close ) ;
            window.removeEventListener( 'blur' , close ) ;
        } ;
    } , [ open ] ) ;

    if ( !open || typeof document === 'undefined' )
    {
        return null ;
    }

    const list = typeof children === 'function' ? null : children ? null : tidy( items ) ;

    if ( list && list.length === 0 )
    {
        return null ;
    }

    // -------- Keyboard

    const onKeyDown = event =>
    {
        const node = panel.current ;

        if ( event.key === 'Escape' )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
            close() ;
            target?.focus?.( { preventScroll : true } ) ;
            return ;
        }

        if ( event.key === 'Tab' )
        {
            close() ;
            return ;
        }

        const moves = [ 'ArrowDown' , 'ArrowUp' , 'Home' , 'End' ] ;

        if ( !node || !moves.includes( event.key ) )
        {
            return ;
        }

        event.preventDefault() ;

        const entries = [ ...node.querySelectorAll( ENTRIES ) ].filter( entry => entry.offsetParent !== null ) ;

        if ( entries.length === 0 )
        {
            return ;
        }

        const at = entries.indexOf( document.activeElement ) ;

        let next ;

        switch ( event.key )
        {
            case 'Home' :
            {
                next = 0 ;
                break ;
            }
            case 'End' :
            {
                next = entries.length - 1 ;
                break ;
            }
            case 'ArrowUp' :
            {
                next = at <= 0 ? entries.length - 1 : at - 1 ;
                break ;
            }
            default :
            {
                next = at < 0 || at === entries.length - 1 ? 0 : at + 1 ;
            }
        }

        entries[ next ]?.focus() ;
    } ;

    // -------- Entries

    const renderItem = ( item , index ) =>
    {
        const { id , type = 'item' , label : itemLabel , icon , href , target : linkTarget , download , native = false , onClick , active , disabled , count , items : nested , className : itemClassName } = item ;

        const key = id ?? `item-${ index }` ;

        const heading = icon
            ? <span className="flex flex-row items-center gap-2">{ icon }{ itemLabel }</span>
            : itemLabel ;

        if ( type === 'divider' )
        {
            return (
                <li key={ key } className="my-1" role="none">
                    <hr className="border-base-content/10" />
                </li>
            ) ;
        }

        if ( type === 'title' )
        {
            return <li key={ key } className={ cn( 'menu-title' , itemClassName ) } role="none">{ heading }</li> ;
        }

        if ( type === 'section' )
        {
            return (
                <li key={ key } className={ itemClassName } role="none">
                    <h2 className="menu-title">{ heading }</h2>
                    <ul role="none">{ tidy( nested ).map( renderItem ) }</ul>
                </li>
            ) ;
        }

        if ( type === 'submenu' )
        {
            return (
                <li key={ key } className={ cn( disabled && 'menu-disabled' ) } role="none">
                    <details>
                        <summary aria-disabled={ disabled || undefined } className={ itemClassName } role="menuitem">{ icon }{ itemLabel }</summary>
                        <ul role="none">{ tidy( nested ).map( renderItem ) }</ul>
                    </details>
                </li>
            ) ;
        }

        const choose = event =>
        {
            if ( disabled )
            {
                event.preventDefault() ;
                return ;
            }

            onClick?.( event , payload ) ;

            if ( closeOnSelect )
            {
                close() ;
            }
        } ;

        const rowClasses = cn( active && 'menu-active' , itemClassName ) ;

        const content = typeof count === 'number'
            ? (
                <>
                    { icon }
                    <span className="flex-1">{ itemLabel }</span>
                    <span className="badge badge-ghost badge-soft badge-xs tabular-nums">
                        { formatNumber( count , { maximumFractionDigits : 0 } ) }
                    </span>
                </>
            )
            : (
                <>
                    { icon }
                    { itemLabel }
                </>
            ) ;

        let control ;

        if ( href && !disabled && ( native || linkTarget || download ) )
        {
            control = (
                <a
                    className = { rowClasses }
                    download  = { download === true ? '' : download || undefined }
                    href      = { href }
                    onClick   = { choose }
                    rel       = { linkTarget === '_blank' ? 'noopener noreferrer' : undefined }
                    role      = "menuitem"
                    target    = { linkTarget }
                >
                    { content }
                </a>
            ) ;
        }
        else if ( href && !disabled )
        {
            control = (
                <NextLink
                    aria-current = { active ? 'page' : undefined }
                    className    = { rowClasses }
                    href         = { href }
                    onClick      = { choose }
                    role         = "menuitem"
                >
                    { content }
                </NextLink>
            ) ;
        }
        else
        {
            control = (
                <button
                    aria-disabled = { disabled || undefined }
                    className     = { rowClasses }
                    onClick       = { choose }
                    role          = "menuitem"
                    type          = "button"
                >
                    { content }
                </button>
            ) ;
        }

        return (
            <li key={ key } className={ cn( disabled && 'menu-disabled' ) } role="none">
                { control }
            </li>
        ) ;
    } ;

    const listClasses = getMenuClasses( { className : 'w-full flex-nowrap p-0' , size } ) ;

    const host = target?.closest?.( 'dialog[open]' ) ?? document.fullscreenElement ?? document.body ;

    return createPortal(
        <div
            aria-label    = { label }
            className     = { cn( PANEL_CLASS , className ) }
            onContextMenu = { event => event.preventDefault() }
            onKeyDown     = { onKeyDown }
            popover       = "manual"
            ref           = { panel }
            role          = "menu"
            tabIndex      = { -1 }
        >
            <ul className={ listClasses } role="none">
                { typeof children === 'function'
                    ? children( { close , payload } )
                    : children ?? list.map( renderItem ) }
            </ul>
        </div> ,
        host ,
    ) ;
} ;

ContextMenu.displayName = 'ContextMenu' ;

export default ContextMenu ;
