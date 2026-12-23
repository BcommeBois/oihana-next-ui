'use client' ;

import { useCallback , useSyncExternalStore } from 'react' ;

/**
 * The attribute a browser sets on a `<dialog>` while it is open.
 * @type {string}
 */
const OPEN = 'open' ;

const NOTHING = () => {} ;

const getServerSnapshot = () => false ;

/**
 * Whether a `<dialog>` is open, whoever opens or closes it. For what should
 * only exist while it is : a dialog keeps its content mounted once closed.
 *
 * @module hooks/useDialogOpen
 *
 * @param {?HTMLDialogElement} dialog - The node, from a state rather than a ref : it is not there at the first render.
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * const [ dialog , setDialog ] = useState( null ) ;
 *
 * const open = useDialogOpen( dialog ) ;
 *
 * useLayoutEffect( () => setDialog( frame.current.closest( 'dialog' ) ) , [] ) ;
 *
 * return <div ref={ frame }>{ open && <Heavy /> }</div> ;
 * ```
 */
const useDialogOpen = ( dialog = null ) =>
{
    const subscribe = useCallback( listener =>
    {
        if ( !dialog )
        {
            return NOTHING ;
        }

        // `toggle` is not sent by a dialog in every browser, and `close` says only half of it.
        const observer = new MutationObserver( listener ) ;

        observer.observe( dialog , { attributeFilter : [ OPEN ] } ) ;

        return () => observer.disconnect() ;
    }
    , [ dialog ] ) ;

    return useSyncExternalStore( subscribe , () => dialog?.open ?? false , getServerSnapshot ) ;
} ;

export default useDialogOpen ;
