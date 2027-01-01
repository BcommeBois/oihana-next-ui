'use client' ;

import { useSortable } from '@dnd-kit/react/sortable' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import { SORTABLE_TEXTS } from '../../helpers/drag/sortableVoice' ;

import { MdDragIndicator } from 'react-icons/md' ;

import { getSortableItemClasses , getSortableInlineHandleClasses } from '../../themes/components/sortable' ;

/**
 * SortableFlexItem component.
 * A draggable item to use inside a SortableFlex.
 * Renders its children in a positioned wrapper, with an optional inline drag handle
 * (rendered as the first child, in the flow — suited to compact chips and tags,
 * unlike the overlay handle of SortableGridItem).
 *
 * The `id` and `index` props are injected automatically by SortableFlex ;
 * only set them manually when using the item outside of a SortableFlex renderItem.
 *
 * @module components/layouts/SortableFlexItem
 *
 * @example
 * ```jsx
 * <SortableFlex
 *     gap={ 2 }
 *     wrap
 *     defaultItems={ tags }
 *     renderItem={ ( tag ) => (
 *         <SortableFlexItem className="badge badge-lg badge-outline cursor-grab active:cursor-grabbing">
 *             { tag.label }
 *         </SortableFlexItem>
 *     )}
 * />
 * ```
 */

/**
 * @param {Object} props
 * @param {React.ElementType} [props.as='div'] - Root element type
 * @param {React.ReactNode} [props.children] - Item content
 * @param {string} [props.className] - Additional classes for the item wrapper
 * @param {boolean} [props.disabled] - Disable dragging for this item
 * @param {string|number} [props.group] - Optional sortable group identifier
 * @param {boolean} [props.handle=false] - Show an inline drag handle (when false, the whole item is draggable)
 * @param {string} [props.handleClassName] - Additional classes for the drag handle
 * @param {string} [props.handleLabel] - Accessible label of the drag handle. Defaults to the i18n `handle` key read at `path`, then `'Drag to reorder'`.
 * @param {string} [props.path='components.sortable'] - i18n path the handle label is read from.
 * @param {string|number} props.id - Unique identifier of the item (injected by SortableFlex)
 * @param {number} props.index - Index of the item within the flex (injected by SortableFlex)
 */
const SortableFlexItem =
({
    as ,
    children ,
    className ,
    disabled = false ,
    group ,
    handle = false ,
    handleClassName ,
    handleLabel ,
    id ,
    index ,
    path = 'components.sortable' ,
    ...rest
}) =>
{
    // One bundle for the five sortable components : they draw the same handle and
    // all declared the same string. Nothing here is visible — aria-label only.
    const {
        draggable              = SORTABLE_TEXTS.draggable ,
        handle : handleFromI18n = 'Drag to reorder' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const handleText = handleLabel ?? handleFromI18n ;

    const Component = as ?? 'div' ;

    const { ref , handleRef , isDragSource } = useSortable({ id , index , group , disabled }) ;

    return (
        <Component
            className = { getSortableItemClasses({ dragging : isDragSource , className }) }
            ref       = { ref }
            { ...( handle ? undefined : { 'aria-roledescription' : draggable } ) }
            { ...rest }
        >
            { handle && (
                <button
                    aria-label           = { handleText }
                    aria-roledescription = { draggable }
                    className            = { getSortableInlineHandleClasses({ className : handleClassName }) }
                    disabled             = { disabled }
                    ref                  = { handleRef }
                    type                 = "button"
                >
                    <MdDragIndicator size="0.875rem" />
                </button>
            )}
            { children }
        </Component>
    ) ;
} ;

SortableFlexItem.displayName = 'SortableFlexItem' ;

export default SortableFlexItem ;
