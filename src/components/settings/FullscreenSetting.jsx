'use client' ;

/**
 * FullscreenSetting — the application in full screen. Nothing is drawn where the browser has
 * none, on an iPhone for one.
 *
 * In a `SettingsPanel` that has an `onClose`, it closes it first : the page in full screen
 * would cover it.
 *
 * @module components/settings/FullscreenSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `fullscreen`.
 *
 * @returns {?React.ReactElement}
 *
 * @throws {Error} If used outside FullscreenProvider.
 */

import { use } from 'react' ;

import { MdFullscreen , MdFullscreenExit } from 'react-icons/md' ;

import useFullscreen from '../../contexts/fullscreen/useFullscreen' ;

import canRequestFullscreen from '../../helpers/fullscreen/canRequestFullscreen' ;

import useIsHydrated from '../../hooks/useIsHydrated' ;

import SettingsContext  from './context' ;
import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const FullscreenSetting = ( { path } ) =>
{
    const labels      = useSettingLabels( path ) ;
    const { onClose } = use( SettingsContext ) ;

    const { isFullscreen , toggleFullscreen } = useFullscreen() ;

    const isHydrated = useIsHydrated() ;

    if ( !isHydrated || !canRequestFullscreen( document.documentElement ) )
    {
        return null ;
    }

    const handleChange = () =>
    {
        onClose?.() ;
        toggleFullscreen() ;
    } ;

    return <SettingRow checked={ isFullscreen } icon={ isFullscreen ? MdFullscreenExit : MdFullscreen } label={ labels.fullscreen } onChange={ handleChange } /> ;
} ;

FullscreenSetting.displayName = 'FullscreenSetting' ;

export default FullscreenSetting ;
