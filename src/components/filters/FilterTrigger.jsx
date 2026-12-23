'use client' ;

/**
 * FilterTrigger — the button of a criterion, in a filter bar.
 *
 * It takes the colour of the bar once the criterion is applied, and shows how
 * many choices it carries from two on : a single one already shows in the
 * colour, and in its chip.
 *
 * It says whether its panel is open (`aria-expanded`). A criterion with no
 * panel, simply on or off, is a `toggle` : it says whether it is pressed.
 *
 * Its `ref` is the `anchorRef` of the panel, which opens under it and gives it
 * the focus back.
 *
 * @module components/filters/FilterTrigger
 */

import Button from '../Button' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import { SOFT }    from '../../themes/components/button' ;
import { PRIMARY } from '../../themes/colors/daisyui' ;

/**
 * From how many choices the button shows their number.
 * @type {number}
 */
export const FILTER_TRIGGER_MIN_COUNT = 2 ;

/**
 * @param {Object}            props - Everything else goes to `Button`.
 * @param {boolean}           [props.active=false] - The criterion is applied.
 * @param {React.ReactNode}   props.children       - The name of the criterion.
 * @param {string}            [props.color='primary'] - The colour of an applied criterion.
 * @param {number}            [props.count=0]      - How many choices it carries ; shown from two on.
 * @param {React.ElementType} [props.icon]         - The icon before the name.
 * @param {boolean}           [props.isOpen=false] - Its panel is open.
 * @param {Function}          props.onClick        - Opens or closes the panel, or turns the `toggle`.
 * @param {React.Ref}         [props.ref]          - The button : the `anchorRef` of the panel.
 * @param {string}            [props.size='sm']    - The size of the button.
 * @param {boolean}           [props.toggle=false] - On or off, with no panel.
 *
 * @example
 * ```jsx
 * <FilterTrigger
 *     active  = { statuses.length > 0 }
 *     count   = { statuses.length }
 *     icon    = { MdFlag }
 *     isOpen  = { isOpen }
 *     onClick = { () => setOpen( open => !open ) }
 *     ref     = { anchorRef }
 * >
 *     Status
 * </FilterTrigger>
 * ```
 */
const FilterTrigger =
({
    active = false ,
    children ,
    color  = PRIMARY ,
    count  = 0 ,
    icon ,
    isOpen = false ,
    onClick ,
    ref ,
    size   = 'sm' ,
    toggle = false ,
    ...rest
}) =>
{
    const { formatNumber } = useNumberFormat() ;

    const state = toggle
        ? { 'aria-pressed' : active }
        : { 'aria-expanded' : isOpen , 'aria-haspopup' : 'dialog' } ;

    return (
        <Button
            { ...state }
            color   = { active ? color : undefined }
            icon    = { icon }
            onClick = { onClick }
            ref     = { ref }
            size    = { size }
            style   = { active ? SOFT : undefined }
            { ...rest }
        >
            { children }
            { count >= FILTER_TRIGGER_MIN_COUNT && (
                <span className="badge badge-xs badge-neutral tabular-nums">
                    { formatNumber( count , { maximumFractionDigits : 0 } ) }
                </span>
            ) }
        </Button>
    ) ;
} ;

FilterTrigger.displayName = 'FilterTrigger' ;

export default FilterTrigger ;
