/**
 * Puts a text in a field where the caret is, in place of what is selected, as if it had been
 * typed : `onChange` is called, and Ctrl+Z takes it out.
 *
 * Nothing happens in a field that is disabled or read only. A `maxLength` cuts the text.
 *
 * @module helpers/inputs/insertText
 *
 * @param {?HTMLInputElement|HTMLTextAreaElement} field - A `TextArea` gives it with its `ref`.
 * @param {string} text - An empty one takes the selection out.
 * @param {Object} [options]
 * @param {string|[number,number]} [options.select] - The part of the text left selected, for the reader to write over : its words, or its start and its end. Without it, the caret goes after the text.
 *
 * @returns {boolean} Whether the text went in.
 *
 * @example
 * ```jsx
 * const field = useRef( null ) ;
 *
 * <button onClick={ () => insertText( field.current , '#### Title\n' , { select : 'Title' } ) } type="button">Step</button>
 * <TextArea ref={ field } />
 * ```
 */

const rangeOf = ( text , select ) =>
{
    const [ from , to ] = Array.isArray( select ) ? select : [ text.indexOf( select ) , text.indexOf( select ) + select.length ] ;

    return from < 0 ? [ text.length , text.length ] : [ Math.min( from , text.length ) , Math.min( to , text.length ) ] ;
} ;

/** Whether what is typed goes in this field. */
export const isFocused = field => ( field.getRootNode?.() ?? document ).activeElement === field ;

const insertText = ( field , text , { select } = {} ) =>
{
    if ( !field || field.readOnly || field.matches( ':disabled' ) )
    {
        return false ;
    }

    const { maxLength , value } = field ;

    const start = field.selectionStart ?? value.length ;
    const end   = field.selectionEnd   ?? value.length ;

    // A field counts one character for a line break, whatever the text has.
    let inserted = String( text ?? '' ).replace( /\r\n?/g , '\n' ) ;

    if ( maxLength >= 0 )
    {
        inserted = inserted.slice( 0 , Math.max( 0 , maxLength - value.length + end - start ) ) ;
    }

    if ( inserted === '' && start === end )
    {
        return false ;
    }

    if ( !isFocused( field ) )
    {
        field.focus( { preventScroll : true } ) ;
    }

    // Deprecated, and still the only way to keep Ctrl+Z. It writes where the focus is : a hidden field does not take it.
    if ( !isFocused( field ) || !document.execCommand?.( inserted ? 'insertText' : 'delete' , false , inserted ) )
    {
        field.setRangeText( inserted , start , end , 'end' ) ;
        field.dispatchEvent( new InputEvent( 'input' , { bubbles : true , data : inserted , inputType : 'insertText' } ) ) ;
    }

    if ( field.selectionStart !== null )
    {
        const [ from , to ] = select ? rangeOf( inserted , select ) : [ inserted.length , inserted.length ] ;

        field.setSelectionRange( start + from , start + to ) ;
    }

    return true ;
} ;

export default insertText ;
