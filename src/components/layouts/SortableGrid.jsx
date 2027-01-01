'use client' ;

import { cloneElement } from 'react' ;

import { DragDropProvider } from '@dnd-kit/react' ;

import useSortableList      from '../../hooks/useSortableList' ;
import useSortableListVoice from '../../hooks/useSortableListVoice' ;

import { propsAtRoom } from '../../themes/helpers/atRoom' ;
import useRoom         from '../../themes/hooks/useRoom' ;

import Grid from './Grid' ;

/**
 * SortableGrid component.
 * A Grid whose items can be reordered by drag and drop (pointer, touch and keyboard).
 *
 * Items must have a stable unique identifier (an `id` property by default,
 * or provide a custom `getItemId` accessor). `renderItem` must return a
 * SortableGridItem element ; SortableGrid injects `id`, `index`, `handle`
 * and `disabled` into it automatically.
 *
 * Works controlled (`items` + `onReorder`) or uncontrolled (`defaultItems`).
 * In uncontrolled mode, reorders are optimistic : if `onReorder` returns a
 * rejected promise (e.g. a failed API call), the previous order is restored.
 *
 * Designed for grids of uniform cells flowing in DOM order : items spanning
 * multiple columns/rows (`col-span`, `row-span`) and `flow="dense"` are not
 * guaranteed to reorder visually as expected.
 *
 * @module components/layouts/SortableGrid
 *
 * @example
 * ```jsx
 * // Responsive sortable gallery (whole cards are draggable)
 * <SortableGrid
 *     cols={ { xs : 2 , md : 3 , xl : 4 } }
 *     gap={ 4 }
 *     defaultItems={ photos }
 *     onReorder={ ( items ) => api.saveOrder( items ) }
 *     renderItem={ ( photo ) => (
 *         <SortableGridItem className="rounded-box overflow-hidden">
 *             <img src={ photo.src } alt={ photo.title } draggable={ false } />
 *         </SortableGridItem>
 *     )}
 * />
 * ```
 */

/**
 * @param {Object} props
 * @param {Array} [props.defaultItems] - The initial items for uncontrolled mode
 * @param {boolean} [props.disabled=false] - Disable dragging for all items
 * @param {(item: *) => (string|number)} [props.getItemId] - Accessor for the unique identifier of an item (defaults to `item.id`)
 * @param {(item: *) => string} [props.getItemLabel] - The name of an item for screen readers (defaults to its `label`, `name` or `title`, else the text of its element)
 * @param {boolean} [props.handle=false] - Show an overlay drag handle on each item (when false, whole items are draggable)
 * @param {Array} [props.items] - The controlled items from props
 * @param {(items: Array, change: { from: number, to: number, item: * }) => (void|Promise)} [props.onReorder] - Callback invoked with the reordered items
 * @param {string} [props.path='components.sortable'] - i18n path of the texts for screen readers
 * @param {(item: *, index: number) => React.ReactElement} props.renderItem - Renders a SortableGridItem for an item
 */
const SortableGrid =
({
    defaultItems ,
    disabled = false ,
    getItemId ,
    getItemLabel ,
    handle = false ,
    items ,
    onReorder ,
    path ,
    renderItem ,
    ...rest
}) =>
{
    const room = useRoom() ;

    const { items : currentItems , reorder } = useSortableList({ defaultItems , items , onReorder }) ;

    const getId = getItemId ?? ( item => item?.id ?? item ) ;

    const plugins = useSortableListVoice({ getId , getItemLabel , items : currentItems , path }) ;

    const onDragEnd = ( event ) =>
    {
        const source = event?.operation?.source ;

        if ( event?.canceled || !source?.sortable )
        {
            return ;
        }

        const { initialIndex , index } = source.sortable ;

        reorder( initialIndex , index ) ;
    } ;

    return (
        <DragDropProvider onDragEnd={ onDragEnd } plugins={ plugins }>
            <Grid { ...propsAtRoom( rest , room ) }>
                { currentItems.map( ( item , index ) =>
                {
                    const element = typeof renderItem === 'function' ? renderItem( item , index ) : null ;

                    if ( !element )
                    {
                        return null ;
                    }

                    return cloneElement( element ,
                    {
                        key      : getId( item ) ,
                        id       : getId( item ) ,
                        index ,
                        disabled : element.props.disabled ?? disabled ,
                        handle   : element.props.handle   ?? handle ,
                    }) ;
                })}
            </Grid>
        </DragDropProvider>
    ) ;
} ;

SortableGrid.displayName = 'SortableGrid' ;

export default SortableGrid ;
