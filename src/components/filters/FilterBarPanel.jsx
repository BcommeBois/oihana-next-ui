'use client' ;

/**
 * FilterBarPanel — what opens under the button of a criterion of `FilterBar`,
 * by its `type`.
 *
 * Mounted with its button and opened by a prop : on a phone a panel is a
 * `<dialog>`, which has to exist before it can be opened.
 *
 * @module components/filters/FilterBarPanel
 */

import ChecklistPanel     from './ChecklistPanel' ;
import MenuFilterPanel    from './MenuFilterPanel' ;
import OptionFilterPicker from './OptionFilterPicker' ;
import PeriodFilterPanel  from './PeriodFilterPanel' ;
import RangeFilterPanel   from './RangeFilterPanel' ;
import RemoteFilterPicker from './RemoteFilterPicker' ;

import { CHOICE , CHOICES , CUSTOM , MENU , PERIOD , RANGE , REMOTE } from '../../helpers/filters/filterTypes' ;

/**
 * @param {Object}          props
 * @param {React.RefObject} props.anchorRef - The button of the criterion.
 * @param {import('./FilterBar').FilterBarFilter} props.filter - The criterion.
 * @param {Object}          [props.iconProps] - Passed to the icons of the options.
 * @param {boolean}         props.isOpen    - The panel is open.
 * @param {Function}        props.onChange  - Called with the new value ; `null` clears.
 * @param {Function}        props.onClose   - Closes the panel.
 */
const FilterBarPanel = ( { anchorRef , filter , iconProps , isOpen , onChange , onClose } ) =>
{
    const { defaultValue , fields , label , loader , options , panelProps , path , renderPanel , type } = filter ;

    // An absent value is the default : it is the one to show as chosen.
    const value = filter.value ?? defaultValue ;

    const shared = { path , title : label , ...panelProps , anchorRef , isOpen , onClose } ;

    switch ( type )
    {
        case CHOICE :
        {
            return <OptionFilterPicker iconProps={ iconProps } { ...shared } onSelect={ onChange } options={ options } selectedId={ value ?? '' } /> ;
        }

        case CHOICES :
        {
            return <ChecklistPanel iconProps={ iconProps } { ...shared } onApply={ onChange } options={ options } selectedIds={ value ?? [] } /> ;
        }

        case CUSTOM :
        {
            return renderPanel?.( { anchorRef , isOpen , onChange , onClose , value } ) ?? null ;
        }

        case MENU :
        {
            return <MenuFilterPanel iconProps={ iconProps } { ...shared } onSelect={ onChange } options={ options } selectedId={ value ?? '' } /> ;
        }

        case PERIOD :
        {
            return <PeriodFilterPanel { ...shared } onApply={ onChange } selected={ value } /> ;
        }

        case RANGE :
        {
            return <RangeFilterPanel { ...shared } fields={ fields } onApply={ onChange } selected={ value ?? {} } /> ;
        }

        case REMOTE :
        {
            return (
                <RemoteFilterPicker
                    { ...shared }
                    loader     = { loader }
                    onSelect   = { ( id , name ) => onChange( id === null ? null : { id , label : name } ) }
                    selectedId = { String( ( typeof value === 'object' ? value?.id : value ) ?? '' ) }
                />
            ) ;
        }

        default :
        {
            return null ;
        }
    }
} ;

FilterBarPanel.displayName = 'FilterBarPanel' ;

export default FilterBarPanel ;
