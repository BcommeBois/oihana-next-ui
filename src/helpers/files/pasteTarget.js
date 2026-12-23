/**
 * `Node.DOCUMENT_POSITION_FOLLOWING`.
 * @type {number}
 */
const FOLLOWING = 4 ;

/**
 * The zone a paste goes to : the one that holds the keyboard, or else the first of the
 * page. A hidden zone takes nothing, nor does one behind an open modal.
 *
 * @module helpers/files/pasteTarget
 *
 * @param {Iterable<{ element : ?Element }>} zones
 * @param {Object} [options]
 * @param {?Element} [options.focused] - The element that holds the keyboard.
 * @param {?Element} [options.modal] - The modal open on top.
 * @returns {?Object} The zone, `null` when none can take it.
 *
 * @example
 * ```js
 * pasteTarget( zones , { focused : document.activeElement } )?.take( files ) ;
 * ```
 */
const pasteTarget = ( zones , { focused , modal } = {} ) =>
{
    const open = Array.from( zones ).filter( ( { element } ) =>
        element && ( !modal || modal.contains( element ) ) && element.checkVisibility?.() !== false ) ;

    const holding = open.filter( ( { element } ) => element.contains( focused ?? null ) ) ;

    // A zone in another one : the inner one holds the keyboard.
    const inner = holding.find( zone => !holding.some( other => other !== zone && zone.element.contains( other.element ) ) ) ;

    return inner ?? open.sort( ( a , b ) => a.element.compareDocumentPosition( b.element ) & FOLLOWING ? -1 : 1 )[ 0 ] ?? null ;
} ;

export default pasteTarget ;
