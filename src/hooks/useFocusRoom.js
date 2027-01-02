'use client' ;

import { useEffect } from 'react' ;

const ROOM = '--focus-room-bottom' ;

/** What is left between the bar and what takes the focus, its outline included. */
const GAP = 8 ;

/**
 * Keeps what takes the focus out from under a bar fixed at the bottom of the page : the browser then
 * scrolls it above the bar. `themes/base.css` reads the room. One bar at a time : the last one counts.
 *
 * @module hooks/useFocusRoom
 *
 * @param {number} height - The height of the bar, in pixels. `0` for none.
 *
 * @example
 * useFocusRoom( fixed ? height : 0 ) ;
 */
const useFocusRoom = ( height ) =>
{
    useEffect( () =>
    {
        if ( !( height > 0 ) )
        {
            return undefined ;
        }

        const { style } = document.documentElement ;

        style.setProperty( ROOM , `${ height + GAP }px` ) ;

        return () => { style.removeProperty( ROOM ) ; } ;
    }
    , [ height ] ) ;
} ;

export default useFocusRoom ;
