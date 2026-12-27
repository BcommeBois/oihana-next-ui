'use client' ;

/**
 * FilterBar — the filters of a list, from their description.
 *
 * The application describes its criteria ; the bar draws a button for each,
 * the panel it opens — one at a time —, a chip for each applied choice, « clear
 * all » from two on, and, when asked, the button that chooses the criteria to
 * show.
 *
 * 🔑 **It holds no value and writes no address.** `value` comes from the
 * application, and `onChange` gives what changed, in one call whatever the
 * gesture : « clear all » is one step in the history, not one by criterion.
 * `hooks/useFilterParams` writes the address and the cookies ; a `useState` is
 * enough for a list held in the page.
 *
 * 🔑 **An applied criterion always keeps its button and its chip**, even hidden
 * by the reader, no longer `available`, or with options that failed to load : a
 * list must never be shortened by something invisible.
 *
 * `null` means « back to the default », for an absent `defaultValue` as for a
 * given one. Nothing is emitted when nothing changed.
 *
 * The descriptions carry icons and functions : build them in a client
 * component.
 *
 * Labels : `components.filter`, and the bundle of each criterion at its `path`.
 *
 * @module components/filters/FilterBar
 */

import { useState } from 'react' ;

import ClearFiltersChip     from './ClearFiltersChip' ;
import FilterBarChips       from './FilterBarChips' ;
import FilterBarItem        from './FilterBarItem' ;
import FilterSettingsButton from './FilterSettingsButton' ;
import useFilterLabels      from './useFilterLabels' ;

import countActiveFilters   from '../../helpers/filters/countActiveFilters' ;
import isFilterActive       from '../../helpers/filters/isFilterActive' ;
import isSameFilterValue    from '../../helpers/filters/isSameFilterValue' ;
import normalizeFilterValue from '../../helpers/filters/normalizeFilterValue' ;

import { REMOTE } from '../../helpers/filters/filterTypes' ;

import { isFilterSettingsOffered , resolveVisibleFilters } from '../../helpers/filters/hiddenFilters' ;

import cn from '../../themes/helpers/cn' ;

/**
 * @typedef {Object} FilterBarFilter
 * @property {string}            id             - Its key in what `onChange` gives.
 * @property {string}            type           - What it opens, and the shape of its `value` : a kind of `helpers/filters/filterTypes`.
 * @property {string}            label          - The name on the button, and the title of the panel.
 * @property {React.ElementType} [icon]         - On the button and the chips.
 * @property {*}                 [value]        - What is applied : an id (`choice`, `menu`), a list of ids (`choices`), `{ id , label }` (`remote`), `{ from , to }` ISO days (`period`), `{ [field] : { min , max } }` (`range`), a boolean (`toggle`), anything (`custom`).
 * @property {*}                 [defaultValue] - The value that is no choice : the usual sort.
 * @property {boolean}           [available=true] - Whether to offer it. Applied, it stays.
 * @property {boolean}           [counted=true] - `false` for a sort : not counted, and left by « clear all ».
 * @property {Function}          [chips]        - `( value ) => FilterChipEntry[]` : writes its own chips ; `[]` for none.
 * @property {Object[]}          [options]      - `choice`, `choices`, `menu` : the options.
 * @property {Function}          [loader]       - `remote` : `( { search , limit , offset } ) => Promise<{ result , total }>`.
 * @property {Object[]}          [fields]       - `range` : the fields. Their `formatValue` also writes the chips.
 * @property {Function}          [renderPanel]  - `custom` : `( { anchorRef , isOpen , onChange , onClose , value } ) => node`, over `AnchoredPanel`.
 * @property {Object}            [panelProps]   - Everything else the panel takes : `loading`, `error`, `buckets`, `presets`, `showSearch`…
 * @property {string}            [path]         - Its own i18n bundle.
 */

/**
 * What a criterion is compared on : of a searched record, its id alone.
 *
 * @param {FilterBarFilter} filter
 * @param {*}               value
 * @returns {*}
 */
const comparable = ( filter , value ) => ( filter.type === REMOTE ? value?.id ?? value : value ) ;

