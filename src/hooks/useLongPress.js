'use client' ;

import { useEffect , useRef } from 'react' ;

/**
 * The pointers a long press answers by default : a finger and a pen, which
 * cannot hover nor right-click.
 * @type {string[]}
 */
const TOUCH = Object.freeze( [ 'touch' , 'pen' ] ) ;

/**
 * A finger that stays on an element : what selects a photo in an album on a
 * phone, where there is no hover, no right click and no Shift key.
 *
 * Spread what it returns on the element :
 *
 * - **It waits `delay`** (450 ms) with the finger still. The pointer leaving
 *   `tolerance` pixels cancels it : the finger meant to scroll, and scrolling
 *   always wins — the browser taking the gesture for a scroll also cancels it
 *   (`pointercancel`).
 * - **The click that follows is swallowed.** A browser may fire `click` when
 *   the finger lifts : the element would otherwise open what a tap opens, on
 *   top of what the long press did. It is caught in the capture phase, on the
 *   element itself, before its own `onClick`.
 * - **The system's menu stays shut** while a press is under way or has just
 *   fired (`contextmenu` prevented) : Android opens it on a long press. On
 *   iOS, the menu of an image or a link is the « callout », which only CSS
 *   stops — give the element `[-webkit-touch-callout:none]`, and `select-none`
 *   so that no word gets selected.
 * - **`vibrate`**, off by default : a short buzz when the press fires, where
 *   the device allows it.
 *
 * Only `pointerTypes` are heard — a finger and a pen by default : a mouse has
 * its right click and its modifier keys. `disabled` turns it off.
 *
 * ⚠️ An element that is `draggable` gets the browser's own drag on a long press
 * on some touch browsers : keep `draggable` for a fine pointer only when both
 * live on the same element.
 *
 * @module hooks/useLongPress
 *
 * @param {Function} onLongPress - `( event : PointerEvent ) => void`, once the press has lasted.
 * @param {Object}   [options]
 * @param {number}   [options.delay=450]          - Milliseconds the pointer stays down.
 * @param {boolean}  [options.disabled=false]     - Hear nothing.
 * @param {string[]} [options.pointerTypes]       - The pointers heard : `[ 'touch' , 'pen' ]` by default ; add `'mouse'` to hear a mouse too.
 * @param {number}   [options.tolerance=8]        - Pixels the pointer may travel before the press is cancelled.
 * @param {boolean|number} [options.vibrate=false] - Buzz when it fires : `true` for 10 ms, or a duration.
 *
 * @returns {{
 *   onClickCapture  : Function ,
 *   onContextMenu   : Function ,
 *   onPointerCancel : Function ,
 *   onPointerDown   : Function ,
 *   onPointerLeave  : Function ,
 *   onPointerMove   : Function ,
 *   onPointerUp     : Function ,
 * }} The handlers to spread on the element.
 *
 * @example
 * ```jsx
 * const press = useLongPress( () => selection.toggle( photo.id ) ) ;
 *
 * <button className="select-none [-webkit-touch-callout:none]" onClick={ open } { ...press }>…</button>
 * ```
 */
const useLongPress = ( onLongPress , { delay = 450 , disabled = false , pointerTypes = TOUCH , tolerance = 8 , vibrate = false } = {} ) =>
{
    const latest = useRef( onLongPress ) ;
    const timer  = useRef( null ) ;
    const start  = useRef( null ) ;
    const fired  = useRef( false ) ;

    useEffect( () =>
    {
        latest.current = onLongPress ;
    } ) ;

    useEffect( () => () => clearTimeout( timer.current ) , [] ) ;

    const cancel = () =>
    {
        clearTimeout( timer.current ) ;
        timer.current = null ;
        start.current = null ;
    } ;

    const onPointerDown = event =>
    {
        fired.current = false ;

        if ( disabled || !pointerTypes.includes( event.pointerType ) || ( event.pointerType === 'mouse' && event.button !== 0 ) )
        {
            return ;
        }

        cancel() ;

        start.current = { x : event.clientX , y : event.clientY } ;

        timer.current = setTimeout( () =>
        {
            timer.current = null ;
            start.current = null ;
            fired.current = true ;

            if ( vibrate && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' )
            {
                navigator.vibrate( vibrate === true ? 10 : vibrate ) ;
            }

            latest.current?.( event ) ;
        }
        , delay ) ;
    } ;

    const onPointerMove = event =>
    {
        if ( !start.current )
        {
            return ;
        }

        const dx = event.clientX - start.current.x ;
        const dy = event.clientY - start.current.y ;

        if ( ( dx * dx ) + ( dy * dy ) > tolerance * tolerance )
        {
            cancel() ;
        }
    } ;

    const onClickCapture = event =>
    {
        if ( !fired.current )
        {
            return ;
        }

        fired.current = false ;

        event.preventDefault() ;
        event.stopPropagation() ;
    } ;

    const onContextMenu = event =>
    {
        if ( timer.current || fired.current )
        {
            event.preventDefault() ;
        }
    } ;

    return {
        onClickCapture ,
        onContextMenu ,
        onPointerCancel : cancel ,
        onPointerDown ,
        onPointerLeave  : cancel ,
        onPointerMove ,
        onPointerUp     : cancel ,
    } ;
} ;

export default useLongPress ;
