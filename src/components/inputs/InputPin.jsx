'use client' ;

import { useEffect , useId , useRef , useState } from 'react'

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn'

import { FIELD_ERROR_CLASS , FIELD_HELPER_CLASS } from '../../themes/components/fieldMessage'

const LETTERS = [ ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' ] ;

const takesLetters = pattern => LETTERS.some( letter => new RegExp( pattern ).test( letter ) ) ;

const toBoxes = ( value , length ) => Array.from( { length } , ( _ , index ) => String( value ?? '' )[ index ] ?? '' ) ;

/**
 * InputPin component - Multi-field input for PIN/OTP codes.
 *
 * A whole code goes in the boxes at once, pasted or filled in by the phone that received it.
 * The characters `pattern` refuses are left out : `123-456` is read `123456`.
 *
 * @param {Object} props
 * @param {number} [props.length=6] - Number of input fields
 * @param {string} [props.type='text'] - Input type: 'text', 'number', or 'password'
 * @param {Function} [props.onChange] - Callback when value changes (receives complete value)
 * @param {Function} [props.onComplete] - Callback when all fields are filled
 * @param {string} [props.defaultValue=''] - Default value
 * @param {string} [props.value] - Controlled value
 * @param {boolean} [props.disabled=false] - Disable all inputs
 * @param {boolean} [props.autoFocus=false] - Auto-focus first field on mount
 * @param {string} [props.align='center'] - Alignment: 'start', 'center', 'end', 'stretch'
 * @param {string} [props.className] - Container class name
 * @param {string} [props.inputClassName] - Individual input class name
 * @param {string} [props.inputMode] - Keyboard of a phone. By default, digits, unless `pattern` takes letters ; a `password` without a `pattern` takes them.
 * @param {string} [props.label] - Label text above inputs
 * @param {string} [props.aria-label] - Name of the group of boxes, without a `label` nor a `legend`.
 * @param {string} [props.id] - Id of the first box.
 * @param {string} [props.legend] - Legend text (for fieldset)
 * @param {boolean} [props.useFieldset=false] - Use fieldset wrapper
 * @param {string} [props.error] - Error message
 * @param {string} [props.helper] - Helper text
 * @param {string} [props.pattern='[0-9A-Za-z]'] - Regex pattern of one character (e.g., '[0-9]' for digits only)
 * @param {string} [props.path='components.input.pin'] - i18n path the names of the boxes are read from ; in English otherwise.
 * @param {Object} props.rest - Other props
 *
 * @example
 * // 6-digit OTP centered
 * <InputPin length={6} type="number" align="center" />
 *
 * @example
 * // 4-digit PIN aligned to start
 * <InputPin length={4} type="password" pattern="[0-9]" align="start" />
 */
const InputPin =
({
    length = 6 ,
    type = 'text' ,

    onChange ,
    onComplete ,
    defaultValue = '' ,
    value: controlledValue ,

    align = 'center' ,
    'aria-label' : ariaLabel ,
    autoFocus = false ,
    className ,
    disabled = false ,
    error ,
    helper ,
    id ,
    inputClassName ,
    inputMode ,
    label ,
    path = 'components.input.pin' ,
    pattern ,
    legend ,
    useFieldset = false ,

    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const fallbackId = useId() ;
    const firstId    = id ?? fallbackId ;
    const labelId    = `${ firstId }-label` ;
    const messageId  = `${ firstId }-message` ;

    const accepted = pattern ?? '[0-9A-Za-z]' ;

    // Without a `pattern`, only a password is expected to hold letters.
    const letters = type !== 'number' && ( pattern ? takesLetters( pattern ) : type === 'password' ) ;

    const [ values, setValues ] = useState( () => toBoxes( controlledValue || defaultValue , length ) ) ;

    const inputsRef = useRef( [] ) ;

    // Synchronize if the controlled value change (ex: form reset)
    useEffect( () =>
    {
        if ( controlledValue !== undefined )
        {
            setValues( toBoxes( controlledValue , length ) ) ;
        }
    }
    , [ controlledValue, length ]) ;

    const triggerChange = newValues =>
    {
        const completeValue = newValues.join( '' ) ;

        onChange?.( completeValue ) ;

        if ( completeValue.length === length )
        {
            onComplete?.( completeValue ) ;
        }
    } ;

    const keepAccepted = text => [ ...text ].filter( char => new RegExp( accepted ).test( char ) ) ;

    /** Writes the characters from the box `index`, then goes to the one after them. */
    const fill = ( chars , index , boxes ) =>
    {
        const newValues = [ ...boxes ] ;

        chars.slice( 0 , length - index ).forEach( ( char , rank ) => { newValues[ index + rank ] = char ; } ) ;

        setValues( newValues ) ;
        triggerChange( newValues ) ;

        inputsRef.current[ Math.min( index + chars.length , length - 1 ) ]?.focus() ;
    } ;

    const handleChange = ( index, newValue ) =>
    {
        if ( disabled )
        {
            return ;
        }

        if ( !newValue )
        {
            const newValues = values.map( ( value , rank ) => rank === index ? '' : value ) ;

            setValues( newValues ) ;
            triggerChange( newValues ) ;
            return ;
        }

        const previous = values[ index ] ;

        // One character typed beside the one of the box takes its place.
        const typed = previous && newValue.length === 2 ? newValue.replace( previous , '' ) : newValue ;
        const chars = keepAccepted( typed ) ;

        if ( chars.length > 0 )
        {
            // A whole code starts at the first box, whichever received it.
            fill( chars , chars.length >= length ? 0 : index , values ) ;
        }
    } ;

    const handleKeyDown = ( index, event ) =>
    {
        if ( disabled )
        {
            return ;
        }

        if ( event.key === 'Backspace' )
        {
            event.preventDefault() ;

            const newValues = [ ...values ] ;

            if ( values[ index ] )
            {
                // Current box is filled : clear it
                newValues[ index ] = '' ;
            }
            else if ( index > 0 )
            {
                // Current box is empty : clear the previous one and move there
                newValues[ index - 1 ] = '' ;
                inputsRef.current[ index - 1 ]?.focus() ;
            }

            setValues( newValues ) ;
            triggerChange( newValues ) ;
        }

        if ( event.key === 'ArrowLeft' && index > 0 )
        {
            event.preventDefault() ;
            inputsRef.current[ index - 1 ]?.focus() ;
        }

        if ( event.key === 'ArrowRight' && index < length - 1 )
        {
            event.preventDefault() ;
            inputsRef.current[ index + 1 ]?.focus() ;
        }
    } ;

    const handlePaste = event =>
    {
        if ( disabled )
        {
            return ;
        }

        event.preventDefault() ;

        const chars = keepAccepted( event.clipboardData.getData( 'text' ) ) ;

        if ( chars.length > 0 )
        {
            fill( chars , 0 , toBoxes( '' , length ) ) ;
        }
    } ;

    // Map align prop to Tailwind classes
    const alignClass =
    {
        start   : 'justify-start',
        center  : 'justify-center',
        end     : 'justify-end',
        stretch : 'justify-stretch',
    }[ align ] || 'justify-center' ;

    // Items alignment for the vertical flow
    const itemsAlignClass =
    {
        start   : 'items-start',
        center  : 'items-center',
        end     : 'items-end',
        stretch : 'items-stretch',
    }[ align ] || 'items-center' ;

    // Text alignment for labels, legends, helpers, and errors
    const textAlignClass =
    {
        start   : 'text-left',
        center  : 'text-center',
        end     : 'text-right',
        stretch : 'text-center',
    }[ align ] || 'text-center' ;

    const classNames = cn
    (
        'input input-md w-12 h-12 text-center text-lg font-bold',
        error && 'input-error',
        inputClassName
    ) ;

    const inputsElement = (
        // biome-ignore lint/a11y/useSemanticElements: a `fieldset` takes its name from a legend, this one from the label.
        <div
            aria-label      = { ariaLabel }
            aria-labelledby = { label && !ariaLabel && !useFieldset ? labelId : undefined }
            className       = { cn( 'flex gap-2' , alignClass , className ) }
            role            = "group"
        >
            {
                values.map( ( val , index ) =>
                (
                    <input
                        // Spread first, like `TextAreaCode` : placed last it overrode the
                        // handlers below.
                        { ...rest }
                        aria-describedby = { error || ( helper && index === 0 ) ? messageId : undefined }
                        aria-invalid     = { !!error }
                        aria-label       = { format( labels.digit ?? 'Digit {0}' , index + 1 ) }
                        // On the first box only : a phone would fill each of them with the code.
                        autoComplete     = { index === 0 ? 'one-time-code' : 'off' }
                        autoFocus        = { autoFocus && index === 0 }
                        className        = { classNames }
                        disabled         = { disabled }
                        id               = { index === 0 ? firstId : undefined }
                        inputMode        = { inputMode ?? ( letters ? 'text' : 'numeric' ) }
                        key              = { index }
                        // No `maxLength` : it would cut a code filled in by the phone.
                        onChange         = { e => handleChange( index, e.target.value ) }
                        onClick          = { e => e.currentTarget.select() }
                        onFocus          = { e => e.currentTarget.select() }
                        onKeyDown        = { e => handleKeyDown( index, e ) }
                        onPaste          = { handlePaste }
                        ref              = { el => { inputsRef.current[ index ] = el } }
                        type             = { type === 'number' ? 'text' : type } // text, to avoid the number stepper arrows
                        value            = { String( val ?? '' ) }
                    />
                )
            )}
        </div>
    ) ;

    const content = (
        <div className={ cn( 'flex flex-col gap-2' , itemsAlignClass ) }>
            { inputsElement }

            {
                error ? (
                    // Said at once : it often comes when the last box is filled, without a move of the focus.
                    <p className={ cn( FIELD_ERROR_CLASS , textAlignClass ) } id={ messageId } role="alert">
                        { error }
                    </p>
                ) : helper ? (
                    <p className={ cn( FIELD_HELPER_CLASS , textAlignClass ) } id={ messageId }>
                        { helper }
                    </p>
                ) : null
            }

        </div>
    ) ;

    if ( useFieldset )
    {
        return (
            <fieldset className={ cn( 'fieldset w-full flex flex-col' , itemsAlignClass ) }>
                { legend && (
                    <legend className={ cn( 'fieldset-legend', textAlignClass ) }>
                        { legend }
                    </legend>
                )}
                { content }
            </fieldset>
        ) ;
    }

    return (
        <div className={ cn( 'flex flex-col gap-1 w-full' , itemsAlignClass ) }>
            { label && (
                <label className={ cn( 'label font-medium', textAlignClass ) } htmlFor={ firstId } id={ labelId }>
                    { label }
                </label>
            )}
            { content }
        </div>
    ) ;
} ;

InputPin.displayName = 'InputPin' ;

export default InputPin ;