/**
 * @param {Object}            props
 * @param {string}            [props.className]      - Additional class names for the bar.
 * @param {string}            [props.clearLabel]     - The text of « clear all ».
 * @param {FilterBarFilter[]} props.filters          - The criteria, in display order.
 * @param {string[]}          [props.hidden=[]]      - The ids the reader chose to hide. Ignored without `onHiddenChange`.
 * @param {Object}            [props.iconProps]      - How the icons of the data are drawn, in the panels and the chips : `fade`, `fallback`… See `IconTile`.
 * @param {string}            [props.label]          - The accessible name of the bar.
 * @param {Function}          props.onChange         - `( changes ) => void` : only what changed, `{ [id] : value }`, `null` for a criterion cleared.
 * @param {Function}          [props.onHiddenChange] - `( hidden , changes ) => void` : shows the button that chooses the criteria, from four on. `changes` clears the applied ones just hidden : `onChange` is not called for them.
 *
 * @example
 * ```jsx
 * <FilterBar
 *     filters  = {
 *     [
 *         { id : 'status' , type : CHOICES , label : 'Status'  , icon : MdFlag     , value : statuses , options : STATUSES } ,
 *         { id : 'period' , type : PERIOD  , label : 'Period'  , icon : MdEvent    , value : period } ,
 *         { id : 'sort'   , type : MENU    , label : 'Sort by' , icon : MdSwapVert , value : sort , defaultValue : 'recent' , options : SORTS , counted : false } ,
 *     ] }
 *     onChange = { changes => setFilters( filters => ( { ...filters , ...changes } ) ) }
 * />
 * ```
 */
const FilterBar =
({
    className ,
    clearLabel ,
    filters = [] ,
    hidden  = [] ,
    iconProps ,
    label ,
    onChange ,
    onHiddenChange ,
}) =>
{
    const labels = useFilterLabels() ;

    const [ openId , setOpenId ] = useState( null ) ;

    const applied = filters.filter( isFilterActive ) ;
    const active  = applied.map( filter => filter.id ) ;
    const offered = filters.filter( filter => filter.available !== false || active.includes( filter.id ) ) ;

    if ( offered.length === 0 )
    {
        return null ;
    }

    // Without the button that brings a criterion back, none is hidden.
    const visible = resolveVisibleFilters(
    {
        active ,
        hidden  : onHiddenChange ? hidden : [] ,
        offered : offered.map( filter => filter.id ) ,
    } ) ;

    const change = ( filter , value ) =>
    {
        const next = normalizeFilterValue( filter , value ) ;

        if ( !isSameFilterValue( comparable( filter , next ) , comparable( filter , normalizeFilterValue( filter , filter.value ) ) ) )
        {
            onChange?.( { [ filter.id ] : next } ) ;
        }
    } ;

    const clearing = ids => Object.fromEntries( ids.map( id => [ id , null ] ) ) ;

    const clearAll = () => onChange?.( clearing( applied.filter( filter => filter.counted !== false ).map( filter => filter.id ) ) ) ;

    const close = () => setOpenId( null ) ;

    return (
        // biome-ignore lint/a11y/useSemanticElements: a <fieldset> brings its own layout, and there is no form here.
        <div
            aria-label = { label ?? labels.toolbar }
            className  = { cn( 'flex flex-col gap-3' , className ) }
            role       = "group"
        >
            <div className="flex flex-wrap items-center gap-2">

                {/* First : at the other end, it would move as criteria come and go. */}
                { onHiddenChange && isFilterSettingsOffered( offered.length ) && (
                    <FilterSettingsButton
                        active  = { active }
                        hidden  = { hidden }
                        options = { offered }
                        onApply = { ( hiddenIds , clearedIds ) => onHiddenChange( hiddenIds , clearing( clearedIds ) ) }
                    />
                ) }

                { offered.filter( filter => visible.includes( filter.id ) ).map( filter => (
                    <FilterBarItem
                        key       = { filter.id }
                        filter    = { filter }
                        iconProps = { iconProps }
                        isOpen    = { openId === filter.id }
                        onChange  = { value => change( filter , value ) }
                        onClose   = { close }
                        onToggle  = { () => setOpenId( openId === filter.id ? null : filter.id ) }
                    />
                ) ) }
            </div>

            { applied.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                    { applied.map( filter => (
                        <FilterBarChips
                            key       = { filter.id }
                            filter    = { filter }
                            iconProps = { iconProps }
                            onChange  = { value => change( filter , value ) }
                            onOpen    = { () => setOpenId( filter.id ) }
                        />
                    ) ) }
                    <ClearFiltersChip
                        count   = { countActiveFilters( filters ) }
                        label   = { clearLabel }
                        onClick = { clearAll }
                    />
                </div>
            ) }
        </div>
    ) ;
} ;

FilterBar.displayName = 'FilterBar' ;

export default FilterBar ;
