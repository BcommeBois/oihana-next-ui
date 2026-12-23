import isEditableTarget from './isEditableTarget' ;

/**
 * A step of an arrow, in pixels.
 * @type {number}
 */
const LINE = 40 ;

/**
 * The share of what is seen that a page goes by : the last lines are still there.
 * @type {number}
 */
const PAGE = 0.9 ;

/**
 * Where each key goes.
 * @type {Readonly<Object<string, function(HTMLElement): number>>}
 */
const TOPS = Object.freeze(
{
    ArrowDown : ( { scrollTop } ) => scrollTop + LINE ,
    ArrowUp   : ( { scrollTop } ) => scrollTop - LINE ,
    End       : ( { scrollHeight } ) => scrollHeight ,
    Home      : () => 0 ,
    PageDown  : ( { clientHeight , scrollTop } ) => scrollTop + clientHeight * PAGE ,
    PageUp    : ( { clientHeight , scrollTop } ) => scrollTop - clientHeight * PAGE ,
} ) ;

/**
 * Scrolls a part of the page with the keys that scroll a page, wherever the
 * focus is : ↑ and ↓, Page Up and Page Down, Home and End.
 *
 * @module helpers/keyboard/scrollWithKey
 *
 * @param {KeyboardEvent} event
 * @param {?HTMLElement} node - What scrolls.
 * @returns {boolean} Whether the key was for it.
 *
 * @example
 * ```jsx
 * <div onKeyDown={ event => scrollWithKey( event , list.current ) } tabIndex={ 0 }>…</div>
 * ```
 */
const scrollWithKey = ( event , node ) =>
{
    const { altKey , ctrlKey , defaultPrevented , key , metaKey , target } = event ;

    if ( !node || defaultPrevented || altKey || ctrlKey || metaKey || isEditableTarget( target ) || !Object.hasOwn( TOPS , key ) )
    {
        return false ;
    }

    event.preventDefault() ;
    node.scrollTo( { top : TOPS[ key ]( node ) } ) ;

    return true ;
} ;

export default scrollWithKey ;
