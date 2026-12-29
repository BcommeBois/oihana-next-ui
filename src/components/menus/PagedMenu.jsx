'use client' ;

/**
 * Paged (drill-down) navigation menu.
 *
 * A vertical menu built on the DaisyUI `menu-paged` modifier: only one
 * level is visible at a time, and the open group's `<summary>` turns
 * into a **Back** button that names the level it leaves.
 *
 * **Its level is its own.** It starts at the first one, and does not follow the
 * other menus of a `NavigationProvider`. With a `storageKey`, the level is kept
 * on the device and comes back after a reload. Every group needs an `id`, that no
 * other group of the menu has. `defaultOpen` on a group does not count here.
 *
 * It reuses the data-driven navigation model (`link` / `collapse` /
 * `divider` / `title` items) and the recursive `Menu` renderer, wrapped
 * in `PagedContext`.
 *
 * `menu-paged` is a vertical pattern; orientation is intentionally not
 * exposed.
 *
 * @module components/menus/PagedMenu
 *
 * @example
 * ```jsx
 * import PagedMenu from 'oihana-next-ui/components/menus/PagedMenu' ;
 * import { COLLAPSE , LINK } from 'oihana-next-ui/contexts/navigation/types' ;
 *
 * const items =
 * [
 *     { id: 'home' , type: LINK , label: 'Home' , path: '/' } ,
 *     {
 *         id: 'products' , type: COLLAPSE , label: 'Products' ,
 *         items:
 *         [
 *             { id: 'all' , type: LINK , label: 'All products' , path: '/products' } ,
 *         ] ,
 *     } ,
 * ] ;
 *
 * <PagedMenu items={ items } size="md" className="w-56" />
 *
 * // The level is still there after a reload
 * <PagedMenu items={ items } storageKey="my-app:shop:level" />
 * ```
 */

import { useCallback , useLayoutEffect , useMemo , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import applyChoices from '../../contexts/navigation/helpers/applyChoices' ;
import readTrail    from '../../contexts/navigation/helpers/readTrail' ;

import getMenuClasses from '../../themes/navigation/menu' ;

import Menu         from '../../display/ui/navigation/Menu' ;
import PagedContext from '../../display/ui/navigation/PagedContext' ;

import useSameHeight from './useSameHeight' ;

/** daisyUI hides the entries of the levels left behind, and forgets the dividers between them. */
const NO_DIVIDER = '[&:has(>li>details[open])>.divider]:hidden [&_ul:has(>li>details[open])>.divider]:hidden' ;

const PagedMenuLevels =
({
    backLabel ,
    className ,
    items ,
    onAction ,
    path ,
    sameHeight = false ,
    size ,
    storageKey ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ opened , setOpened ] = useState( {} ) ;

    // Read once mounted : the server knows nothing of the device.
    // biome-ignore lint/correctness/useExhaustiveDependencies: a new list of items does not move the reader.
    useLayoutEffect( () =>
    {
        if ( storageKey )
        {
            setOpened( readTrail( items , storageKey ) ) ;
        }
    }
    , [ storageKey ] ) ;

    const setOpen = useCallback( ( id , open ) => setOpened( previous => applyChoices( previous , { [ id ] : open } , storageKey ) ) , [ storageKey ] ) ;

    const { back = 'Back' , backFrom = 'Back: {0}' } = labels ;

    const getBackLabel = useCallback( label => typeof label === 'string' ? format( backLabel ?? backFrom , label ) : back , [ back , backFrom , backLabel ] ) ;

    const paged = useMemo( () => ( { getBackLabel , opened , setOpen } ) , [ getBackLabel , opened , setOpen ] ) ;

    const menu = useSameHeight( sameHeight , getBackLabel ) ;

    const menuClasses = getMenuClasses({
        beforeClassName : `gap-1 ${ NO_DIVIDER }` ,
        className ,
        paged : true ,
        size ,
    }) ;

    return (
        <PagedContext value={ paged }>
            <Menu
                className = { menuClasses }
                items     = { items }
                onAction  = { onAction }
                ref       = { menu }
            />
        </PagedContext>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.backLabel] - The Back button, `{0}` being the name of the level it leaves. Defaults to the i18n `backFrom` key read at `path`.
 * @param {string} [props.className] - Additional class names appended to the menu.
 * @param {Object[]} props.items - Navigation items ({ id, type, label, path, Icon, items }).
 * @param {Function} [props.onAction] - Callback propagated to child items on click.
 * @param {string} [props.path='components.pagedMenu'] - i18n path of the texts.
 * @param {boolean} [props.sameHeight=false] - Keep the height of the tallest level on all of them : what is under the menu does not move. Give the menu a width : `w-56`, `w-full`.
 * @param {import('../../themes/navigation/menu').MenuSize} [props.size] - Menu size (xs, sm, md, lg).
 * @param {string} [props.storageKey] - Keeps the open level on the device under this key. It has to differ from the one of the `NavigationProvider`.
 *
 * @returns {React.JSX.Element | null}
 */
const PagedMenu = ( { path = 'components.pagedMenu' , ...props } ) =>
    props.items?.length > 0 ? <PagedMenuLevels path={ path } { ...props } /> : null ;

PagedMenu.displayName = 'PagedMenu' ;

export default PagedMenu ;
