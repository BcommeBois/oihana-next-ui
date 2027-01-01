import isEditableTarget from './isEditableTarget' ;

/**
 * What each key does to the size of a text.
 * @type {Readonly<Object<string, function(Object): void>>}
 */
const RUN = Object.freeze(
{
    '+' : ( { enlarge } ) => enlarge() ,
    '-' : ( { reduce } ) => reduce() ,
    '0' : ( { reset } ) => reset() ,
    '=' : ( { enlarge } ) => enlarge() ,
} ) ;

/**
 * Answers a key pressed in a text whose size can change : + and − , and 0 for the normal size.
 * With Ctrl or ⌘, they stay those of the browser.
 *
 * @module helpers/keyboard/handleTextSizeKey
 *
 * @param {KeyboardEvent} event
 * @param {?{ enlarge : () => void , reduce : () => void , reset : () => void }} display - `null` when its size does not change.
 * @returns {boolean} Whether the key was for it.
 *
 * @example
 * ```jsx
 * <div onKeyDown={ event => handleTextSizeKey( event , display ) } tabIndex={ 0 }>…</div>
 * ```
 */
const handleTextSizeKey = ( event , display ) =>
{
    const { altKey , ctrlKey , defaultPrevented , key , metaKey , target } = event ;

    if ( !display || defaultPrevented || altKey || ctrlKey || metaKey || isEditableTarget( target ) || !Object.hasOwn( RUN , key ) )
    {
        return false ;
    }

    event.preventDefault() ;
    RUN[ key ]( display ) ;

    return true ;
} ;

export default handleTextSizeKey ;
