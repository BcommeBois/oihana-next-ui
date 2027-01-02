'use client' ;

import { useEffect } from 'react' ;

/** Said on a bubble that was closed. `themes/base.css` reads it. */
const CLOSED = 'data-tip-closed' ;

/** The bubbles drawn by CSS that are in view. */
const SHOWN = '.tooltip:hover , .tooltip:has( :focus-visible )' ;

let watching = false ;

/** Closes a bubble until the pointer or the focus comes back to it. */
const close = node =>
{
    if ( node.hasAttribute( CLOSED ) )
    {
        return ;
    }

    node.setAttribute( CLOSED , '' ) ;

    const again = new AbortController() ;

    const open = () =>
    {
        again.abort() ;
        node.removeAttribute( CLOSED ) ;
    } ;

    node.addEventListener( 'focusin'      , open , { signal : again.signal } ) ;
    node.addEventListener( 'pointerenter' , open , { signal : again.signal } ) ;
} ;

const watch = () =>
{
    if ( watching )
    {
        return ;
    }

    watching = true ;

    // On the capture phase : a field or a window that keeps the key for itself does not hide it.
    document.addEventListener( 'keydown' , ( { key } ) =>
    {
        if ( key === 'Escape' )
        {
            for ( const node of document.querySelectorAll( SHOWN ) )
            {
                close( node ) ;
            }
        }
    }
    , { capture : true , passive : true } ) ;
} ;

/**
 * Escape closes the bubbles that CSS alone draws (`.tooltip`), which hear no key.
 *
 * One listener for the whole page, whatever the number of bubbles. `Tooltip` and `InputAction` have
 * it : call it only for a `tooltip` class of yours on a page without them. The bubble of
 * `<Tooltip float>` has its own, in {@link module:hooks/useHoverIntent}.
 *
 * @module hooks/useTooltipEscape
 *
 * @example
 * useTooltipEscape() ;
 */
const useTooltipEscape = () => { useEffect( watch , [] ) ; } ;

export default useTooltipEscape ;
