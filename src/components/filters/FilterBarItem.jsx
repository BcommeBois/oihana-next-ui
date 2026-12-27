'use client' ;

/**
 * FilterBarItem — one criterion of `FilterBar` : its button, and the panel it
 * opens.
 *
 * @module components/filters/FilterBarItem
 */

import { useRef } from 'react' ;

import FilterBarPanel from './FilterBarPanel' ;
import FilterTrigger  from './FilterTrigger' ;

import countFilterChoices from '../../helpers/filters/countFilterChoices' ;
import isFilterActive     from '../../helpers/filters/isFilterActive' ;

import { TOGGLE } from '../../helpers/filters/filterTypes' ;

/**
 * @param {Object}   props
 * @param {import('./FilterBar').FilterBarFilter} props.filter - The criterion.
 * @param {Object}   [props.iconProps] - Passed to the icons of the options.
 * @param {boolean}  props.isOpen   - Its panel is open.
 * @param {Function} props.onChange - Called with the new value ; `null` clears.
 * @param {Function} props.onClose  - Closes the panel.
 * @param {Function} props.onToggle - Opens or closes the panel.
 */
const FilterBarItem = ( { filter , iconProps , isOpen , onChange , onClose , onToggle } ) =>
{
    const ref = useRef( null ) ;

    const active = isFilterActive( filter ) ;

    if ( filter.type === TOGGLE )
    {
        const pressed = !!( filter.value ?? filter.defaultValue ) ;

        return (
            <FilterTrigger
                toggle
                active       = { active }
                aria-pressed = { pressed }
                icon         = { filter.icon }
                onClick      = { () => onChange( !pressed ) }
            >
                { filter.label }
            </FilterTrigger>
        ) ;
    }

    return (
        <>
            <FilterTrigger
                active  = { active }
                count   = { countFilterChoices( filter ) }
                icon    = { filter.icon }
                isOpen  = { isOpen }
                onClick = { onToggle }
                ref     = { ref }
            >
                { filter.label }
            </FilterTrigger>

            <FilterBarPanel
                anchorRef = { ref }
                filter    = { filter }
                iconProps = { iconProps }
                isOpen    = { isOpen }
                onChange  = { onChange }
                onClose   = { onClose }
            />
        </>
    ) ;
} ;

FilterBarItem.displayName = 'FilterBarItem' ;

export default FilterBarItem ;
