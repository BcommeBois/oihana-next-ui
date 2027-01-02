'use client' ;

/**
 * TextSizeDropDown — a button that opens the sizes of the texts, for the whole application, and
 * under them a switch for more space in the texts, one for the font, one for less motion.
 *
 * They are the ones of `ApplicationProviders`' `display`. Without it there is nothing to
 * choose, and nothing is drawn.
 *
 * @module components/dropDowns/TextSizeDropDown
 *
 * @example
 * ```jsx
 * <TextSizeDropDown />
 *
 * // In the bar of a `Dashboard`
 * <Dashboard navbarProps={ { controls : { text : true } } }>{ children }</Dashboard>
 * ```
 */

import { MdCheck , MdFormatSize } from 'react-icons/md' ;

import useDisplay from '../../contexts/display/useDisplay' ;
import NO_LOCALE  from '../../contexts/locale/noLocale' ;
import useI18n    from '../../contexts/locale/useI18n' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import cn from '../../themes/helpers/cn' ;

import useSettingLabels from '../settings/useSettingLabels' ;

import Tooltip from '../Tooltip' ;

import Dropdown from './Dropdown' ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes of the button.
 * @param {string} [props.path='components.dropdowns.textSize'] - i18n path of the name of the button : `display`, or `title` when there are only sizes. The switches read `components.settings`.
 * @param {import('../../themes/components/dropdown').DropdownPlacement} [props.placement='end'] - The side of the button the list is lined up with.
 * @param {boolean} [props.showTooltip=true] - The name of the button, as a tooltip.
 * @param {import('../../themes/components/tooltip').TooltipAlignment} [props.tooltipAlign]
 * @param {import('../../themes/components/tooltip').TooltipPosition} [props.tooltipPosition='bottom']
 *
 * @returns {?React.ReactElement}
 */
const TextSizeDropDown =
({
    className ,
    path            = 'components.dropdowns.textSize' ,
    placement       = 'end' ,
    showTooltip     = true ,
    tooltipAlign ,
    tooltipPosition = 'bottom' ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const settings = useSettingLabels() ;

    const { canCalm , canChangeFont , canSpace , isCalm , isCalmByDevice , isReadable , isSpaced , levels , setCalm , setReadable , setSpaced , setText , text } = useDisplay() ;

    const { formatNumber } = useNumberFormat() ;

    const sizes = levels.length > 1 ? levels : [] ;

    const switches =
    [
        canSpace      && { checked : isSpaced   , key : 'spacing' , label : settings.spacing , onChange : setSpaced   } ,
        canChangeFont && { checked : isReadable , key : 'font'    , label : settings.font    , onChange : setReadable } ,
        canCalm       && { checked : isCalm     , disabled : isCalmByDevice , helper : isCalmByDevice && settings.byDevice , key : 'motion' , label : settings.motion , onChange : setCalm } ,
    ]
    .filter( Boolean ) ;

    if ( sizes.length === 0 && switches.length === 0 )
    {
        return null ;
    }

    const title = switches.length > 0 ? labels.display ?? 'Display' : labels.title ?? 'Size of the texts' ;

    return (
        <Dropdown
            menuClassName = "w-max min-w-40"
            placement     = { placement }
            trigger       = { ( { open , toggle } ) => (
                // Without a tip when open, rather than hidden : `show` would draw the button again, which takes its focus away.
                <Tooltip align={ tooltipAlign } position={ tooltipPosition } show={ showTooltip } tip={ open ? undefined : title }>
                    <button aria-expanded={ open } aria-label={ title } className={ cn( 'btn btn-ghost btn-square' , className ) } onClick={ toggle } type="button">
                        <MdFormatSize aria-hidden="true" className="size-6" />
                    </button>
                </Tooltip>
            ) }
        >
            { ( { close } ) => (
                <>
                    { sizes.map( level =>
                    {
                        const chosen = level === text ;

                        const choose = () =>
                        {
                            setText( level ) ;
                            close() ;
                        } ;

                        return (
                            <li key={ level }>
                                <button aria-pressed={ chosen } className={ cn( chosen && 'font-semibold' ) } onClick={ choose } type="button">
                                    <span className="grow">{ formatNumber( level / 100 , { style : 'percent' } ) }</span>
                                    <MdCheck aria-hidden="true" className={ cn( 'size-5 shrink-0' , !chosen && 'invisible' ) } />
                                </button>
                            </li>
                        ) ;
                    } ) }

                    { /* They leave the list open : a switch is seen to change. */ }
                    { switches.map( ( { checked , disabled = false , helper , key , label , onChange } , rank ) => (
                        <li className={ cn( rank === 0 && sizes.length > 0 && 'mt-1 border-t border-base-300 pt-1' ) } key={ key }>
                            <label className={ cn( disabled && 'cursor-not-allowed' ) }>
                                <span className="flex grow flex-col">
                                    { label }
                                    { helper && <span className="text-xs text-muted">{ helper }</span> }
                                </span>
                                <input
                                    checked   = { checked }
                                    className = "toggle toggle-primary toggle-sm"
                                    disabled  = { disabled }
                                    onChange  = { event => onChange( event.target.checked ) }
                                    type      = "checkbox"
                                />
                            </label>
                        </li>
                    ) ) }
                </>
            ) }
        </Dropdown>
    ) ;
} ;

TextSizeDropDown.displayName = 'TextSizeDropDown' ;

export default TextSizeDropDown ;
