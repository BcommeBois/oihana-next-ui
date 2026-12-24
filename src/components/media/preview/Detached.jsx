'use client' ;

import { useRef } from 'react' ;

import Portal from '../../Portal' ;

/**
 * Keeps what a form around the list would take for its own : React hands it on through a portal.
 */
const stop = event => event.stopPropagation() ;

/**
 * A dialog opened by a list, out of the page's tree : the list may be in a dialog itself,
 * and one dialog in another closes it.
 *
 * @module components/media/preview/Detached
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The dialog.
 * @returns {React.JSX.Element}
 */
const Detached = ( { children } ) =>
{
    const content = useRef( null ) ;

    return (
        <Portal contentRef={ content }>
            <div className="contents" onSubmit={ stop } ref={ content }>
                { children }
            </div>
        </Portal>
    ) ;
} ;

Detached.displayName = 'Detached' ;

export default Detached ;
