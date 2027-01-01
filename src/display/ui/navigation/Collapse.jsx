'use client' ;

/**
 * Collapse component for nested navigation menus.
 *
 * @module display/ui/navigation/Collapse
 */

import { use , useCallback , useMemo , useState } from 'react' ;

import cn    from '../../../themes/helpers/cn' ;
import toRem from '../../../themes/helpers/toRem' ;

import NavigationContext from '../../../contexts/navigation/context' ;
import findActiveLinkPath from '../../../contexts/navigation/helpers/findActiveLinkPath' ;

import Menu from './Menu' ;
import PagedContext from './PagedContext' ;

/**
 * Default style applied to the `<summary>` of a collapse whose subtree
 * contains the current pathname (active-ancestor marker, option A —
 * minimal). Consumers can override via `activeAncestorClassName`.
 */
const DEFAULT_ACTIVE_ANCESTOR_CLASSNAME = 'text-base-content font-semibold' ;

/**
 * daisyUI takes the hover and the focus of an entry that carries `aria-current`
 * away. A background of `activeAncestorClassName` still wins over this one.
 */
const PLAIN_CURRENT_CLASSNAME = cn
(
    'cursor-pointer bg-(color:--summary-bg)' ,
    'hover:[--summary-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]' ,
    'focus-visible:[--summary-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]' ,
) ;

/**
 * Renders a collapsible navigation group with nested items.
 *
 * Inside a `PagedMenu`, the group reads and tells the level of that menu.
 * Elsewhere, the component supports three usage modes:
 *
 * 1. **Legacy / uncontrolled** — when no `id`, `open`, `defaultOpen` or
 *    `onToggle` is provided, renders `<details open>` exactly as before.
 * 2. **Context-driven** — when `id` is provided and the component sits
 *    under a `NavigationProvider`, the open state is read from the
 *    provider (persisted choice → auto(pathname) → `defaultOpen` → mode)
 *    and toggle events are written back, persisting to `localStorage`
 *    when the provider received a `storageKey`.
 * 3. **Controlled** — when `open` is provided, the component is fully
 *    controlled by the parent and ignores the provider for its own
 *    open/closed state. `onToggle` is fired with the next boolean.
 *
 * @param {Object} props
 * @param {string} [props.id] - Stable item id used by the provider for
 *   persistence and for the active-ancestor calculation.
 * @param {boolean} [props.open] - Controlled open state. When provided,
 *   the component ignores the provider for its own state.
 * @param {boolean} [props.defaultOpen] - Per-item override of the
 *   provider's `defaultMode`, used when no persisted choice exists.
 * @param {(open: boolean) => void} [props.onToggle] - Called with the
 *   next open value whenever the native `<details>` toggles.
 * @param {string} [props.className] - Additional class names for the inner menu.
 * @param {string} [props.activeAncestorClassName] - Override for the
 *   default active-ancestor style applied to the `<summary>`.
 * @param {React.ComponentType<{ size?: number }>} [props.Icon] - Icon component.
 * @param {number} [props.iconSize=20] - Icon size in pixels, for texts at 100 %. It grows with them.
 * @param {Object[]} [props.items] - Nested navigation items.
 * @param {string} [props.label] - Collapse header text.
 * @param {Function} [props.onAction] - Callback propagated to child items.
 *
 * @returns {React.ReactElement}
 */
const Collapse =
({
    id ,
    open : openProp ,
    defaultOpen ,
    onToggle ,
    activeAncestorClassName ,
    className ,
    Icon ,
    iconSize = 20 ,
    items ,
    label ,
    onAction ,
}) =>
{
    // Defensive read: a consumer may render <Collapse> without a
    // NavigationProvider (legacy / standalone usage). In that case the
    // context is null and we silently fall back to the legacy behaviour.
    const navigation = use( NavigationContext ) ;
    const paged      = use( PagedContext ) ;

    const isControlled       = typeof openProp === 'boolean' ;
    const hasId              = typeof id === 'string' && id.length > 0 ;

    // A paged menu keeps its own level : the choices of the provider belong to the other menus.
    const isPagedManaged     = !isControlled && hasId && !!paged?.setOpen ;
    const isProviderManaged  = !isControlled && hasId && !paged && navigation !== null ;

    const item = useMemo( () => ({ id , defaultOpen , items , path : undefined })
                        , [ id , defaultOpen , items ] ) ;

    let open ;
    if ( isControlled )
    {
        open = openProp ;
    }
    else if ( isPagedManaged )
    {
        open = !!paged.opened[ id ] ;
    }
    else if ( isProviderManaged )
    {
        open = navigation.getCollapseOpen( id , item ) ;
    }
    else if ( paged )
    {
        // Paged (menu-paged) group without an id: leave the <details> native and
        // uncontrolled (undefined → starts closed, toggled by the browser
        // on summary click). The CSS `:has(details[open])` handles the
        // one-level-at-a-time reveal and the Back button.
        open = undefined ;
    }
    else
    {
        // Legacy fallback: behave like <details open> when nothing is
        // wired up, preserving 100% backward compatibility.
        open = true ;
    }

    // Left to the browser, the group tells its state when it changes.
    const [ unfolded , setUnfolded ] = useState( false ) ;

    const activePath = navigation?.activePath ?? null ;
    const pathname   = navigation?.pathname   ?? null ;

    // One entry is active, `/me/customers` and not `/me` : its group alone is marked.
    // The entries may not be those of the provider : theirs is then at least as close to the page.
    const isActiveAncestor = useMemo( () =>
    {
        const own = findActiveLinkPath( items , pathname ) ;
        return own !== null && own.length >= ( activePath?.length ?? 0 ) ;
    }
    , [ activePath , items , pathname ] ) ;

    const handleToggle = useCallback( ( event ) =>
    {
        const next = Boolean( event.currentTarget.open ) ;

        setUnfolded( next ) ;

        if ( onToggle )
        {
            onToggle( next ) ;
        }

        if ( !isControlled && isProviderManaged )
        {
            navigation.setCollapse( id , next ) ;
        }

        if ( isPagedManaged )
        {
            paged.setOpen( id , next ) ;
        }
    }
    , [ id , isControlled , isPagedManaged , isProviderManaged , navigation , onToggle , paged ] ) ;

    const isOpen = open ?? unfolded ;

    // The entry of the page is in this group, which hides it.
    const isCurrent = isActiveAncestor && !isOpen ;

    const summaryClassName = cn
    (
        isCurrent && PLAIN_CURRENT_CLASSNAME ,
        isActiveAncestor && ( activeAncestorClassName ?? DEFAULT_ACTIVE_ANCESTOR_CLASSNAME ) ,
    ) ;

    return (
        <li>
            <details
                open      = { open }
                onToggle  = { handleToggle }
                data-nav-id = { id }
                data-active-ancestor = { isActiveAncestor || undefined }
            >
                <summary
                    aria-current = { isCurrent || undefined }
                    // daisyUI writes it on the Back button, in place of its own English word.
                    aria-label   = { isOpen ? paged?.getBackLabel?.( label ) : undefined }
                    className    = { summaryClassName }
                >
                    { Icon && <Icon size={ toRem( iconSize ) } /> }
                    { label }
                </summary>
                <Menu
                    className = { className }
                    items     = { items }
                    onAction  = { onAction }
                />
            </details>
        </li>
    ) ;
} ;

export default Collapse ;
