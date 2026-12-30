'use client' ;

/**
 * I18nTextArea — single TextArea for a multi-language text field.
 *
 * The form field stores its value as a `{ [lang]: string }` map (e.g.
 * `{ fr: '...' , en: '...' }`). The component exposes a `FlagMenu`
 * above a single `TextArea` ; clicking a flag swaps the textarea
 * content to the corresponding language. Languages with non-empty
 * content carry a small dot indicator on their flag, so the user
 * sees at a glance which translations are filled and which are not.
 *
 * The textarea is **a single field for dirty-detection purposes** :
 * the parent form receives one value object via `onChange` and treats
 * it as a whole. Filling `fr` and clearing `en` both produce a single
 * dirty signal.
 *
 * Defaults to the languages exposed by the `useLang` context (the
 * project default is `['fr', 'en']` from `src/@configs/languages.js`)
 * and to the user's current UI language. Both can be overridden via
 * `languages` and `defaultLang` props.
 *
 * Forwards every other prop to oihana-next-ui's `TextArea` (label,
 * helper, error, autosize, minRows, maxRows, placeholder, disabled,
 * required, …).
 *
 * @example
 * ```jsx
 * const [ description , setDescription ] = useState( { fr : '' , en : '' } ) ;
 *
 * <I18nTextArea
 *     label    = "Description"
 *     helper   = "Décrivez votre service"
 *     value    = { description }
 *     onChange = { setDescription }
 *     autosize
 *     minRows  = { 2 }
 *     maxRows  = { 5 }
 * />
 * ```
 */

import { useId } from 'react' ;

import FieldTitle from '../labels/FieldTitle' ;

import FlagMenu from '../menus/FlagMenu' ;
import TextArea from '../inputs/TextArea' ;

import useI18nField from '../../hooks/useI18nField' ;

/**
 * @typedef {Object<string,string>} I18nValue
 */

/**
 * @param {Object}        props
 * @param {I18nValue}     [props.value]               - Map of `{ lang: text }`.
 * @param {Function}      [props.onChange]            - `(I18nValue) => void`.
 * @param {string}        [props.label]               - Field label, rendered above the flag menu (so the user reads « Description » → flags → textarea).
 * @param {string[]}      [props.languages]           - Override the lang list (defaults to `useLang().languages`).
 * @param {string}        [props.defaultLang]         - Initial active language (defaults to `useLang().lang`, then the first available).
 * @param {boolean}       [props.disabled=false]
 * @param {string}        [props.flagMenuClassName]   - Extra classes for the FlagMenu container.
 * @param {Object}        [props.textAreaProps]       - Extra props forwarded to the `TextArea`. `onChange` is
 *        applied after this spread and cannot be replaced — it is what writes the active language.
 *
 * Other props are forwarded to oihana-next-ui's `TextArea`.
 */
const I18nTextArea =
({
    value = {} ,
    onChange ,
    label ,
    languages : languagesFromProps ,
    defaultLang ,
    disabled = false ,
    flagMenuClassName ,
    id ,
    ...textAreaProps
}) =>
{
    const ownId   = useId() ;
    const fieldId = id || ownId ;

    const {
        languages ,
        activeLang ,
        setActiveLang ,
        indicators ,
        currentValue ,
        handleValueChange
    } = useI18nField( { value , onChange , languages : languagesFromProps , defaultLang } ) ;

    return (
        <div className="flex flex-col gap-1.5">

            { label && (
                <FieldTitle className="px-0 py-1 text-sm font-medium" htmlFor={ fieldId }>
                    { label }
                </FieldTitle>
            ) }

            <FlagMenu
                className   = { flagMenuClassName }
                disabled    = { disabled }
                indicators  = { indicators }
                lang        = { activeLang }
                languages   = { languages }
                onChange    = { setActiveLang }
                showLabel   = { false }
            />

            <TextArea
                disabled = { disabled }
                id       = { fieldId }
                value    = { currentValue }
                { ...textAreaProps }
                onChange = { handleValueChange }
            />

        </div>
    ) ;
} ;

I18nTextArea.displayName = 'I18nTextArea' ;

export default I18nTextArea ;
