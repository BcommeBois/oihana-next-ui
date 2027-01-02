'use client' ;

/**
 * SpacingSetting — more space between the lines, the words and the letters of the whole application.
 * Nothing is drawn without `display` on `ApplicationProviders`, or with `spacing : false` in it.
 *
 * @module components/settings/SpacingSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `spacing`.
 *
 * @returns {?React.ReactElement}
 */

import { MdFormatLineSpacing } from 'react-icons/md' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const SpacingSetting = ( { path } ) =>
{
    const labels = useSettingLabels( path ) ;

    const { canSpace , isSpaced , setSpaced } = useDisplay() ;

    return canSpace ? <SettingRow checked={ isSpaced } icon={ MdFormatLineSpacing } label={ labels.spacing } onChange={ setSpaced } /> : null ;
} ;

SpacingSetting.displayName = 'SpacingSetting' ;

export default SpacingSetting ;
