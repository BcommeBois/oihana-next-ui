'use client' ;

/**
 * Language flag menu component.
 *
 * Each flag is a button. Do not wrap the menu, nor a field that shows it, in a
 * `<label>` : a click on its text would press the first flag.
 *
 * @module components/menus/FlagMenu
 */

import cn from '../../themes/helpers/cn' ;

import useLang  from '../../contexts/lang/useLang' ;
import useValue from '../../hooks/useValue' ;

import languageName from '../../helpers/i18n/languageName' ;

import FlagItem from './FlagItem' ;

import getMenuClasses from '../../themes/navigation/menu' ;

import { XS } from '../../themes/sizing/sizes' ;

import { HORIZONTAL , VERTICAL } from '../../themes/enums/orientations' ;

/**
 * @param {Object} props
 * @param {string} [props.defaultLang] - Default language.
 * @param {string} [props.className] - Menu container classes.
 * @param {boolean} [props.disabled=false] - Disabled state.
 * @param {Object} [props.indicators] - Indicator states per language.
 * @param {string} [props.labelClassName] - Label classes.
 * @param {string} [props.lang] - Controlled language value.
 * @param {string[]} [props.languages] - Override the language list (defaults to the `useLang` context languages).
 * @param {string} [props.menuClassName] - Items container classes.
 * @param {Function} [props.onChange] - Language change handler.
 * @param {'horizontal'|'vertical'} [props.orientation='horizontal'] - The flags in a row, the label after them ; or in a column, under the label.
 * @param {boolean} [props.showIndicator=true] - Show indicators.
 * @param {boolean} [props.showLabel=true] - Show language label.
 * @param {boolean} [props.showTooltip=true] - Show tooltips.
 * @param {import('../../themes/components/tooltip').TooltipAlignment} [props.tooltipAlign] - Tooltip alignment ('start' | 'center' | 'end').
 * @param {string} [props.tooltipClassName] - Tooltip classes.
 * @param {string} [props.tooltipColor] - Tooltip color.
 * @param {string} [props.tooltipPosition] - Tooltip position.
 * @param {string} [props.size] - Menu size.
 * @returns {React.JSX.Element}
 */
const FlagMenu =
({
    defaultLang ,
    className ,
    disabled = false ,
    indicators ,
    labelClassName ,
    lang: langFromProps ,
    languages: languagesFromProps ,
    menuClassName ,
    onChange: onChangeFromProps ,
    orientation = HORIZONTAL ,
    showIndicator = true ,
    showLabel = true ,
    showTooltip = true ,
    tooltipAlign ,
    tooltipClassName ,
    tooltipColor ,
    tooltipPosition ,
    size = XS ,
}) =>
{
    const { lang : reader , languages : ctxLanguages } = useLang() ;

    const languages = ( Array.isArray( languagesFromProps ) && languagesFromProps.length > 0 )
                    ? languagesFromProps
                    : ctxLanguages ;

    const [ lang , setLang ] = useValue( defaultLang , langFromProps , onChangeFromProps ) ;

    const vertical = orientation === VERTICAL ;

    const menuClasses = getMenuClasses({
        beforeClassName: cn(
            'flex items-center justify-between bg-base-200/40 rounded' ,
            vertical ? 'flex-col gap-1' : 'flex-row space-x-1' ,
        ) ,
        className ,
        orientation ,
        size ,
    }) ;

    const labelClasses = cn(
        'flex px-2 text-xs uppercase' ,
        disabled && 'opacity-30' ,
        labelClassName ,
    ) ;

    const itemsClasses = cn( 'flex' , vertical ? 'flex-col items-center gap-1' : 'flex-wrap items-start gap-y-1 space-x-1' , menuClassName ) ;

    // After the flags in a row, above them in a column.
    const label = showLabel && lang ? <div className={ labelClasses }>{ lang }</div> : null ;

    if ( !languages || languages.length === 0 )
    {
        return null ;
    }

    return (
        <ul className={ menuClasses }>

            { vertical && label }

            <div className={ itemsClasses }>
                {
                    languages.map( current =>
                    {
                        const hasIndicator = showIndicator && indicators?.[ current ] ;

                        return (
                            <FlagItem
                                key={ current }
                                active={ current === lang }
                                disabled={ disabled }
                                label={ languageName( current , reader ) }
                                lang={ current }
                                showIndicator={ hasIndicator }
                                showTooltip={ showTooltip }
                                tooltipAlign={ tooltipAlign }
                                tooltipClassName={ tooltipClassName }
                                tooltipColor={ tooltipColor }
                                tooltipPosition={ tooltipPosition }
                                onClick={ event =>
                                {
                                    event?.preventDefault() ;
                                    setLang( current ) ;
                                } }
                            />
                        ) ;
                    } )
                }
            </div>

            { !vertical && label }
        </ul>
    ) ;
} ;

FlagMenu.displayName = 'FlagMenu' ;

export default FlagMenu ;