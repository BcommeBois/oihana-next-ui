'use client' ;

import { useLayoutEffect , useRef } from 'react' ;

/**
 * The height of the tallest level of a paged menu, in pixels.
 *
 * A closed level has no height to read. Each one is opened in turn on a copy that
 * nobody sees, taken away before the page is painted.
 *
 * @param {HTMLElement} menu
 * @param {Function} getBackLabel - `( label ) => string`, what the Back button says : a long name may take two lines.
 * @returns {number}
 */
export const measureTallest = ( menu , getBackLabel ) =>
{
    const copy = menu.cloneNode( true ) ;

    copy.inert = true ;

    Object.assign( copy.style , { left : 0 , minHeight : 0 , position : 'absolute' , top : 0 , visibility : 'hidden' , width : `${ menu.offsetWidth }px` } ) ;

    menu.parentNode.append( copy ) ;

    const groups = [ ...copy.querySelectorAll( 'details' ) ] ;

    for ( const group of groups )
    {
        const summary = group.querySelector( 'summary' ) ;

        summary.setAttribute( 'aria-label' , getBackLabel( summary.textContent ) ) ;
    }

    const heights = [ null , ...groups ].map( level =>
    {
        for ( const group of groups )
        {
            group.open = !!level && group.contains( level ) ;
        }

        return copy.offsetHeight ;
    } ) ;

    copy.remove() ;

    return Math.max( ...heights ) ;
} ;

/**
 * Keeps a paged menu as tall as its tallest level, whichever is open.
 *
 * It measures again when a name, the look or the width of the menu changes.
 *
 * @module components/menus/useSameHeight
 *
 * @param {boolean} enabled
 * @param {Function} getBackLabel - `( label ) => string`.
 * @returns {React.RefObject} The ref of the menu.
 */
const useSameHeight = ( enabled , getBackLabel ) =>
{
    const menu = useRef( null ) ;
    const seen = useRef( null ) ;

    useLayoutEffect( () =>
    {
        const node = menu.current ;

        if ( !enabled || !node )
        {
            return ;
        }

        const measure = () =>
        {
            const width = node.offsetWidth ;
            const next  = [ width , node.className , getBackLabel( '' ) , node.textContent ].join( '\n' ) ;

            // A menu out of sight, in a closed drawer, has no width yet.
            if ( width > 0 && seen.current !== next )
            {
                seen.current = next ;
                node.style.minHeight = `${ measureTallest( node , getBackLabel ) }px` ;
            }
        } ;

        measure() ;

        const observer = new ResizeObserver( measure ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    } ) ;

    useLayoutEffect( () =>
    {
        const node = menu.current ;

        return enabled ? () =>
        {
            seen.current = null ;
            node?.style.removeProperty( 'min-height' ) ;
        } : undefined ;
    }
    , [ enabled ] ) ;

    return menu ;
} ;

export default useSameHeight ;
