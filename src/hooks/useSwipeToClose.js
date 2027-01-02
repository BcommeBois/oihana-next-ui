'use client' ;

import { useEffect } from 'react' ;

import { useDrag } from '@use-gesture/react' ;

import ignoreDragClick , { getDragDistance } from '../helpers/gestures/ignoreDragClick' ;

import isScrolledDown from '../helpers/gestures/isScrolledDown' ;

/** Travel, in pixels, from which a swipe closes. @type {number} */
export const SWIPE_DISTANCE = 80 ;

/** Velocity that closes before that distance — a flick. @type {number} */
export const SWIPE_VELOCITY = 0.5 ;

/** Travel, in pixels, from which a swipe is followed, whatever the device. @type {number} */
const SWIPE_START = 3 ;

/**
 * Whether a finished drag asks to close. One that is short enough to click what it
 * started on never does, however fast : a press does one thing or the other.
 *
 * @param {Object}   drag - The state `useDrag` gives.
 * @param {Object}   options
 * @param {'down'|'left'} options.direction
 * @param {number}   options.threshold
 * @param {number}   options.velocityThreshold
 * @returns {boolean}
 */
export const isClosingSwipe = ( { direction : heading , event , initial , last , velocity , xy } , { direction , threshold , velocityThreshold } ) =>
{
    const [ rank , sign ] = direction === 'left' ? [ 0 , -1 ] : [ 1 , 1 ] ;

    // From the press, as the click is measured : `movement` leaves out the first pixels.
    const travel = ( xy[ rank ] - initial[ rank ] ) * sign ;

    // The heading is 0 when the finger waits before it lets go. A touch event has no `pointerType`.
    return Boolean( last )
        && heading[ rank ] * sign >= 0
        && travel > getDragDistance( event?.pointerType ?? 'touch' )
        && ( travel >= threshold || Math.abs( velocity[ rank ] ) > velocityThreshold ) ;
} ;

/**
 * Closes a surface swiped away : a sheet pulled down, a drawer pushed left.
 * Its links and buttons answer to the mouse, the finger and the keyboard, and a
 * drag that starts on one of them does not click it. Pulled down over a list that
 * is scrolled, a sheet lets the list go back up.
 *
 * @module hooks/useSwipeToClose
 *
 * @param {React.RefObject<HTMLElement>} ref - The surface.
 * @param {Function} onClose - Called once, when the swipe ends.
 * @param {Object} [options]
 * @param {'down'|'left'} [options.direction='down']
 * @param {number} [options.threshold=80] - Travel, in pixels, from which it closes.
 * @param {number} [options.velocityThreshold=0.5] - Velocity that closes before that distance, once the travel is no longer the one of a click.
 *
 * @example
 * ```jsx
 * const panelRef = useRef( null ) ;
 *
 * useSwipeToClose( panelRef , close ) ;
 * ```
 */
const useSwipeToClose = ( ref , onClose , { direction = 'down' , threshold = SWIPE_DISTANCE , velocityThreshold = SWIPE_VELOCITY } = {} ) =>
{
    useEffect( () => ref.current ? ignoreDragClick( ref.current ) : undefined , [ ref ] ) ;

    useDrag
    (
        ( drag ) =>
        {
            // A list already scrolled goes back up before the surface closes.
            const held = drag.first
                ? direction === 'down' && isScrolledDown( drag.event?.target , ref.current?.closest( 'dialog' ) ?? ref.current )
                : drag.memo ;

            if ( !held && isClosingSwipe( drag , { direction , threshold , velocityThreshold } ) )
            {
                onClose?.() ;
            }

            return held ;
        } ,
        {
            target        : ref ,
            axis          : direction === 'left' ? 'x' : 'y' ,
            preventScroll : false ,
            pointer       : { touch : true , mouse : false } ,
            eventOptions  : { passive : false } ,
            threshold     : SWIPE_START ,
        }
    ) ;
} ;

export default useSwipeToClose ;
