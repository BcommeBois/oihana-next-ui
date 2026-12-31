'use client' ;

import itemLabel from '../helpers/drag/itemLabel' ;

import { listIndex } from '../helpers/drag/sortableVoice' ;

import useSortableVoice from './useSortableVoice' ;

/**
 * `useSortableVoice` for one list of items in order : « Comet, position 3 of 5 ».
 *
 * @module hooks/useSortableListVoice
 *
 * @param {Object} options
 * @param {(item: *) => (string|number)} options.getId - The id of an item.
 * @param {(item: *) => string} [options.getItemLabel] - The name of an item (defaults to its `label`, `name` or `title`, else the text of its element).
 * @param {Array} options.items - The items, in order.
 * @param {string} [options.path] - i18n path of the texts.
 *
 * @returns {Function} The `plugins` of the `DragDropProvider`.
 *
 * @example
 * ```jsx
 * const plugins = useSortableListVoice({ getId : song => song.id , items : songs }) ;
 *
 * <DragDropProvider plugins={ plugins }>…</DragDropProvider>
 * ```
 */
const useSortableListVoice = ({ getId , getItemLabel , items , path }) =>
{
    const locate = ( kind , operation ) =>
    {
        const { source } = operation ;
        const index      = listIndex( kind , operation ) ;
        const rank       = items.findIndex( item => getId( item ) === source.id ) ;

        // The item may leave the list while it is dragged.
        return index === null || rank === -1 ? null :
        {
            count : items.length ,
            index ,
            name  : itemLabel( items[ rank ] , { getItemLabel , getElement : () => source.element } ) ,
        } ;
    } ;

    return useSortableVoice({ locate , path }).plugins ;
} ;

export default useSortableListVoice ;
