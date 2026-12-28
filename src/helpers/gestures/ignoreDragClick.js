/**
 * Travel, in pixels, past which a press is a drag and no longer a click.
 * @type {number}
 */
export const DRAG_DISTANCE = 3 ;

/**
 * Keeps a drag that starts on a link or a button from clicking it : the click
 * that ends the drag is cancelled, and no other.
 *
 * It measures from the press to the click, so a mouse, a pen and a finger are
 * read alike. `filterTaps` of `@use-gesture` follows a single kind of device,
 * and cancels every click of the others.
 *
 * @module helpers/gestures/ignoreDragClick
 *
 * @param {EventTarget} node
 * @returns {Function} Stops listening.
 *
 * @example
 * ```js
 * useEffect( () => ignoreDragClick( panelRef.current ) , [] ) ;
 * ```
 */
const ignoreDragClick = ( node ) =>
{
    let start = null ;

    const onPress = event => { start = { x : event.clientX , y : event.clientY } ; } ;

    const onClick = event =>
    {
        const from = start ;

        // A label clicks its field in turn : that second click has no press of its own.
        start = null ;

        // `detail` is 0 for the keyboard.
        if ( !from || !( event.detail > 0 ) )
        {
            return ;
        }

        if ( Math.abs( event.clientX - from.x ) > DRAG_DISTANCE || Math.abs( event.clientY - from.y ) > DRAG_DISTANCE )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
        }
    } ;

    node.addEventListener( 'pointerdown' , onPress , true ) ;
    node.addEventListener( 'click'       , onClick , true ) ;

    return () =>
    {
        node.removeEventListener( 'pointerdown' , onPress , true ) ;
        node.removeEventListener( 'click'       , onClick , true ) ;
    } ;
} ;

export default ignoreDragClick ;
