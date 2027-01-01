'use client' ;

/**
 * SoundSetting — the sound of every signal, on this device. Nothing is drawn without a
 * `FeedbackProvider`.
 *
 * @module components/settings/SoundSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `sound`.
 *
 * @returns {?React.ReactElement}
 */

import { MdVolumeOff , MdVolumeUp } from 'react-icons/md' ;

import useFeedback from '../../contexts/feedback/useFeedback' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const SoundSetting = ( { path } ) =>
{
    const labels   = useSettingLabels( path ) ;
    const feedback = useFeedback() ;

    if ( !feedback )
    {
        return null ;
    }

    const { setSound , sound } = feedback ;

    return <SettingRow checked={ sound } icon={ sound ? MdVolumeUp : MdVolumeOff } label={ labels.sound } onChange={ setSound } /> ;
} ;

SoundSetting.displayName = 'SoundSetting' ;

export default SoundSetting ;
