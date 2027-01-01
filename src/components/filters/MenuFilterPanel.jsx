'use client' ;

/**
 * MenuFilterPanel — one choice among a handful : a sort, a state, a scope.
 *
 * A short menu read at a glance, with no search : a click applies and closes.
 * `OptionFilterPicker` is the one for a list long enough to be searched.
 *
 * Under its button from `md` up, in a small centred window below : a few rows
 * do not deserve the whole screen of a phone.
 *
 * It opens with the focus on the applied option, or on the first one. An
 * option whose `id` is `''` is the way back to « no choice » : `onSelect` then
 * receives `null`.
 *
 * @module components/filters/MenuFilterPanel
 */

import { useRef } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Popover , { RESPONSIVE } from '../Popover' ;
import FilterMark               from './FilterMark' ;
import useFilterLabels          from './useFilterLabels' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import cn from '../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

/**
 * The height of a row, in pixels : the side the menu opens on is chosen from it.
 * @type {number}
 */
const ROW_HEIGHT = 40 ;

/**
 * The room around the rows, in pixels.
 * @type {number}
 */
const PANEL_PADDING = 16 ;

/**
 * The estimated width of the menu, in pixels (`w-64`).
 * @type {number}
 */
const PANEL_WIDTH = 256 ;

/**
 * @typedef {Object} MenuFilterOption
 * @property {string}            id      - What is selected ; `''` for « no choice ».
 * @property {?string}           [name]  - What is shown ; missing, the `unknown` label with the id.
 * @property {string}            [color] - A CSS colour : a dot before the name.
 * @property {number}            [count] - The number on the right.
 * @property {React.ElementType} [icon]  - The icon before the name.
 * @property {string}            [iconSrc] - The address of an icon (SVG, PNG or WebP), drawn on `color` in place of the dot.
 */

/**
 * @param {Object}             props
 * @param {React.RefObject}    props.anchorRef       - The trigger : the anchor of the menu.
 * @param {string}             [props.className]     - Additional class names for the list.
 * @param {Object}             [props.iconProps]     - How the icons of the data are drawn : `fade`, `fallback`, `plain`, `shape`… See `IconTile`.
 * @param {boolean}            props.isOpen          - Whether the menu is open ; owned by the caller.
 * @param {Function}           props.onClose         - Dismiss the menu.
 * @param {Function}           props.onSelect        - Called with the id, or `null` for « no choice ». Not called for the option already applied.
 * @param {MenuFilterOption[]} [props.options=[]]    - The options, in the order to show.
 * @param {string}             [props.path]          - The criterion's own i18n bundle : its `title` names the menu.
 * @param {?string}            [props.selectedId=''] - The applied id.
 * @param {string}             [props.title]         - The accessible name of the menu, over the bundle's.
 *
 * @example
 * ```jsx
 * <MenuFilterPanel
 *     anchorRef  = { anchorRef }
 *     isOpen     = { isOpen }
 *     options    = { [ { id : 'recent' , name : 'Newest first' , icon : MdSouth } , { id : 'oldest' , name : 'Oldest first' , icon : MdNorth } ] }
 *     selectedId = { sort }
 *     title      = "Sort by"
 *     onClose    = { () => setOpen( false ) }
 *     onSelect   = { setSort }
 * />
 * ```
 */
const MenuFilterPanel =
({
    anchorRef ,
    className ,
    iconProps ,
    isOpen ,
    onClose ,
    onSelect ,
    options    = [] ,
    path ,
    selectedId = '' ,
    title ,
}) =>
{
    const labels = useFilterLabels( path ) ;

    const { formatNumber } = useNumberFormat() ;

    const focusRef = useRef( null ) ;

    const applied = selectedId ?? '' ;

    const illustrated = options.some( ( { iconSrc } ) => !!iconSrc ) ;

    // The applied option, or the first one when none is.
    const focused = Math.max( 0 , options.findIndex( option => option.id === applied ) ) ;

    const select = ( id ) =>
    {
        if ( id !== applied )
        {
            onSelect?.( id === '' ? null : id ) ;
        }

        onClose?.() ;
    } ;

    return (
        <Popover
            autoPosition
            anchorRef       = { anchorRef }
            ariaLabel       = { title ?? labels.title }
            display         = { RESPONSIVE }
            initialFocusRef = { focusRef }
            isOpen          = { isOpen }
            onClose         = { onClose }
            panelClassName  = "p-2"
            panelHeight     = { options.length * ROW_HEIGHT + PANEL_PADDING }
            panelWidth      = { PANEL_WIDTH }
        >
            <ul className={ cn( 'menu max-h-[60vh] w-64 max-w-[85vw] flex-nowrap gap-1 overflow-y-auto p-0' , className ) }>
                { options.map( ( { id , name , color , count , icon : Icon , iconSrc } , index ) => (
                    <li key={ id }>
                        <button
                            ref          = { index === focused ? focusRef : undefined }
                            type         = "button"
                            aria-current = { id === applied || undefined }
                            className    = { cn( 'flex items-center gap-2' , id === applied && 'menu-active' ) }
                            onClick      = { () => select( id ) }
                        >
                            { Icon && <Icon size="1rem" aria-hidden="true" className="shrink-0" /> }
                            <FilterMark color={ color } iconProps={ iconProps } iconSpace={ illustrated } iconSrc={ iconSrc } />
                            <span className={ cn( 'min-w-0 flex-1' , TRUNCATE_NAME ) }>{ name ?? format( labels.unknown , id ) }</span>
                            { typeof count === 'number' && (
                                <span className="shrink-0 text-xs opacity-80 tabular-nums">
                                    { formatNumber( count , { maximumFractionDigits : 0 } ) }
                                </span>
                            ) }
                        </button>
                    </li>
                ) ) }
            </ul>
        </Popover>
    ) ;
} ;

MenuFilterPanel.displayName = 'MenuFilterPanel' ;

export default MenuFilterPanel ;
