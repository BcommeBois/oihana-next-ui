'use client' ;

import { useLayoutEffect , useRef } from 'react' ;

/** A list may be long, or its row scroll the page : the page stays where it is. */
const STILL = { preventScroll : true } ;

/** The button of a dropdown that is seen, never something of its list. It may hold two : the one that opens the list says so. */
const triggerOf = ( node , list ) =>
{
    const first = selector => Array.from( node?.querySelectorAll( selector ) ?? [] ).find( item => !list?.contains( item ) && item.getClientRects().length > 0 ) ;

    return first( '[aria-expanded]' ) ?? first( 'button, a[href], input, select, summary, [tabindex]' ) ;
} ;

/**
 * Gives the focus back to the button of a dropdown, when its list closes.
 *
 * The list goes away with the row that had the focus : without this, the keyboard
 * starts the page again. The focus moves before the list closes, so that a dialog
 * the row opens gives it back to the button. It returns to the row when the owner
 * of the dropdown keeps it open.
 *
 * @module components/dropDowns/useFocusTrigger
 *
 * @param {React.RefObject<?HTMLElement>} container - The dropdown, its list in a `dropdown-content`.
 * @param {boolean} open - Whether the list is shown.
 * @returns {() => void} To call when the list is asked to close, while its row still has the focus.
 */
const useFocusTrigger = ( container , open ) =>
{
    const lost = useRef( false ) ;

    // An owner may close the list later, once the row has the focus again.
    useLayoutEffect( () =>
    {
        const { activeElement , body } = document ;

        if ( !open && lost.current && ( !activeElement || activeElement === body ) )
        {
            triggerOf( container.current )?.focus( STILL ) ;
        }

        lost.current = false ;
    }
    , [ container , open ] ) ;

    return () =>
    {
        const node    = container.current ;
        const list    = node?.querySelector( '.dropdown-content' ) ;
        const row     = document.activeElement ;
        const trigger = triggerOf( node , list ) ;

        if ( !list?.contains( row ) )
        {
            // Asked twice for the same row, the first time has moved the focus.
            lost.current = lost.current && row === trigger ;
            return ;
        }

        lost.current = true ;

        trigger?.focus( STILL ) ;

        requestAnimationFrame( () =>
        {
            if ( row.isConnected && document.activeElement === trigger )
            {
                row.focus( STILL ) ;
            }
        } ) ;
    } ;
} ;

export default useFocusTrigger ;
