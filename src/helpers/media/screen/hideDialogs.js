/**
 * What an element may be shown in, above the page.
 */
const LAYERS = 'dialog, [popover], [role="dialog"]' ;

const UNSEEN = [ { opacity : 0 } , { opacity : 0 } ] ;

/**
 * Takes the dialogs that hold an element out of sight, and gives the function that brings
 * them back.
 *
 * They are only transparent : still open, they keep the focus and what is typed, and no
 * `close` event is sent. An animation does it, so nothing of their own style is touched.
 *
 * @module helpers/media/screen/hideDialogs
 *
 * @param {?Element} element
 * @returns {Function}
 */
const hideDialogs = element =>
{
    const animations = [] ;

    for ( let layer = element?.closest?.( LAYERS ) ; layer ; layer = layer.parentElement?.closest( LAYERS ) )
    {
        for ( const pseudoElement of [ undefined , '::backdrop' ] )
        {
            try
            {
                animations.push( layer.animate( UNSEEN , { duration : 0 , fill : 'forwards' , pseudoElement } ) ) ;
            }
            catch
            {
                // Seen in the picture, rather than out of sight for good.
            }
        }
    }

    return () =>
    {
        for ( const animation of animations.splice( 0 ) )
        {
            animation.cancel() ;
        }
    } ;
} ;

export default hideDialogs ;
