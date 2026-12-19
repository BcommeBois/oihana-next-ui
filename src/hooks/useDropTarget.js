'use client' ;

import { useCallback , useRef , useState } from 'react' ;

import { DRAG_MOVE , DRAG_SEPARATOR , carriesType , draggedValues } from '../helpers/drag/dragPayload' ;

/**
 * Whether the target takes this drag, with its latest options.
 *
 * @param {DragEvent} event
 * @param {Object}    options
 * @returns {boolean}
 */
const takes = ( event , { disabled , onDrop , type } ) => !disabled && typeof onDrop === 'function' && carriesType( event , type ) ;

/**
 * A place where values dragged within the screen can be dropped — a folder of
 * a tree, a column of a board — for a drag of the screen's own type
 * ({@link module:helpers/drag/dragPayload}).
 *
 * - **`over`** is `true` while such a drag hovers the target : light it up.
 *   Leaving for a child of the target does not count as leaving.
 * - **A drag of another type is not taken** : the browser keeps its « no »
 *   cursor, and the drop goes on to what holds the target. Files from the
 *   desktop are another type : `useFileDrop` on the same screen keeps them.
 * - **A drop** stops there (`stopPropagation`) : a target nested in another
 *   wins over it. `onDrop( values , event )` gets the values read under the
 *   type, filtered by `accept` ; an empty drop calls nothing.
 *
 * @module hooks/useDropTarget
 *
 * @param {Object}          options
 * @param {string}          options.type       - The MIME type taken.
 * @param {Function}        [options.onDrop]   - `( values : string[] , event ) => void`. Without it, nothing is taken.
 * @param {boolean}         [options.disabled=false] - Take nothing.
 * @param {string}          [options.effect='move']  - The `dropEffect` shown while hovering.
 * @param {string}          [options.separator=','] - As the drag joined its values.
 * @param {RegExp|Function} [options.accept]    - Keeps only the values it accepts.
 *
 * @returns {{ over : boolean , dropProps : { onDragOver : Function , onDragLeave : Function , onDrop : Function } }}
 *
 * @example
 * ```jsx
 * import useDropTarget from 'oihana-next-ui/hooks/useDropTarget' ;
 *
 * const { over , dropProps } = useDropTarget( { type : BOOKS , onDrop : ids => moveBooks( ids , shelf.id ) } ) ;
 *
 * <li className={ cn( 'rounded-box border' , over && 'border-primary bg-primary/10' ) } { ...dropProps }>{ shelf.name }</li>
 * ```
 */
const useDropTarget = ( { type , onDrop , disabled = false , effect = DRAG_MOVE , separator = DRAG_SEPARATOR , accept } = {} ) =>
{
    const [ over , setOver ] = useState( false ) ;

    // The latest options, read by stable handlers.
    const latest = useRef( null ) ;

    latest.current = { accept , disabled , effect , onDrop , separator , type } ;

    const handleDragOver = useCallback( event =>
    {
        if ( !takes( event , latest.current ) )
        {
            return ;
        }

        event.preventDefault() ;

        if ( event.dataTransfer )
        {
            event.dataTransfer.dropEffect = latest.current.effect ;
        }

        setOver( true ) ;
    } , [] ) ;

    const handleDragLeave = useCallback( event =>
    {
        if ( event?.currentTarget?.contains?.( event.relatedTarget ) )
        {
            return ;
        }

        setOver( false ) ;
    } , [] ) ;

    const handleDrop = useCallback( event =>
    {
        if ( !takes( event , latest.current ) )
        {
            return ;
        }

        event.preventDefault() ;
        event.stopPropagation() ;

        setOver( false ) ;

        const { accept : keep , onDrop : drop , separator : joint , type : wanted } = latest.current ;

        const values = draggedValues( event , wanted , { accept : keep , separator : joint } ) ;

        if ( values.length > 0 )
        {
            drop( values , event ) ;
        }
    } , [] ) ;

    return { over : over && !disabled , dropProps : { onDragLeave : handleDragLeave , onDragOver : handleDragOver , onDrop : handleDrop } } ;
} ;

export default useDropTarget ;
