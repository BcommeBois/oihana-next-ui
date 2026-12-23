'use client' ;

import Dropdown from '../../dropDowns/Dropdown' ;

import MediaButton from './MediaButton' ;

import { KEYS_ATTRIBUTE , PLAYER_KEY_ZONES } from '../../../helpers/players/playerKeyAction' ;

/**
 * @typedef {Object} MediaMenuOption
 * @property {boolean} active - The one in use.
 * @property {string|number} key
 * @property {React.ReactNode} label
 * @property {Function} onSelect
 */

/**
 * A button of a player that opens a short list, one row of which is in use :
 * the speed, the captions. It opens upwards, inside the player : in full screen,
 * nothing outside of it is drawn. No tooltip : it would cover the list.
 *
 * @module components/players/controls/MediaMenu
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - The content of the button, instead of an icon.
 * @param {*} [props.icon]
 * @param {string} props.label - The name of the button.
 * @param {Function} [props.onOpenChange] - `( open ) => void`.
 * @param {MediaMenuOption[]} props.options
 * @returns {React.JSX.Element}
 */
const MediaMenu = ( { children , icon , label , onOpenChange , options , ...rest } ) => (
    <Dropdown
        direction     = "top"
        menuClassName = "w-max min-w-28 max-h-28 @sm:max-h-40 flex-nowrap overflow-y-auto bg-base-100 text-base-content"
        onOpenChange  = { onOpenChange }
        placement     = "end"
        size          = "sm"
        trigger       = { ( { open , toggle } ) => (
            <MediaButton
                aria-expanded = { open }
                icon          = { icon }
                label         = { label }
                onClick       = { toggle }
                showTooltip   = { false }
                { ...rest }
            >
                { children }
            </MediaButton>
        ) }
    >
        { ( { close } ) => options.map( ( { active , key , label : text , onSelect } ) => (
            <li key={ key } { ...{ [ KEYS_ATTRIBUTE ] : PLAYER_KEY_ZONES.MENU } }>
                <button
                    aria-pressed = { active }
                    className    = { active ? 'menu-active' : undefined }
                    onClick      = { () =>
                    {
                        onSelect() ;
                        close() ;
                    } }
                    type         = "button"
                >
                    { text }
                </button>
            </li>
        ) ) }
    </Dropdown>
) ;

export default MediaMenu ;
