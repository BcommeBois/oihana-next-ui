'use client' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

/** Where the settings read their texts. */
export const SETTINGS_PATH = 'components.settings' ;

/** The texts of an application that has none. */
const ENGLISH =
{
    byDevice   : 'Asked for by the device' ,
    contrast   : 'Contrast' ,
    dark       : 'Dark' ,
    font       : 'Easier-to-read font' ,
    fullscreen : 'Full screen' ,
    language   : 'Language' ,
    light      : 'Light' ,
    more       : 'More' ,
    motion     : 'Less motion' ,
    normal     : 'Normal' ,
    sound      : 'Sound' ,
    spacing    : 'More space in the texts' ,
    system     : 'Auto' ,
    textSize   : 'Size of the texts' ,
    theme      : 'Theme' ,
} ;

/**
 * The texts of the settings, each one in English when the application does not give it.
 *
 * @module components/settings/useSettingLabels
 *
 * @param {string} [path='components.settings']
 * @returns {typeof ENGLISH}
 */
const useSettingLabels = ( path = SETTINGS_PATH ) => ( { ...ENGLISH , ...useI18n( path , NO_LOCALE , false ) } ) ;

export default useSettingLabels ;
