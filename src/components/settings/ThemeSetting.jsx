'use client' ;

/**
 * ThemeSetting — the theme of the device, light or dark, in three tiles.
 *
 * @module components/settings/ThemeSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the texts : `theme`, `system`, `light`, `dark`.
 *
 * @returns {React.ReactElement}
 */

import { MdBrightnessAuto , MdDarkMode , MdLightMode } from 'react-icons/md' ;

import { DARK , LIGHT , SYSTEM } from '../../contexts/themes/provider' ;
import useThemes                 from '../../contexts/themes/useThemes' ;

import ChoiceTiles from '../choices/ChoiceTiles' ;

import { SETTING_ICON_CLASS } from './styles' ;
import useSettingLabels       from './useSettingLabels' ;

const THEMES =
[
    { icon : MdBrightnessAuto , value : SYSTEM } ,
    { icon : MdLightMode      , value : LIGHT } ,
    { icon : MdDarkMode       , value : DARK } ,
] ;

const ThemeSetting = ( { path } ) =>
{
    const labels = useSettingLabels( path ) ;

    const { setTheme , theme } = useThemes() ;

    return (
        <div>
            <ChoiceTiles
                aria-label = { labels.theme }
                className  = "px-3 py-1"
                columns    = { 3 }
                onChange   = { setTheme }
                options    = { THEMES.map( ( { icon : Icon , value } ) => ( { label : labels[ value ] , mark : <Icon className={ SETTING_ICON_CLASS } /> , value } ) ) }
                stacked
                value      = { theme }
            />
        </div>
    ) ;
} ;

ThemeSetting.displayName = 'ThemeSetting' ;

export default ThemeSetting ;
