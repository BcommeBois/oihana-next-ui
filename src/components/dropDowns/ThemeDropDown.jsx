'use client' ;

/**
 * ThemeDropDown — a button that opens three choices : the theme of the device, light, dark.
 *
 * {@link module:components/buttons/ThemeButton} goes from light to dark in one press, and never
 * back to the device. This one takes two presses, and can.
 *
 * With `display` on `ApplicationProviders`, the contrast is under them : the one of the device,
 * the one of the theme, or more.
 *
 * Its button shows the theme that is chosen, not what is on screen : a third icon while the page follows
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

import { useId } from 'react' ;

import { MdBrightnessAuto , MdCheck , MdContrast , MdDarkMode , MdLightMode , MdOutlineCircle } from 'react-icons/md' ;

import { MORE_CONTRAST , NORMAL_CONTRAST , SYSTEM_CONTRAST } from '../../contexts/display/contrasts' ;
import useDisplay                                            from '../../contexts/display/useDisplay' ;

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

const CONTRAST_CHOICES =
{
    [ SYSTEM_CONTRAST ] : { fallback : 'Like the device' , icon : MdBrightnessAuto } ,
    [ NORMAL_CONTRAST ] : { fallback : 'Normal'          , icon : MdOutlineCircle } ,
    [ MORE_CONTRAST ]   : { fallback : 'More'            , icon : MdContrast } ,
} ;

/** One choice of the list. `describedBy` : the title of its group. */
const drawChoice = ( { chosen , describedBy , icon : Icon , label , onChoose , value } ) => (
    <li key={ value }>
        <button aria-describedby={ describedBy } aria-pressed={ chosen } className={ cn( chosen && 'font-semibold' ) } onClick={ onChoose } type="button">
            <Icon aria-hidden="true" className={ ICON_CLASS } />
            <span className="grow">{ label }</span>
            <MdCheck aria-hidden="true" className={ cn( ICON_CLASS , !chosen && 'invisible' ) } />
        </button>
    </li>
) ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes of the button.
 * @param {string} [props.path='components.dropdowns.theme'] - i18n path of the labels : `title`, `system`, `light`, `dark`, and `contrast`, `normal`, `more`.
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

    const { contrast , contrasts , setContrast } = useDisplay() ;
    const { setTheme , theme }                   = useThemes() ;

    const contrastId = useId() ;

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
            { ( { close } ) =>
            {
                const choose = ( set , value ) => () =>
                {
                    set( value ) ;
                    close() ;
                } ;

                return (
                    <>
                        { CHOICES.map( ( { fallback , icon , value } ) => drawChoice
                        ( {
                            chosen   : value === theme ,
                            icon ,
                            label    : labels[ value ] ?? fallback ,
                            onChoose : choose( setTheme , value ) ,
                            value ,
                        } ) ) }

                        { contrasts.length > 0 && <li className="menu-title text-muted" id={ contrastId }>{ labels.contrast ?? 'Contrast' }</li> }

                        { contrasts.map( value => drawChoice
                        ( {
                            chosen      : value === contrast ,
                            describedBy : contrastId ,
                            icon        : CONTRAST_CHOICES[ value ].icon ,
                            label       : labels[ value ] ?? CONTRAST_CHOICES[ value ].fallback ,
                            onChoose    : choose( setContrast , value ) ,
                            value ,
                        } ) ) }
                    </>
                ) ;
            } }
        </Dropdown>
    ) ;
} ;

ThemeDropDown.displayName = 'ThemeDropDown' ;

export default ThemeDropDown ;
