'use client' ;

import { MdCheck , MdContentCopy , MdErrorOutline } from 'react-icons/md' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import useClipboard , { ERROR as COPY_ERROR , SUCCESS as COPY_SUCCESS } from '../../hooks/useClipboard' ;

import Button from '../Button' ;

import Input from './Input' ;

/**
 * The i18n path of the default words of {@link module:components/inputs/InputCopy}.
 *
 * @type {string}
 */
export const INPUT_COPY_I18N_PATH = 'components.buttons.copy' ;

/**
 * A read-only field and the button that copies it — a link to share, a public
 * address, a key to keep.
 *
 * - The button reads « Copy » with its icon, or shows the icon alone with a
 *   tooltip (`showLabel={ false }`).
 * - After a copy its icon turns to ✓ (✗ when the write failed) for the time
 *   {@link module:hooks/useClipboard} keeps the outcome, then comes back.
 * - Focusing the field selects its whole text, for a copy by hand.
 * - The button is disabled while there is nothing to copy.
 *
 * 🚨 **It does not toast.** It calls `onCopy` / `onCopyError` and leaves the
 * words to the screen, as {@link module:components/CopyBadge} does.
 *
 * Every other prop goes to {@link module:components/inputs/Input} : `label`,
 * `helper`, `size`…
 *
 * @module components/inputs/InputCopy
 *
 * @example
 * ```jsx
 * <InputCopy
 *     label       = "Share link"
 *     onCopy      = { () => toast( 'Link copied.' , SUCCESS ) }
 *     onCopyError = { () => toast( 'The link could not be copied.' , ERROR ) }
 *     value       = { link.url }
 * />
 *
 * <InputCopy label="Client ID" showLabel={ false } value={ clientId } />
 * ```
 *
 * @param {Object}   props
 * @param {import('../../themes/components/button').ButtonColorValue} [props.buttonColor='primary'] - The colour of the button.
 * @param {import('../../themes/components/button').ButtonStyle}      [props.buttonStyle]            - Its style variant (`soft`…).
 * @param {Function} [props.onCopy]       - Called with the value once it is on the clipboard.
 * @param {Function} [props.onCopyError]  - Called with the error and the value when the write failed.
 * @param {Function} [props.onFocus]      - Called after the text is selected.
 * @param {string}   [props.path='components.buttons.copy'] - i18n path holding `title` (the button's word) and `copied`.
 * @param {boolean}  [props.showLabel=true] - `false` for the icon alone, with a tooltip.
 * @param {string|number} [props.value]   - What is shown, and what is copied.
 */
const InputCopy =
({
    buttonColor = 'primary' ,
    buttonStyle ,
    onCopy ,
    onCopyError ,
    onFocus ,
    path = INPUT_COPY_I18N_PATH ,
    showLabel = true ,
    value ,
    ...rest
}) =>
{
    const { copied = 'Copied' , title = 'Copy' } = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const [ state , copy ] = useClipboard( { onError : onCopyError , onSuccess : onCopy } ) ;

    const text = value === null || value === undefined ? '' : String( value ) ;

    const icon = state === COPY_SUCCESS
        ? MdCheck
        : state === COPY_ERROR
            ? MdErrorOutline
            : MdContentCopy ;

    const word = state === COPY_SUCCESS ? copied : title ;

    const handleFocus = event =>
    {
        event?.target?.select?.() ;
        onFocus?.( event ) ;
    } ;

    return (
        <Input
            { ...rest }
            actions  =
            {
                <Button
                    color    = { buttonColor }
                    disabled = { text === '' }
                    icon     = { icon }
                    onClick  = { () => copy( text ) }
                    style    = { buttonStyle }
                    title    = { showLabel ? undefined : word }
                    tooltip  = { showLabel ? undefined : word }
                    type     = "button"
                >
                    { showLabel ? title : undefined }
                </Button>
            }
            onFocus  = { handleFocus }
            readOnly
            value    = { text }
        />
    ) ;
} ;

InputCopy.displayName = 'InputCopy' ;

export default InputCopy ;
