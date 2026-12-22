/**
 * The types of `<input>` where `Enter` acts on the control itself, or means nothing.
 * @type {Set<string>}
 */
const CONTROLS = new Set( [ 'button' , 'checkbox' , 'color' , 'file' , 'image' , 'radio' , 'range' , 'reset' , 'submit' ] ) ;

/**
 * Whether a key press asks to submit the fields around it : `Enter` alone, in a
 * one-line field — what a browser does in a `<form>`, for fields that sit in none.
 *
 * Left out : a text area (`Enter` is a new line), a button or a box, a key that
 * ends the composition of a character, an `Enter` a field has already taken
 * (`preventDefault` : a search, a list of suggestions), and the fields of
 * another dialog opened over this one.
 *
 * @module helpers/events/isSubmitKey
 *
 * @param {React.KeyboardEvent} event - The event, on the element that holds the fields.
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * <div onKeyDown={ event => { if ( isSubmitKey( event ) ) { save() ; } } }>
 *     <Input … />
 * </div>
 * ```
 */
const isSubmitKey = event =>
{
    if ( event?.key !== 'Enter' || event.defaultPrevented || event.nativeEvent?.isComposing )
    {
        return false ;
    }

    if ( event.altKey || event.ctrlKey || event.metaKey || event.shiftKey )
    {
        return false ;
    }

    const { currentTarget , target } = event ;

    if ( target?.tagName !== 'INPUT' || CONTROLS.has( target.type ) )
    {
        return false ;
    }

    return target.closest?.( 'dialog' ) === currentTarget?.closest?.( 'dialog' ) ;
} ;

export default isSubmitKey ;
