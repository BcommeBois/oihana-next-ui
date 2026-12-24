/**
 * Where a portal puts its content : in the element in full screen, which covers the rest of
 * the page, or in the body.
 *
 * An element in full screen **inside the content itself**, a video in a dialog, moves nothing :
 * the content would be put in a part of itself, out of the page.
 *
 * @module helpers/fullscreen/getPortalContainer
 *
 * @param {?Element} fullscreen - The element in full screen.
 * @param {?Element} content - What the portal shows, once it is there.
 * @param {Element} body
 * @returns {Element}
 *
 * @example
 * ```js
 * getPortalContainer( document.fullscreenElement , dialog , document.body ) ;
 * ```
 */
const getPortalContainer = ( fullscreen , content , body ) =>
{
    if ( !fullscreen )
    {
        return body ;
    }

    return content?.contains( fullscreen ) ? content.parentNode ?? body : fullscreen ;
} ;

export default getPortalContainer ;
