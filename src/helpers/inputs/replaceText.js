/**
 * Replaces a text of a field by another, wherever the caret is : the reader goes on typing where
 * they were. `onChange` is called. Ctrl+Z takes it back when the field has the focus.
 *
 * @module helpers/inputs/replaceText
 *
 * @param {?HTMLInputElement|HTMLTextAreaElement} field
 * @param {string} from - The text looked for : its first place is replaced.
 * @param {string} to
 *
 * @returns {boolean} Whether it was there. A `maxLength` is not looked at : see first that `to` fits.
 *
 * @example
 * ```js
 * replaceText( field , 'Sending…' , '![A photo](/a.jpg)' ) ;
 * ```
 */

import insertText , { isFocused } from './insertText' ;

const replaceText = ( field , from , to ) =>
{
    const at = from ? field?.value.indexOf( from ) ?? -1 : -1 ;

    if ( at < 0 )
    {
        return false ;
    }

    const { scrollTop , selectionDirection , selectionEnd , selectionStart } = field ;

    const last = at + from.length ;

    // Before the text, a place stays ; after it, it follows ; inside, it goes to its end.
    const follow = place => place <= at ? place : Math.max( place , last ) + to.length - from.length ;

    if ( isFocused( field ) && !field.readOnly && !field.matches( ':disabled' ) )
    {
        field.setSelectionRange( at , last ) ;
        insertText( field , to ) ;
    }
    else
    {
        field.setRangeText( to , at , last ) ;
        field.dispatchEvent( new InputEvent( 'input' , { bubbles : true , data : to , inputType : 'insertReplacementText' } ) ) ;
    }

    field.setSelectionRange( follow( selectionStart ) , follow( selectionEnd ) , selectionDirection ) ;

    // Written far from the caret, it would take the reader there.
    field.scrollTop = scrollTop ;

    return true ;
} ;

export default replaceText ;
