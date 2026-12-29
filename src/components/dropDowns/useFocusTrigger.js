'use client' ;

import { useLayoutEffect , useRef } from 'react' ;

/** The button of a dropdown, never something of its list. It may hold two : the one that opens the list says so. */
const triggerOf = ( node , list ) =>
{
    const first = selector => Array.from( node?.querySelectorAll( selector ) ?? [] ).find( item => !list?.contains( item ) ) ;

    return first( '[aria-expanded]' ) ?? first( 'button, a[href], input, select, summary, [tabindex]' ) ;
} ;

/**
 * Gives the focus back to the button of a dropdown, when its list closes.
 *
 * The list goes away with the row that had the focus : without this, the keyboard
 * starts the page again. It does nothing when the focus is elsewhere, on a dialog
 * a row has just opened for one, nor when the owner of the dropdown keeps it open.
 *
 * @module components/dropDowns/useFocusTrigger
 *
 * @param {React.RefObject<?HTMLElement>} container - The dropdown, its list in a `dropdown-content`.
 * @param {boolean} open - Whether the list is shown.
 * @param {boolean} [sure=true] - A list asked to close does close. Otherwise, the focus waits for it.
 * @returns {() => void} To call when the list is asked to close, while its row still has the focus. A dialog opened next then gives the focus back to the button.
 */
const useFocusTrigger = ( container , open , sure = true ) =>
{
    const lost = useRef( false ) ;

    useLayoutEffect( () =>
    {
        const { activeElement , body } = document ;

        if ( !open && lost.current && ( !activeElement || activeElement === body ) )
        {
            triggerOf( container.current )?.focus() ;
        }

        lost.current = false ;
    }
    , [ container , open ] ) ;

    return () =>
    {
        const node = container.current ;
        const list = node?.querySelector( '.dropdown-content' ) ;

        lost.current = !!list?.contains( document.activeElement ) ;

        if ( sure && lost.current )
        {
            triggerOf( node , list )?.focus() ;
        }
    } ;
} ;

export default useFocusTrigger ;
