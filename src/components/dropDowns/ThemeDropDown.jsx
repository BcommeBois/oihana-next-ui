'use client' ;

/**
 * ThemeDropDown — a button that opens three choices : the theme of the device, light, dark.
 *
 * {@link module:components/buttons/ThemeButton} goes from light to dark in one press, and never
 * back to the device. This one takes two presses, and can.
 *
 * Its button shows what is chosen, not what is on screen : a third icon while the page follows
 * the device.
 *
 * @module components/dropDowns/ThemeDropDown
 *
 * @example
 * ```jsx
 * <ThemeDropDown />
 *
 * // In the bar of a `Dashboard`, in place of the button
 * <Dashboard navbarProps={ { themeMenu : true } }>{ children }</Dashboard>
 * ```
 */

import { MdBrightnessAuto , MdCheck , MdDarkMode , MdLightMode } from 'react-icons/md' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import { DARK , LIGHT , SYSTEM } from '../../contexts/themes/provider' ;
import useThemes                 from '../../contexts/themes/useThemes' ;

import cn from '../../themes/helpers/cn' ;

import Tooltip from '../Tooltip' ;

import Dropdown from './Dropdown' ;

const ICON_CLASS = 'size-5 shrink-0' ;

const CHOICES =
[
    { fallback : 'Like the device' , icon : MdBrightnessAuto , value : SYSTEM } ,
    { fallback : 'Light'           , icon : MdLightMode      , value : LIGHT } ,
    { fallback : 'Dark'            , icon : MdDarkMode       , value : DARK } ,
] ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes of the button.
 * @param {string} [props.path='components.dropdowns.theme'] - i18n path of the labels : `title`, `system`, `light`, `dark`.
 * @param {import('../../themes/components/dropdown').DropdownPlacement} [props.placement='end'] - The side of the button the list is lined up with.
 * @param {boolean} [props.showTooltip=true] - The name of the button, as a tooltip.
 * @param {import('../../themes/components/tooltip').TooltipAlignment} [props.tooltipAlign]
 * @param {import('../../themes/components/tooltip').TooltipPosition} [props.tooltipPosition='bottom']
 *
 * @returns {React.ReactElement}
 */
const ThemeDropDown =
({
    className ,
    path            = 'components.dropdowns.theme' ,
    placement       = 'end' ,
    showTooltip     = true ,
    tooltipAlign ,
    tooltipPosition = 'bottom' ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { setTheme , theme } = useThemes() ;

    const { icon : Current } = CHOICES.find( ( { value } ) => value === theme ) ?? CHOICES[ 0 ] ;

    const title = labels.title ?? 'Theme' ;

    return (
        <Dropdown
            menuClassName = "w-max min-w-52"
            placement     = { placement }
            trigger       = { ( { open , toggle } ) => (
                // Without a tip when open, rather than hidden : `show` would draw the button again, which takes its focus away.
                <Tooltip align={ tooltipAlign } position={ tooltipPosition } show={ showTooltip } tip={ open ? undefined : title }>
                    <button aria-expanded={ open } aria-label={ title } className={ cn( 'btn btn-ghost btn-square' , className ) } onClick={ toggle } type="button">
                        <Current aria-hidden="true" className="size-6" />
                    </button>
                </Tooltip>
            ) }
        >
            { ( { close } ) => CHOICES.map( ( { fallback , icon : Icon , value } ) =>
            {
                const chosen = value === theme ;

                const choose = () =>
                {
                    setTheme( value ) ;
                    close() ;
                } ;

                return (
                    <li key={ value }>
                        <button aria-pressed={ chosen } className={ cn( chosen && 'font-semibold' ) } onClick={ choose } type="button">
                            <Icon aria-hidden="true" className={ ICON_CLASS } />
                            <span className="grow">{ labels[ value ] ?? fallback }</span>
                            <MdCheck aria-hidden="true" className={ cn( ICON_CLASS , !chosen && 'invisible' ) } />
                        </button>
                    </li>
                ) ;
            } ) }
        </Dropdown>
    ) ;
} ;

ThemeDropDown.displayName = 'ThemeDropDown' ;

export default ThemeDropDown ;
