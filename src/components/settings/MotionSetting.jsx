'use client' ;

/**
 * MotionSetting — less motion in the whole application. Nothing is drawn without `display` on
 * `ApplicationProviders`, or with `motion : false` in it.
 *
 * When the device asks for it already, the switch is on and cannot be changed.
 *
 * @module components/settings/MotionSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the texts : `motion`, `byDevice`.
 *
 * @returns {?React.ReactElement}
 */

import { MdAnimation } from 'react-icons/md' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const MotionSetting = ( { path } ) =>
{
    const labels = useSettingLabels( path ) ;

    const { canCalm , isCalm , isCalmByDevice , setCalm } = useDisplay() ;

    if ( !canCalm )
    {
        return null ;
    }

    return (
        <SettingRow
            checked  = { isCalm }
            disabled = { isCalmByDevice }
            helper   = { isCalmByDevice ? labels.byDevice : undefined }
            icon     = { MdAnimation }
            label    = { labels.motion }
            onChange = { setCalm }
        />
    ) ;
} ;

MotionSetting.displayName = 'MotionSetting' ;

export default MotionSetting ;
