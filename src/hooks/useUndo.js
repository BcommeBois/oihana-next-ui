'use client' ;

import useI18n   from '../contexts/locale/useI18n' ;
import NO_LOCALE from '../contexts/locale/noLocale' ;
import useToast  from '../contexts/toasts/useToast' ;

/**
 * Says what was just done, with the way to take it back : a toast with an
 * « Undo » button, and ⌘Z on a Mac or Ctrl+Z elsewhere while it shows.
 *
 * Do the thing at once, then offer to undo it. For what cannot be taken back, ask
 * before instead ({@link module:components/modals/ConfirmModal}).
 *
 * The shortcut undoes the last message first, then the one before, as long as they
 * show. In a text field it stays the one of the field. The toasts belong to the
 * provider, above the pages : a message goes on when the page changes, so `onUndo`
 * must not count on the page it came from.
 *
 * @module hooks/useUndo
 *
 * @param {Object} [options]
 * @param {string} [options.path='components.toast'] - i18n path the `undo` label is read from ; in English otherwise.
 * @returns {(message: React.ReactNode, onUndo: Function, options?: Object) => void} The options are those of a toast ({@link module:contexts/toasts/useToast}), and its `level`.
 *
 * @throws {Error} If used outside ToastProvider.
 *
 * @example
 * ```jsx
 * const undoable = useUndo() ;
 *
 * const remove = item =>
 * {
 *     setItems( before => before.filter( ( { id } ) => id !== item.id ) ) ;
 *     undoable( `${ item.name } removed` , () => setItems( before => [ ...before , item ] ) ) ;
 * } ;
 * ```
 */
const useUndo = ( { path = 'components.toast' } = {} ) =>
{
    const { undo : label = 'Undo' } = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { toast } = useToast() ;

    return ( message , onUndo , { level = null , ...options } = {} ) =>
    {
        toast( message , level , { ...options , action : { label , onAction : onUndo , undo : true } } ) ;
    } ;
} ;

export default useUndo ;
