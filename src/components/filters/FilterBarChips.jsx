'use client' ;

/**
 * FilterBarChips — the chips of one criterion of `FilterBar`, one by choice it
 * applies. A chip that has a colour dot, or an icon of the data, does without
 * the icon of its criterion.
 *
 * @module components/filters/FilterBarChips
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import FilterChip      from './FilterChip' ;
import useFilterFormat from './useFilterFormat' ;
import useFilterLabels from './useFilterLabels' ;

import getFilterChips from '../../helpers/filters/getFilterChips' ;

import { TOGGLE } from '../../helpers/filters/filterTypes' ;

/**
 * @param {Object}   props
 * @param {import('./FilterBar').FilterBarFilter} props.filter - The criterion.
 * @param {Object}   [props.iconProps] - Passed to the icons of the chips.
 * @param {Function} props.onChange - Called with the value left once a chip is removed.
 * @param {Function} props.onOpen   - Opens the panel of the criterion.
 */
const FilterBarChips = ( { filter , iconProps , onChange , onOpen } ) =>
{
    const labels = useFilterLabels( filter.path ) ;
    const texts  = useFilterFormat( filter.path ) ;

    return getFilterChips( filter , { ...texts , unknown : labels.unknown } ).map( chip => (
        <FilterChip
            key        = { chip.id }
            clearLabel = { typeof chip.label === 'string' ? format( labels.removeNamed , chip.label ) : undefined }
            color      = { chip.color }
            count      = { chip.count }
            icon       = { chip.icon ?? ( chip.color || chip.iconSrc ? undefined : filter.icon ) }
            iconProps  = { iconProps }
            iconSrc    = { chip.iconSrc }
            onClear    = { () => onChange( chip.next ?? null ) }
            onOpen     = { filter.type === TOGGLE ? undefined : onOpen }
            path       = { filter.path }
        >
            { chip.label }
        </FilterChip>
    ) ) ;
} ;

FilterBarChips.displayName = 'FilterBarChips' ;

export default FilterBarChips ;
