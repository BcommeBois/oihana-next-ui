'use client' ;

import { useEffect , useRef } from 'react' ;

import { breakpoints } from '../../themes/enums/breakpoints' ;

const FOCUSABLE = 'a[href], button:not(:disabled, .drawer-overlay), input:not(:disabled)' ;

/** Milliseconds during which the drawer may still be hidden : it comes in with a transition. */
const PATIENCE = 500 ;

/**
 * The keyboard and the screen reader in an open drawer : the focus goes in, the page behind is
 * out of reach, `Escape` closes, and the focus goes back to what opened it.
 *
 * Does nothing from `breakpoint` up, where the menu is beside the page.
 *
 * @module display/ui/useDrawerFocus
 *
 * @param {Object}   options
 * @param {string}   [options.breakpoint]
 * @param {React.RefObject<?HTMLElement>} options.contentRef - The page behind.
 * @param {Function} [options.onClose]
 * @param {boolean}  options.open
 * @param {React.RefObject<?HTMLElement>} options.sideRef - What holds the menu.
 */
const useDrawerFocus = ( { breakpoint , contentRef , onClose , open , sideRef } ) =>
{
    // A new `onClose` must not move the focus again.
    const closeRef = useRef( onClose ) ;

    useEffect( () => { closeRef.current = onClose ; } , [ onClose ] ) ;

    useEffect( () =>
    {
        const content = contentRef.current ;
        const side    = sideRef.current ;
        const width   = breakpoints[ breakpoint ] ;

        if ( !open || !content || !side || ( width && window.matchMedia( `(min-width: ${ width })` ).matches ) )
        {
            return undefined ;
        }

        const opener = document.activeElement ;
        const until  = performance.now() + PATIENCE ;

        let frame = 0 ;

        const enter = () =>
        {
            const first = [ ...side.querySelectorAll( FOCUSABLE ) ].find( element => element.getClientRects().length > 0 ) ;

            first?.focus( { preventScroll : true } ) ;

            if ( first && document.activeElement !== first && performance.now() < until )
            {
                frame = requestAnimationFrame( enter ) ;
            }
        } ;

        const onKeyDown = event =>
        {
            const { defaultPrevented , key , target } = event ;

            // Escape belongs first to what is open above : a search, a dialog.
            if ( key === 'Escape' && !defaultPrevented && ( target === document.body || side.contains( target ) ) )
            {
                closeRef.current?.() ;
            }
        } ;

        content.inert = true ;

        enter() ;

        window.addEventListener( 'keydown' , onKeyDown ) ;

        return () =>
        {
            cancelAnimationFrame( frame ) ;

            window.removeEventListener( 'keydown' , onKeyDown ) ;

            content.inert = false ;

            const { activeElement , body } = document ;

            if ( activeElement === body || side.contains( activeElement ) )
            {
                opener?.focus?.( { preventScroll : true } ) ;
            }
        } ;
    }
    , [ breakpoint , contentRef , open , sideRef ] ) ;
} ;

export default useDrawerFocus ;
