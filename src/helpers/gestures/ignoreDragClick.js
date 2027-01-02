/**
 * Travel, in pixels, past which the press of a mouse is a drag and no longer a click.
 * @type {number}
 */
export const DRAG_DISTANCE = 3 ;

/**
 * The same for a finger, which rolls and slips while it presses, and for a pen : its tip
 * slides on the glass, and a touch event does not tell it from a finger.
 * @type {number}
 */
export const TOUCH_DRAG_DISTANCE = 15 ;

/** @type {Object<string,number>} */
const DISTANCES = { pen : TOUCH_DRAG_DISTANCE , touch : TOUCH_DRAG_DISTANCE } ;

/**
 * Travel, in pixels, up to which a press is still a click.
 *
 * @param {string} [pointerType] - `mouse`, `pen` or `touch`. Any other is read as a mouse.
 * @returns {number}
 *
 * @example
 * ```js
 * getDragDistance( 'touch' ) ; // 15
 * ```
 */
export const getDragDistance = pointerType => DISTANCES[ pointerType ] ?? DRAG_DISTANCE ;

/**
 * Keeps a drag that starts on a link or a button from clicking it : the click
 * that ends the drag is cancelled, and no other.
 *
 * It measures from the press to the click, and the device that presses says how
 * far a click may slip. `filterTaps` of `@use-gesture` follows a single kind of
 * device, and cancels every click of the others.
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

    const onPress = event => { start = { distance : getDragDistance( event.pointerType ) , x : event.clientX , y : event.clientY } ; } ;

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

        if ( Math.abs( event.clientX - from.x ) > from.distance || Math.abs( event.clientY - from.y ) > from.distance )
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
