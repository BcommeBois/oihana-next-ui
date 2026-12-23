
import { COLLAPSE } from '../types'

import mapI18nBadge from './mapI18nBadge'

/**
 * Maps a navigation item with i18n locale data.
 *
 * @param {Object} item - The navigation item.
 * @param {string} [item.id] - Item identifier for locale lookup.
 * @param {string} [item.label] - Default label.
 * @param {string} [item.path] - Navigation path.
 * @param {string} [item.type] - Item type (e.g., 'collapse').
 * @param {string} [item.className] - CSS class name.
 * @param {React.ComponentType} [item.Icon] - Icon component.
 * @param {Object} [item.badge] - Badge configuration.
 * @param {Object[]} [item.items] - Child items (for collapse type).
 * @param {boolean} [item.defaultOpen] - Per-item override for the
 *   collapse open/closed default. Only meaningful when `type === 'collapse'`.
 * @param {string|string[]} [item.keywords] - Other names the item is searched
 *   by (`useNavigationSearch`). The locale's own, `keywords[ id ]`, win.
 * @param {Object} locale - Locale data.
 *
 * @returns {Object} Mapped navigation item with localized label.
 *
 * @example
 * ```js
 * const item =
 * {
 *     id    : 'home' ,
 *     path  : '/' ,
 *     Icon  : HomeIcon ,
 *     badge : { id: 'new' , color: 'primary' }
 * } ;
 *
 * const locale =
 * {
 *     home   : 'Accueil' ,
 *     badges : { new: 'Nouveau' }
 * } ;
 *
 * const result = mapI18nItem( item , locale ) ;
 * // →
 * // {
 * //     id        : 'home' ,
 * //     label     : 'Accueil' ,
 * //     path      : '/' ,
 * //     Icon      : HomeIcon ,
 * //     badge     : { label: 'Nouveau' , color: 'primary' } ,
 * //     className : undefined ,
 * //     items     : undefined ,
 * //     keywords  : undefined ,
 * //     type      : undefined
 * // }
 * ```
 */
const mapI18nItem = ( item , locale ) =>
{
    const { badge , className , defaultOpen , Icon , id , items , keywords , label , path , type } = item ;

    const mappedItems = type === COLLAPSE && items?.length > 0
        ? items.map( ( child ) => mapI18nItem( child , locale ) )
        : items ;

    const mappedBadge = badge
        ? mapI18nBadge( badge , locale )
        : undefined ;

    const mappedLabel = locale?.[ id ] ?? label ?? '' ;

    return {
        badge       : mappedBadge ,
        className   ,
        defaultOpen ,
        Icon        ,
        id          ,
        items       : mappedItems ,
        keywords    : locale?.keywords?.[ id ] ?? keywords ,
        label       : mappedLabel ,
        path        ,
        type        ,
    } ;
} ;

export default mapI18nItem ;