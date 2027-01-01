'use client' ;

/**
 * ContrastSetting — the contrast of the device, the one of the theme, or more. Nothing is drawn
 * without `display` on `ApplicationProviders`, or with `contrast : false` in it.
 *
 * @module components/settings/ContrastSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the texts : `contrast`, `system`, `normal`, `more`.
 *
 * @returns {?React.ReactElement}
 */

import useDisplay from '../../contexts/display/useDisplay' ;

import SegmentedControl from '../SegmentedControl' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const ContrastSetting = ( { path } ) =>
{
    const labels = useSettingLabels( path ) ;

    const { contrast , contrasts , setContrast } = useDisplay() ;

    if ( contrasts.length < 2 )
    {
        return null ;
    }

    return (
        <SettingRow label={ labels.contrast }>
            <SegmentedControl
                ariaLabel = { labels.contrast }
                items     = { contrasts.map( value => ( { key : value , label : labels[ value ] } ) ) }
                onChange  = { setContrast }
                value     = { contrast }
            />
        </SettingRow>
    ) ;
} ;

ContrastSetting.displayName = 'ContrastSetting' ;

export default ContrastSetting ;
