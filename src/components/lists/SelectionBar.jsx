'use client' ;

import { useEffect , useRef } from 'react' ;

import { MdClose } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button   from '../Button' ;
import Checkbox from '../checkboxes/Checkbox' ;

import useI18n from '../../contexts/locale/useI18n' ;

import cn from '../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import { SELECTION_ALL , SELECTION_SOME } from '../../helpers/selections/selectionState' ;

/**
 * SelectionBar — the bar of a selection in a list : how many rows are ticked,
 * and what can be done with them.
 *
 *     ✕  ☐ All   3 selected                     [ Move ]  [ Delete ]
 *
 * It takes the place of the list's tool bar while something is selected —
 * where it sits (in the flow, stuck under a header, floating) is the page's
 * call, through `className`. It holds no selection : pair it with
 * {@link module:hooks/useSelection}.
 *
 * - **✕** clears the selection (`onClear`) ; so does **Escape**, unless the
 *   key is pressed in a dialog (the dialog's Escape closes the dialog, and
 *   only it) or was already handled.
 * - **« All »**, when `onToggleAll` is given : a box ticked, half ticked or
 *   clear after `allState`.
 * - **The count** is a live region : a screen reader hears it change.
 * - **`children`** are the actions, on the right — the page's buttons.
 *
 * Words are read from `path` (`count.one`, `count.other`, `clear`, `all`,
 * `label`), English by default ; `label` replaces the count's text.
 *
 * @module components/lists/SelectionBar
 *
 * @param {Object}          props
 * @param {number}          props.count                - How many rows are selected.
 * @param {Function}        props.onClear              - `() => void`, the selection cleared.
 * @param {'all'|'some'|'none'} [props.allState='none'] - The state of the « All » box (`useSelection().stateOf( keys )`).
 * @param {React.ReactNode} [props.children]           - The actions.
 * @param {string}          [props.className]          - Classes of the bar.
 * @param {boolean}         [props.clearOnEscape=true] - Escape clears the selection.
 * @param {React.ReactNode} [props.label]              - The text of the count, instead of « {0} selected ».
 * @param {Function}        [props.onToggleAll]        - `() => void` : shows the « All » box.
 * @param {string}          [props.path='components.selectionBar'] - i18n path the words are read from.
 * @param {string}          [props.size='sm']          - Size of the clear button and the box.
 * @returns {?React.ReactElement} Nothing when `count` is 0.
 *
 * @example
 * ```jsx
 * const selection = useSelection( { resetKey : search } ) ;
 *
 * { selection.active && (
 *     <SelectionBar
 *         allState    = { selection.stateOf( ids ) }
 *         count       = { selection.count }
 *         onClear     = { selection.clear }
 *         onToggleAll = { () => selection.toggleAll( ids ) }
 *     >
 *         <Button onClick={ () => remove( selection.keys ) } size="sm">Delete</Button>
 *     </SelectionBar>
 * ) }
 * ```
 */
const SelectionBar =
({
    allState      = 'none' ,
    children ,
    className ,
    clearOnEscape = true ,
    count ,
    label ,
    onClear ,
    onToggleAll ,
    path          = 'components.selectionBar' ,
    size          = 'sm' ,
    ...rest
}) =>
{
    const t = useI18n( path ) ?? {} ;

    const clearRef = useRef( onClear ) ;

    useEffect( () =>
    {
        clearRef.current = onClear ;
    } ) ;

    const active = count > 0 ;

    useEffect( () =>
    {
        if ( !clearOnEscape || !active || typeof document === 'undefined' )
        {
            return undefined ;
        }

        const onKeyDown = event =>
        {
            if ( event.key !== 'Escape' || event.defaultPrevented )
            {
                return ;
            }

            if ( event.target?.closest?.( 'dialog' ) || document.querySelector( 'dialog[open]' ) )
            {
                return ;
            }

            clearRef.current?.() ;
        } ;

        document.addEventListener( 'keydown' , onKeyDown ) ;

        return () => document.removeEventListener( 'keydown' , onKeyDown ) ;
    }
    , [ active , clearOnEscape ] ) ;

    if ( !active )
    {
        return null ;
    }

    const text = label ?? format( count === 1 ? ( t.count?.one ?? '1 selected' ) : ( t.count?.other ?? '{0} selected' ) , count ) ;

    return (
        <div
            aria-label = { t.label ?? 'Selection' }
            className  = { cn( 'flex min-h-10 flex-wrap items-center gap-x-2 gap-y-1 rounded-box bg-base-200 px-2 py-1' , className ) }
            role       = "toolbar"
            { ...rest }
        >
            <Button
                aria-label = { t.clear ?? 'Clear the selection' }
                icon       = { MdClose }
                onClick    = { onClear }
                shape      = "circle"
                size       = { size }
                style      = "ghost"
                type       = "button"
            />

            { typeof onToggleAll === 'function' && (
                <Checkbox
                    checked       = { allState === SELECTION_ALL }
                    indeterminate = { allState === SELECTION_SOME }
                    label         = { t.all ?? 'All' }
                    onChange      = { onToggleAll }
                    size          = { size }
                />
            ) }

            <span aria-live="polite" className={ cn( 'min-w-0 text-sm font-medium tabular-nums' , TRUNCATE_NAME ) }>{ text }</span>

            { children && (
                <div className="ms-auto flex flex-wrap items-center gap-1">
                    { children }
                </div>
            ) }
        </div>
    ) ;
} ;

SelectionBar.displayName = 'SelectionBar' ;

export default SelectionBar ;
