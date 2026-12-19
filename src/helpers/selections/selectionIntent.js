/**
 * The click selects from the anchor to the row (Shift).
 *
 * @type {string}
 */
export const SELECTION_RANGE = 'range' ;

/**
 * The click ticks or unticks the row.
 *
 * @type {string}
 */
export const SELECTION_TOGGLE = 'toggle' ;

/**
 * The click opens the row.
 *
 * @type {string}
 */
export const SELECTION_OPEN = 'open' ;

/**
 * What a click on a row of a selectable list means — the rule of a file
 * manager :
 *
 * - **Shift** + click → `'range'`, from the anchor to this row ;
 * - **Cmd** or **Ctrl** + click → `'toggle'`, even when no box is shown ;
 * - a plain click → `'open'`, or `'toggle'` while the boxes are shown (the
 *   list is being picked from) ;
 * - a list that cannot be selected always opens.
 *
 * The caller then calls `toggleRange`, `toggle` of
 * {@link module:hooks/useSelection}, or opens the row.
 *
 * @module helpers/selections/selectionIntent
 *
 * @param {?MouseEvent|React.MouseEvent} event
 * @param {Object}  [options]
 * @param {boolean} [options.boxes=false]     - The boxes are shown.
 * @param {boolean} [options.selectable=true] - The list can be selected at all.
 *
 * @returns {'range'|'toggle'|'open'}
 *
 * @example
 * ```jsx
 * import selectionIntent , { SELECTION_RANGE , SELECTION_TOGGLE } from 'oihana-next-ui/helpers/selections/selectionIntent' ;
 *
 * const onClick = ( event , key ) =>
 * {
 *     const intent = selectionIntent( event , { boxes : selection.active } ) ;
 *
 *     if ( intent === SELECTION_RANGE )
 *     {
 *         selection.toggleRange( key , keys ) ;
 *     }
 *     else if ( intent === SELECTION_TOGGLE )
 *     {
 *         selection.toggle( key ) ;
 *     }
 *     else
 *     {
 *         open( key ) ;
 *     }
 * } ;
 * ```
 */
const selectionIntent = ( event , { boxes = false , selectable = true } = {} ) =>
{
    if ( !selectable )
    {
        return SELECTION_OPEN ;
    }

    if ( event?.shiftKey )
    {
        return SELECTION_RANGE ;
    }

    if ( boxes || event?.ctrlKey || event?.metaKey )
    {
        return SELECTION_TOGGLE ;
    }

    return SELECTION_OPEN ;
} ;

export default selectionIntent ;
