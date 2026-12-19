/**
 * What a drag carries when the screen defines its own : a list of values (the
 * keys of the rows dragged) under a MIME type of its own, joined by a
 * separator.
 *
 * While the drag hovers, the browser tells the TYPES carried, never their
 * values : `carriesType` answers from the types, `draggedValues` reads the
 * values on the drop only. Files dragged from the desktop carry `Files`, never
 * such a type : `useFileDrop` and `useDropTarget` never take each other's
 * drags.
 *
 * @module helpers/drag/dragPayload
 *
 * @example
 * ```jsx
 * import { startDrag } from 'oihana-next-ui/helpers/drag/dragPayload' ;
 *
 * const BOOKS = 'application/x-books' ;
 *
 * <li draggable onDragStart={ event => startDrag( event , BOOKS , selected.has( book.id ) ? [ ...selected ] : [ book.id ] ) }>…</li>
 * ```
 */

/**
 * The separator of the values carried, by default.
 *
 * @type {string}
 */
export const DRAG_SEPARATOR = ',' ;

/**
 * The effect of a drag, by default : the values leave where they were.
 *
 * @type {string}
 */
export const DRAG_MOVE = 'move' ;

/**
 * Starts a drag carrying `values` under `type`.
 *
 * @param {DragEvent}     event
 * @param {string}        type     - The MIME type of the screen : `application/x-books`.
 * @param {Array<*>|*}    values   - One value, or several ; empty ones are left out.
 * @param {Object}        [options]
 * @param {string}        [options.effect='move']   - `effectAllowed` : `move`, `copy`, `link`, `copyMove`…
 * @param {string}        [options.separator=','] - Joins the values ; a value must not hold it.
 * @returns {boolean} Whether the drag carries something.
 */
export const startDrag = ( event , type , values , { effect = DRAG_MOVE , separator = DRAG_SEPARATOR } = {} ) =>
{
    const list = ( Array.isArray( values ) ? values : [ values ] ).filter( value => value !== undefined && value !== null && value !== '' ) ;

    if ( !event?.dataTransfer || !type || list.length === 0 )
    {
        return false ;
    }

    event.dataTransfer.setData( type , list.map( String ).join( separator ) ) ;
    event.dataTransfer.effectAllowed = effect ;

    return true ;
} ;

/**
 * Whether a drag carries values of `type` — readable while it hovers.
 *
 * @param {DragEvent} event
 * @param {string}    type
 * @returns {boolean}
 */
export const carriesType = ( event , type ) => !!type && Array.from( event?.dataTransfer?.types ?? [] ).includes( type ) ;

/**
 * The values a drop carries under `type` ; none when it carries none.
 *
 * @param {DragEvent} event
 * @param {string}    type
 * @param {Object}    [options]
 * @param {string}    [options.separator=',']
 * @param {RegExp|Function} [options.accept] - Keeps only the values it accepts : a pattern, or `( value ) => boolean`.
 * @returns {string[]}
 */
export const draggedValues = ( event , type , { separator = DRAG_SEPARATOR , accept } = {} ) =>
{
    if ( !type )
    {
        return [] ;
    }

    const raw = event?.dataTransfer?.getData?.( type ) ;

    const values = String( raw ?? '' ).split( separator ).filter( value => value !== '' ) ;

    if ( accept instanceof RegExp )
    {
        return values.filter( value => accept.test( value ) ) ;
    }

    return typeof accept === 'function' ? values.filter( value => accept( value ) ) : values ;
} ;
