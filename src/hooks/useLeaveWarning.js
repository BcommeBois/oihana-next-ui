'use client' ;

import { useEffect } from 'react' ;

/**
 * Asks before the page is left — reloaded, closed, or changed for another site —
 * while something would be lost. The browser writes the question, in its own words.
 *
 * ⚠️ **A move inside the application is not a leaving** : a `next/link`, or the Back
 * button between two of its pages, asks nothing. And a phone may leave without
 * asking : iOS does so most of the time. What must not be lost is saved, not guarded.
 *
 * The browser asks only a reader who has touched the page.
 *
 * @module hooks/useLeaveWarning
 *
 * @param {boolean} [active=false] - Something would be lost. Off, nothing is asked.
 *
 * @example
 * ```jsx
 * useLeaveWarning( queue.busy ) ;
 * ```
 */
const useLeaveWarning = ( active = false ) =>
{
    useEffect( () =>
    {
        if ( !active )
        {
            return undefined ;
        }

        const ask = event => event.preventDefault() ;

        globalThis.addEventListener( 'beforeunload' , ask ) ;

        return () => globalThis.removeEventListener( 'beforeunload' , ask ) ;
    }
    , [ active ] ) ;
} ;

export default useLeaveWarning ;
