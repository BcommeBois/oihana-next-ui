/**
 * Link component for menu navigation.
 *
 * @module components/menu/Link
 */

import { use } from 'react' ;

import NextLink from 'next/link' ;

import { usePathname } from 'next/navigation' ;

import isObject   from 'vegas-js-core/src/isPlainObject' ;
import notEmpty   from 'vegas-js-core/src/strings/notEmpty' ;

import cn    from '../../../themes/helpers/cn' ;
import toRem from '../../../themes/helpers/toRem' ;

import Badge       from '../../../components/Badge' ;
import LinkPending , { pendingOptions } from '../../../components/links/LinkPending' ;

import NavigationContext from '../../../contexts/navigation/context' ;
import isPathMatch       from '../../../contexts/navigation/helpers/isPathMatch' ;

import isPathActive from '../../../helpers/routes/isPathActive' ;

/**
 * Returns a Badge element from a string or object definition.
 *
 * @param {string|BadgeProps} badge - Badge label or props object.
 * @returns {React.ReactElement|null} The Badge element or null.
 */
export const getBadge = ( badge ) =>
{
    if ( notEmpty( badge ) )
    {
        return <Badge>{ badge }</Badge> ;
    }

    if ( isObject( badge ) )
    {
        const { label , ...props } = badge ;
        return <Badge { ...props }>{ label }</Badge> ;
    }

    return null ;
} ;

/**
 * @typedef {Object} BadgeProps
 * @property {string} label - Badge text content.
 * @property {string} [color] - Badge color variant.
 * @property {string} [className] - Additional class names.
 * @property {string} [size] - Badge size.
 * @property {boolean} [outline] - Outline style.
 */

/**
 * Default active-link style — neutral, transparent darkening that works
 * in both light and dark themes through DaisyUI semantic tokens. Subtle
 * by design: relies on the `font-medium` weight bump as a secondary cue
 * so the active state stays readable without competing visually with
 * the page content.
 */
const DEFAULT_ACTIVE_CLASSNAME = 'bg-base-content/10 focus-visible:bg-base-content/20 font-medium' ;

/**
 * daisyUI fills any menu entry that carries `aria-current` as a `menu-active`
 * one, and takes its hover and focus away. Its own variables put back a plain
 * entry : any class of the active style still wins over them.
 */
const PLAIN_CURRENT_CLASSNAME = cn
(
    '[--fx-noise:none] [--menu-active-bg:transparent] [--menu-active-fg:currentColor]' ,
    'hover:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]' ,
    'focus-visible:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]' ,
) ;

const MENU_ACTIVE = /(^|\s)menu-active(\s|$)/ ;

/**
 * @typedef {Object} LinkProps
 * @property {string|BadgeProps} [badge] - Badge label or configuration object.
 * @property {string} [className] - Additional class names.
 * @property {string} [activeClassName] - Override for the default
 *   active-link style applied when the current pathname matches `path`.
 * @property {React.ComponentType<{ size?: number }>} [Icon] - Icon component.
 * @property {number} [iconSize=20] - Icon size in pixels, for texts at 100 %. It grows with them.
 * @property {string} [label] - Link text content.
 * @property {Function} [onAction] - Callback fired on click.
 * @property {string} [path] - Navigation path. Without one the item is a button, for its `onAction`.
 */

/**
 * Renders a navigation link inside a menu.
 *
 * @param {LinkProps} props
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <Link
 *     label = "Formulaire"
 *     Icon  = { FormIcon }
 *     path  = "/form"
 *     badge = {{ label: 'new', color: 'info', outline: true }}
 * />
 *
 * <Link
 *     label = "Dashboard"
 *     Icon  = { DashIcon }
 *     path  = "/dashboard"
 *     badge = "3"
 * />
 * ```
 */
const Link =
({
     badge ,
     className ,
     activeClassName ,
     Icon ,
     iconSize = 20 ,
     label ,
     onAction ,
     path ,
 }) =>
{
    const pathname = usePathname() ;

    // Defensive read: a Link may be rendered without a NavigationProvider
    // (legacy / standalone). With a provider, the single winning path is
    // pre-computed (longest match) → exact equality. Without, fall back to
    // a local segment-aware match so a lone Link still highlights itself.
    const navigation = use( NavigationContext ) ;

    const active = navigation ? path === navigation.activePath : isPathMatch( pathname , path ) ;

    // The provider's say : a spinner in place of the icon while THIS link's
    // navigation is pending (`LinkPending`, opt-in).
    const pendingIndicator = navigation?.pendingIndicator || false ;

    // No `space-x-*` here : the daisyUI menu item already spaces its children.
    // The margin only reached the icon once a badge made it no longer the last
    // element child, widening the icon → label gap of badged items alone.
    const activeStyle = activeClassName ?? DEFAULT_ACTIVE_CLASSNAME ;

    const classNames = cn
    (
        active && path && !MENU_ACTIVE.test( activeStyle ) && PLAIN_CURRENT_CLASSNAME ,
        active && activeStyle ,
        className ,
    ) ;

    const handleClick = e =>
    {
        if ( onAction )
        {
            onAction( e ) ;
        }
    } ;

    const content =
    (
        <>
            { pendingIndicator
                ? <LinkPending { ...pendingOptions( pendingIndicator ) }>{ Icon && <Icon size={ toRem( iconSize ) } /> }</LinkPending>
                : Icon && <Icon size={ toRem( iconSize ) } /> }
            { label }
            { getBadge( badge ) }
        </>
    ) ;

    return (
        <li>
        { path
            ? (
                <NextLink
                    // `true` for the entry a page is under, `/orders` at `/orders/12`.
                    aria-current = { active ? ( isPathActive( pathname , path ) ? 'page' : 'true' ) : undefined }
                    className    = { classNames }
                    href         = { path }
                    onClick      = { handleClick }
                    data-active  = { active || undefined }
                >
                    { content }
                </NextLink>
            )
            : (
                <button
                    className   = { classNames }
                    onClick     = { handleClick }
                    data-active = { active || undefined }
                    type        = "button"
                >
                    { content }
                </button>
            )
        }
        </li>
    ) ;
} ;

export default Link ;