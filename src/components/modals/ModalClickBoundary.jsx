'use client' ;

/**
 * Keeps the clicks made in a portalled dialog from what holds its trigger.
 *
 * A portal takes the dialog out of the DOM of its parent, not out of its React
 * tree : React still hands a click on « Cancel » to every `onClick` above the
 * component. When the trigger sits in a `next/link` row, that `onClick` is the
 * navigation, and the row is opened by the very click that backed out of it.
 *
 * It adds no box (`display: contents`), and holds nothing in the page while the
 * dialog renders in its portal.
 *
 * @module components/modals/ModalClickBoundary
 *
 * @param {Object}          props
 * @param {React.ReactNode} [props.children]      - The dialog.
 * @param {boolean}         [props.enabled=true]  - `false` renders the dialog alone.
 * @returns {React.ReactNode}
 *
 * @example
 * ```jsx
 * <ModalClickBoundary>
 *     <ConfirmModal portal ref={ dialog } title="Delete the book?" onAgree={ remove } />
 * </ModalClickBoundary>
 * ```
 */
const ModalClickBoundary = ( { children , enabled = true } ) =>
{
    if ( !enabled )
    {
        return children ;
    }

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: it answers to nothing, it only stops what was already handled inside
        // biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard activates the buttons inside, which click
        <span className="contents" onClick={ event => event.stopPropagation() }>
            { children }
        </span>
    ) ;
} ;

ModalClickBoundary.displayName = 'ModalClickBoundary' ;

export default ModalClickBoundary ;
