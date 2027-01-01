'use client' ;

import { useSortable } from '@dnd-kit/react/sortable' ;
import { OptimisticSortingPlugin } from '@dnd-kit/dom/sortable' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import { MdChevronRight , MdDragIndicator , MdExpandMore } from 'react-icons/md' ;

// A tree computes each drop's target depth + parent itself (horizontal projection),
// so the engine's optimistic list sorting must stay out of the way : otherwise the
// visual row order diverges from the data order and the projected parent is wrong.
const withoutOptimisticSorting = ( defaults ) => defaults.filter( plugin => plugin !== OptimisticSortingPlugin ) ;

import { SORTABLE_TEXTS } from '../../helpers/drag/sortableVoice' ;

import {
    getTreeHandleClasses ,
    getTreeItemClasses ,
    getTreeToggleClasses ,
} from '../../themes/components/tree' ;

/**
 * SortableTreeItem component.
 * A draggable tree row to use inside a SortableTree. Renders (in order) an
 * indentation spacer sized from `depth`, a drag handle, an expand/collapse
 * toggle when the node has children, and the row content (`children`).
 *
 * The `id`, `index`, `depth`, `indent`, `collapsed`, `childCount` and
 * `onToggle` props are injected automatically by SortableTree ; only set them
 * manually when using the row outside of a SortableTree renderNode.
 *
 * @module components/trees/SortableTreeItem
 *
 * @example
 * ```jsx
 * <SortableTree
 *     defaultItems={ tree }
 *     renderNode={ ( node ) => (
 *         <SortableTreeItem>{ node.label }</SortableTreeItem>
 *     )}
 * />
 * ```
 */

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - Row content
 * @param {number} [props.childCount=0] - Number of children (injected ; drives the toggle)
 * @param {string} [props.className] - Additional classes for the row
 * @param {boolean} [props.collapsed] - Whether the node is collapsed (injected)
 * @param {boolean} [props.collapsible=true] - Whether the expand/collapse chevron is shown (injected)
 * @param {number} [props.depth=0] - Display depth of the row (injected)
 * @param {boolean} [props.disabled] - Disable dragging for this row
 * @param {boolean} [props.handle=true] - Show a drag handle (when false, the whole row is draggable)
 * @param {string} [props.handleClassName] - Additional classes for the drag handle
 * @param {string} [props.handleLabel] - Accessible label of the drag handle. Defaults to the i18n `handle` key read at `path`, then `'Drag to reorder'`.
 * @param {string} [props.path='components.sortable'] - i18n path the handle label is read from.
 * @param {string|number} props.id - Unique identifier of the node (injected by SortableTree)
 * @param {number} [props.indent=24] - Indentation width per depth level, in pixels (injected)
 * @param {number} props.index - Index of the row within the flat list (injected by SortableTree)
 * @param {boolean} [props.lifted] - Whether the row is being moved with the keyboard (injected)
 * @param {Function} [props.onToggle] - Expand/collapse handler (injected)
 * @param {string} [props.toggleLabel] - Accessible label of the expand/collapse toggle. Defaults to the i18n `toggle` key read at `path`, then `'Expand or collapse'`.
 */
const SortableTreeItem =
({
    children ,
    childCount = 0 ,
    className ,
    collapsed = false ,
    collapsible = true ,
    depth = 0 ,
    disabled = false ,
    handle = true ,
    handleClassName ,
    handleLabel ,
    id ,
    indent = 24 ,
    index ,
    lifted = false ,
    onToggle ,
    style ,
    toggleLabel ,
    path = 'components.sortable' ,
    ...rest
}) =>
{
    // One bundle for the five sortable components : they draw the same handle and
    // all declared the same string. Nothing here is visible — aria-label only.
    const {
        draggable              = SORTABLE_TEXTS.draggable ,
        handle : handleFromI18n = 'Drag to reorder' ,
        toggle : toggleFromI18n = 'Expand or collapse' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const handleText = handleLabel ?? handleFromI18n ;
    const toggleText = toggleLabel ?? toggleFromI18n ;

    const { ref , handleRef , isDragSource } = useSortable({ id , index , disabled , plugins : withoutOptimisticSorting }) ;

    // SortableTree finds here what takes the keys of the row.
    const grip = { 'aria-roledescription' : draggable , 'data-tree-grip' : disabled ? undefined : id } ;

    return (
        <div
            className     = { getTreeItemClasses({ dragging : isDragSource , lifted , className }) }
            data-tree-row = { id }
            ref           = { ref }
            style         = {{ marginInlineStart : depth * indent , ...style }}
            { ...( handle ? undefined : grip ) }
            { ...rest }
        >
            { handle && (
                <button
                    aria-label = { handleText }
                    className  = { getTreeHandleClasses({ className : handleClassName }) }
                    disabled   = { disabled }
                    ref        = { handleRef }
                    type       = "button"
                    { ...grip }
                >
                    <MdDragIndicator size="1rem" />
                </button>
            )}

            { collapsible && childCount > 0 ? (
                <button
                    aria-expanded = { !collapsed }
                    aria-label    = { toggleText }
                    className     = { getTreeToggleClasses() }
                    onClick       = { onToggle }
                    type          = "button"
                >
                    { collapsed ? <MdChevronRight size="1.125rem" /> : <MdExpandMore size="1.125rem" /> }
                </button>
            ) : (
                <span aria-hidden="true" className="flex-none w-6" />
            )}

            { children }
        </div>
    ) ;
} ;

SortableTreeItem.displayName = 'SortableTreeItem' ;

export default SortableTreeItem ;
