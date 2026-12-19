/**
 * The main button of a mouse — the left one for most hands.
 *
 * @type {number}
 */
const MAIN_BUTTON = 0 ;

/**
 * Whether a click belongs to the browser rather than to the page : a key held
 * (Cmd, Ctrl, Shift, Alt) or another button than the main one. Cmd + click
 * opens a link in a new tab, Shift + click in a new window, a middle click in
 * a background tab — a link handled by the page must let these through.
 *
 * Reads an event of React as well as one of the browser.
 *
 * @module helpers/events/isModifiedClick
 *
 * @param {?MouseEvent|React.MouseEvent} event
 * @returns {boolean} `false` without an event.
 *
 * @example
 * ```jsx
 * import isModifiedClick from 'oihana-next-ui/helpers/events/isModifiedClick' ;
 *
 * const onClick = event =>
 * {
 *     if ( isModifiedClick( event ) )
 *     {
 *         return ; // the browser opens the link its own way
 *     }
 *
 *     event.preventDefault() ;
 *     navigate( href ) ;
 * } ;
 *
 * <a href={ href } onClick={ onClick }>Next year</a>
 * ```
 */
const isModifiedClick = event =>
{
    if ( !event )
    {
        return false ;
    }

    const button = event.button ?? MAIN_BUTTON ;

    return Boolean( event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ) || button !== MAIN_BUTTON ;
} ;

export default isModifiedClick ;
