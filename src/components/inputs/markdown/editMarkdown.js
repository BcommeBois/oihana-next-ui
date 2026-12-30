import insertText from '../../../helpers/inputs/insertText' ;

import markdownEdit , { MARKDOWN_ACTIONS } from '../../../helpers/markdown/markdownEdit' ;

/**
 * The actions that have a key, with Ctrl, or ⌘ on a Mac.
 * @type {Readonly<Object<string, string>>}
 */
export const MARKDOWN_KEYS = Object.freeze( { b : MARKDOWN_ACTIONS.BOLD , i : MARKDOWN_ACTIONS.ITALIC , k : MARKDOWN_ACTIONS.LINK } ) ;

/** Writes a change in a field, or nothing when it does not fit : cut, it would take away words of the reader. */
export const applyEdit = ( field , edit ) =>
{
    if ( !edit || field.readOnly || field.matches( ':disabled' ) )
    {
        return false ;
    }

    const { maxLength , value } = field ;

    if ( maxLength >= 0 && value.length - edit.end + edit.start + edit.text.length > maxLength )
    {
        return false ;
    }

    field.setSelectionRange( edit.start , edit.end ) ;

    return insertText( field , edit.text , { select : edit.select } ) ;
} ;

/**
 * Runs an action of a Markdown editor on what is selected in a field.
 *
 * @module components/inputs/markdown/editMarkdown
 *
 * @param {?HTMLTextAreaElement} field
 * @param {string} action - One of `MARKDOWN_ACTIONS`.
 * @param {string} [placeholder] - Written when nothing is selected.
 * @returns {boolean}
 */
const editMarkdown = ( field , action , placeholder ) =>
{
    if ( !field )
    {
        return false ;
    }

    const { selectionEnd : end , selectionStart : start , value } = field ;

    return applyEdit( field , markdownEdit( action , { end , start , value } , { placeholder } ) ) ;
} ;

export default editMarkdown ;
