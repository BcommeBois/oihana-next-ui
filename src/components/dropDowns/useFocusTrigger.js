'use client' ;

/**
 * Gives the focus back to the button of a dropdown whose list is about to close.
 *
 * The list goes away with the row that had the focus : without this, the keyboard
 * starts the page again. It does nothing when the focus is elsewhere, on a dialog
 * a row has just opened for one.
 *
 * @module components/dropDowns/useFocusTrigger
 *
 * @param {React.RefObject<?HTMLElement>} container - The dropdown, its button before its `dropdown-content`.
 * @returns {() => void} To call before the list closes : a dialog opened next then gives the focus back to the button.
 */
const useFocusTrigger = container => () =>
{
    const node = container.current ;

    if ( node?.querySelector( '.dropdown-content' )?.contains( document.activeElement ) )
    {
        // A trigger may hold two buttons : the one that opens the list says so.
        const trigger = node.querySelector( '[aria-expanded]' ) ?? node.querySelector( 'button, a[href], [tabindex]' ) ;

        trigger?.focus() ;
    }
} ;

export default useFocusTrigger ;
