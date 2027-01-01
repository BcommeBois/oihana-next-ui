'use client' ;

/**
 * TextSizeSetting — the size of the texts of the whole application. Nothing is drawn without
 * `display` on `ApplicationProviders`.
 *
 * @module components/settings/TextSizeSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `textSize`.
 *
 * @returns {?React.ReactElement}
 */

import useDisplay from '../../contexts/display/useDisplay' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import SegmentedControl from '../SegmentedControl' ;

import SettingRow       from './SettingRow' ;
import useSettingLabels from './useSettingLabels' ;

const TextSizeSetting = ( { path } ) =>
{
    const { textSize } = useSettingLabels( path ) ;

    const { levels , setText , text } = useDisplay() ;
    const { formatNumber }            = useNumberFormat() ;

    if ( levels.length < 2 )
    {
        return null ;
    }

    return (
        <SettingRow label={ textSize }>
            <SegmentedControl
                ariaLabel = { textSize }
                items     = { levels.map( level => ( { key : level , label : formatNumber( level / 100 , { style : 'percent' } ) } ) ) }
                onChange  = { setText }
                value     = { text }
            />
        </SettingRow>
    ) ;
} ;

TextSizeSetting.displayName = 'TextSizeSetting' ;

export default TextSizeSetting ;
