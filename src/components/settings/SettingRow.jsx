'use client' ;

/**
 * SettingRow — one setting on a line : its icon, its name, and a switch at the end. With
 * children in place of `onChange`, they are what stands at the end.
 *
 * @module components/settings/SettingRow
 *
 * @param {Object} props
 * @param {boolean} [props.checked=false] - Whether the switch is on.
 * @param {React.ReactNode} [props.children] - Another control, such as a `SegmentedControl`. It needs a name of its own, the `label` is not tied to it. It goes under the name when they do not fit.
 * @param {boolean} [props.disabled=false] - Of the switch.
 * @param {React.ReactNode} [props.helper] - A sentence under the name.
 * @param {React.ElementType} [props.icon]
 * @param {React.ReactNode} props.label - The name of the setting.
 * @param {( checked : boolean ) => void} [props.onChange] - Draws the switch, and hears of it.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * const { setVibration , vibration } = useFeedback() ;
 *
 * <SettingRow checked={ vibration } icon={ MdVibration } label="Vibration" onChange={ setVibration } />
 * ```
 */

import Toggle from '../checkboxes/Toggle' ;

import { SETTING_ICON_CLASS } from './styles' ;

const SWITCH_CLASS = 'rounded-box px-3 py-3 transition-colors hover:bg-base-200' ;

const SettingRow = ( { checked = false , children , disabled = false , helper , icon : Icon , label , onChange } ) =>
{
    const name =
    (
        <span className="flex min-w-0 items-center gap-3 text-base">
            { Icon && <Icon aria-hidden="true" className={ SETTING_ICON_CLASS } /> }
            <span className="flex min-w-0 flex-col">
                { label }
                { helper && <span className="text-xs text-base-content/70">{ helper }</span> }
            </span>
        </span>
    ) ;

    if ( !onChange )
    {
        return (
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 px-3 py-1">
                { name }
                { children }
            </div>
        ) ;
    }

    return (
        <div data-switch="">
            <Toggle
                checked        = { checked }
                color          = "primary"
                disabled       = { disabled }
                label          = { name }
                labelClassName = { SWITCH_CLASS }
                onChange       = { event => onChange( event.target.checked ) }
                role           = "switch"
            />
        </div>
    ) ;
} ;

SettingRow.displayName = 'SettingRow' ;

export default SettingRow ;
