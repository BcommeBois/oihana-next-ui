'use client' ;

/**
 * FontSetting — the whole application in a font made to be read. Nothing is drawn unless `display`
 * of `ApplicationProviders` gives one in `font`.
 *
 * @module components/settings/FontSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `font`.
 *
 * @returns {?React.ReactElement}
 */

import { MdFontDownload } from 'react-icons/md' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const FontSetting = ( { path } ) =>
{
    const labels = useSettingLabels( path ) ;

    const { canChangeFont , isReadable , setReadable } = useDisplay() ;

    return canChangeFont ? <SettingRow checked={ isReadable } icon={ MdFontDownload } label={ labels.font } onChange={ setReadable } /> : null ;
} ;

FontSetting.displayName = 'FontSetting' ;

export default FontSetting ;
