'use client' ;

import { useRef , useState } from 'react' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import ConfirmModal      from '../modals/ConfirmModal' ;
import ConfirmTypedModal from '../modals/ConfirmTypedModal' ;
import ModalClickBoundary from '../modals/ModalClickBoundary' ;

import cn from '../../themes/helpers/cn' ;

import RemoveButton from './RemoveButton' ;

/**
 * The i18n path of the default words of {@link module:components/buttons/RemoveAction}.
 *
 * @type {string}
 */
export const REMOVE_ACTION_I18N_PATH = 'components.removeAction' ;

/**
 * A delete button and its confirmation : the button, the dialog, and the busy
 * state while the deletion runs.
 *
 * - With `expected`, the reader types it back before the delete is allowed
 *   ({@link module:components/modals/ConfirmTypedModal}) — for what cannot be
 *   undone and is named (a role, an account). Without it, a plain
 *   {@link module:components/modals/ConfirmModal}.
 * - `onConfirm` does the deletion and may be asynchronous : the button stays
 *   busy until it settles, and a second click does nothing meanwhile.
 * - A click on the button does not reach what holds it (`stopPropagation`,
 *   on by default) : a row that is a link is not followed. Neither does a click
 *   in the dialog — « Cancel », the backdrop —, which renders in a portal.
 *
 * 🚨 **It does not toast.** `onDone( result )` gets what `onConfirm` returned,
 * `onError( error )` what it threw ; the words that follow are the screen's.
 *
 * @module components/buttons/RemoveAction
 *
 * @example
 * ```jsx
 * <RemoveAction
 *     description = { `The book “${ book.title }” will leave the catalogue.` }
 *     expected    = { book.title }
 *     onConfirm   = { () => deleteBook( book.id ) }
 *     onDone      = { result => result.ok ? toast( 'Book deleted.' , SUCCESS ) : toast( 'Not deleted.' , ERROR ) }
 *     title       = "Delete the book?"
 * />
 * ```
 *
 * @param {Object}          props
 * @param {React.ReactNode} [props.agree]          - The agree button of the dialog.
 * @param {string}          [props.className]      - Additional classes on the button.
 * @param {import('../../themes/components/button').ButtonColorValue} [props.color] - The button's colour ; none by default, the icon is tinted with `error`.
 * @param {React.ReactNode} [props.description]    - What the deletion does, as a sentence.
 * @param {boolean}         [props.disabled=false]
 * @param {string}          [props.expected]       - The word to type back ; the typed dialog when given.
 * @param {React.ReactNode} [props.expectedHelper] - Helper under the typed field.
 * @param {React.ReactNode} [props.expectedLabel]  - Label of the typed field.
 * @param {string}          [props.label]          - The word of the button, shown or as its tooltip.
 * @param {Function}        [props.onConfirm]      - The deletion. Its result goes to `onDone`.
 * @param {Function}        [props.onDone]         - `( result ) => void`, once `onConfirm` has settled.
 * @param {Function}        [props.onError]        - `( error ) => void`, when `onConfirm` threw.
 * @param {string}          [props.path='components.removeAction'] - i18n path of the default words.
 * @param {boolean}         [props.showLabel=false] - The button with its word, rather than a round icon.
 * @param {import('../../themes/components/button').ButtonSize} [props.size='sm']
 * @param {boolean}         [props.stopPropagation=true] - Keep the click on the button from what holds it.
 * @param {React.ReactNode} [props.title]          - The title of the dialog.
 * @param {'top'|'right'|'bottom'|'left'} [props.tooltipPosition='left']
 */
const RemoveAction =
({
    agree ,
    className ,
    color = null ,
    description ,
    disabled = false ,
    expected ,
    expectedHelper ,
    expectedLabel ,
    label ,
    onConfirm ,
    onDone ,
    onError ,
    path = REMOVE_ACTION_I18N_PATH ,
    showLabel = false ,
    size = 'sm' ,
    stopPropagation = true ,
    title ,
    tooltipPosition = 'left' ,
}) =>
{
    const words = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const [ busy , setBusy ] = useState( false ) ;

    const running = useRef( false ) ;
    const dialog  = useRef( null ) ;

    const word = label ?? words.label ?? 'Delete' ;

    const handleClick = event =>
    {
        if ( stopPropagation )
        {
            event?.preventDefault?.() ;
            event?.stopPropagation?.() ;
        }

        dialog.current?.showModal?.() ;
    } ;

    const handleAgree = async () =>
    {
        if ( running.current || typeof onConfirm !== 'function' )
        {
            return ;
        }

        running.current = true ;
        setBusy( true ) ;

        let result ;
        let failed = false ;

        try
        {
            result = await onConfirm() ;
        }
        catch ( error )
        {
            failed = true ;
            onError?.( error ) ;
        }
        finally
        {
            running.current = false ;
            setBusy( false ) ;
        }

        if ( !failed )
        {
            onDone?.( result ) ;
        }
    } ;

    const sentence = description ?? words.description ;

    const modal =
    {
        agree   : agree ?? words.agree ?? 'Delete' ,
        busy ,
        onAgree : handleAgree ,
        ref     : dialog ,
        title   : title ?? words.title ?? 'Delete?' ,
    } ;

    return (
        <>
            <RemoveButton
                aria-label      = { word }
                busy            = { busy }
                className       = { cn( color === null && 'text-error/70 hover:text-error' , className ) }
                color           = { color }
                disabled        = { disabled }
                onClick         = { handleClick }
                shape           = { showLabel ? null : 'circle' }
                size            = { size }
                style           = "ghost"
                tooltip         = { showLabel ? undefined : word }
                tooltipPosition = { tooltipPosition }
            >
                { showLabel ? word : undefined }
            </RemoveButton>

            { expected
                ? (
                    <ConfirmTypedModal
                        { ...modal }
                        description    = { sentence }
                        expected       = { expected }
                        expectedHelper = { expectedHelper }
                        expectedLabel  = { expectedLabel }
                    />
                )
                : (
                    <ModalClickBoundary>
                        <ConfirmModal { ...modal } portal>
                            { sentence && <p className="text-sm">{ sentence }</p> }
                        </ConfirmModal>
                    </ModalClickBoundary>
                ) }
        </>
    ) ;
} ;

RemoveAction.displayName = 'RemoveAction' ;

export default RemoveAction ;
