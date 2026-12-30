'use client' ;

import { useEffect , useId , useLayoutEffect , useRef , useState } from 'react'

import { flushSync } from 'react-dom' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import FieldTitle from '../labels/FieldTitle' ;

import cn from '../../themes/helpers/cn'

import { FIELD_ERROR_CLASS , FIELD_HELPER_CLASS } from '../../themes/components/fieldMessage'

/** The keys that leave the order of the boxes : what comes next corrects the code. */
const MOVES = [ 'ArrowLeft' , 'ArrowRight' , 'Backspace' , 'Delete' , 'Tab' ] ;

const LETTERS = [ ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' ] ;

const takesLetters = pattern => LETTERS.some( letter => new RegExp( pattern ).test( letter ) ) ;

/** After this time in ms, a page that has not given a code back never will. */
const PATIENCE = 1000 ;

const toBoxes = ( value , length ) => Array.from( { length } , ( _ , index ) => String( value ?? '' )[ index ] ?? '' ) ;

/**
 * InputPin component - Multi-field input for PIN/OTP codes.
 *
 * A whole code goes in the boxes at once, pasted or filled in by the phone that received it.
 * The characters `pattern` refuses are left out : `123-456` is read `123456`. In a form, `name`
 * sends the code in one piece.
 *
 * @param {Object} props
 * @param {number} [props.length=6] - Number of input fields
 * @param {string} [props.type='text'] - Input type: 'text', 'number', or 'password'
 * @param {Function} [props.onChange] - Callback when value changes (receives complete value)
 * @param {Function} [props.onComplete] - Callback when the code is whole. Another code typed over it from the first box is said once : at its end, or when the field is left or Enter is pressed before
 * @param {string} [props.defaultValue=''] - Default value
 * @param {string} [props.value] - Controlled value
 * @param {boolean} [props.disabled=false] - Disable all inputs
 * @param {boolean} [props.readOnly=false] - The code is shown, and cannot be changed
 * @param {string} [props.name] - Name of the whole code in a form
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

    onBlur ,
    onChange ,
    onComplete ,
    onInput ,
    defaultValue = '' ,
    value: controlledValue ,

    align = 'center' ,
    'aria-describedby' : ariaDescribedBy ,
    'aria-invalid' : ariaInvalid = false ,
    'aria-label' : ariaLabel ,
    autoFocus = false ,
    className ,
    disabled = false ,
    error ,
    form ,
    helper ,
    id ,
    inputClassName ,
    inputMode ,
    label ,
    name ,
    path = 'components.input.pin' ,
    pattern ,
    legend ,
    readOnly = false ,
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

    /** `over` : another code is typed over a whole one, from the first box. `done` : the last box has just been written. */
    const typingRef = useRef( { done : false , over : false } ) ;

    /** A whole code `onComplete` has not been given : another one was perhaps being typed over it. */
    const unsaidRef = useRef( false ) ;

    /** The box that had the focus when the field was disabled, `-1` for none or once the reader went elsewhere. `null` while it is enabled. */
    const heldRef = useRef( null ) ;

    /** The boxes were last changed here, and not by the page. */
    const oursRef = useRef( false ) ;

    /** The codes given to `onChange` that the page has not given back yet, and when the last one was. */
    const sentRef = useRef( { at : 0 , codes : [] } ) ;

    const locked = disabled || readOnly ;

    // An empty box in the middle stays one : the page has the same code without it.
    useEffect( () =>
    {
        if ( controlledValue === undefined )
        {
            setValues( last => last.length === length ? last : Array.from( { length } , ( _ , index ) => last[ index ] ?? '' ) ) ;
            return ;
        }

        const { at , codes } = sentRef.current ;

        const known   = Date.now() - at < PATIENCE ? codes.indexOf( String( controlledValue ?? '' ) ) : -1 ;
        const pending = known < 0 ? [] : codes.slice( known + 1 ) ;

        // A page may write a code its own way, in capitals : it is still the one typed here.
        const answer = known >= 0 || ( codes.length > 0 && String( controlledValue ?? '' ).length === length ) ;

        sentRef.current = { at , codes : pending } ;

        // One of ours, given back late : more has been typed since.
        if ( pending.length > 0 )
        {
            return ;
        }

        const given = toBoxes( controlledValue , length ) ;

        setValues( last =>
        {
            return last.length === length && last.join( '' ) === given.join( '' ) ? last : given ;
        } ) ;

        if ( !answer )
        {
            unsaidRef.current      = false ;
            typingRef.current.over = false ;
        }
    }
    , [ controlledValue, length ]) ;

    // Disabled while the page checks the code, a box loses the focus : it is given back after.
    useLayoutEffect( () =>
    {
        const inputs = inputsRef.current ;
        const page   = inputs[ 0 ]?.ownerDocument ;

        if ( disabled )
        {
            heldRef.current = heldRef.current ?? inputs.indexOf( page?.activeElement ) ;

            const forget = () => { heldRef.current = -1 ; } ;

            page?.addEventListener( 'focusin'     , forget ) ;
            page?.addEventListener( 'pointerdown' , forget ) ;

            return () =>
            {
                page?.removeEventListener( 'focusin'     , forget ) ;
                page?.removeEventListener( 'pointerdown' , forget ) ;
            } ;
        }

        const held = heldRef.current ?? -1 ;

        heldRef.current = null ;

        if ( held >= 0 && ( !page.activeElement || page.activeElement === page.body ) )
        {
            const { length : filled } = values.join( '' ) ;

            // Empty or whole, the next code starts at the first box.
            inputs[ filled === 0 || filled === length ? 0 : held ]?.focus( { preventScroll : true } ) ;
        }
    }
    , [ disabled , length , values ]) ;

    // Emptied by the page while someone types : the next code starts at the first box.
    useEffect( () =>
    {
        const inputs = inputsRef.current ;

        if ( !oursRef.current && !values.join( '' ) && inputs.indexOf( inputs[ 0 ]?.ownerDocument.activeElement ) > 0 )
        {
            inputs[ 0 ].focus() ;
        }

        oursRef.current = false ;
    }
    , [ values ]) ;

    const change = ( newValues , ended = false ) =>
    {
        const code = newValues.join( '' ) ;

        const { over } = typingRef.current ;

        typingRef.current = { done : false , over : over && !ended } ;
        oursRef.current   = true ;

        const { codes } = sentRef.current ;

        // The page has nothing to answer to the code it already has.
        if ( controlledValue !== undefined && code !== ( codes.at( -1 ) ?? String( controlledValue ?? '' ) ) )
        {
            sentRef.current = { at : Date.now() , codes : [ ...codes , code ] } ;
        }

        const tell = () =>
        {
            setValues( newValues ) ;
            onChange?.( code ) ;
        } ;

        unsaidRef.current = code.length === length && over && !ended ;

        if ( !onComplete || code.length !== length || unsaidRef.current )
        {
            tell() ;
            return ;
        }

        // The page has the code before it may empty it in `onComplete` : the two together would change nothing.
        flushSync( tell ) ;
        onComplete( code ) ;
    } ;

    const keepAccepted = text => [ ...text ].filter( char => new RegExp( accepted ).test( char ) ) ;

    /** Writes the characters from the box `index`, then goes to the one after them. */
    const fill = ( chars , box ) =>
    {
        // A whole code starts at the first box, whichever received it.
        const index = chars.length >= length ? 0 : box ;

        if ( index === 0 && values.join( '' ).length === length )
        {
            typingRef.current.over = true ;
        }

        const newValues = [ ...values ] ;

        chars.slice( 0 , length - index ).forEach( ( char , rank ) => { newValues[ index + rank ] = char ; } ) ;

        const ended = index + chars.length >= length ;

        change( newValues , ended ) ;

        inputsRef.current[ Math.min( index + chars.length , length - 1 ) ]?.focus() ;

        typingRef.current.done = ended ;
    } ;

    /** What was written in a box, without the character that was there. */
    const writtenIn = ( index , { nativeEvent , target } ) =>
    {
        const previous = values[ index ] ;
        const chars    = keepAccepted( target.value ) ;

        const replaced = nativeEvent?.data === target.value || ( chars.length > 2 && chars.length === length ) ;

        if ( !previous || target.value.length < 2 || replaced )
        {
            return chars ;
        }

        // The caret is after what was written.
        const before = chars.at( -1 ) === previous && ( chars[ 0 ] !== previous || target.selectionStart === target.value.length - 1 ) ;

        return before ? chars.slice( 0 , -1 ) : chars[ 0 ] === previous ? chars.slice( 1 ) : chars ;
    } ;

    const handleChange = ( index, event ) =>
    {
        if ( locked )
        {
            return ;
        }

        if ( !event.target.value )
        {
            change( values.map( ( value , rank ) => rank === index ? '' : value ) ) ;
            return ;
        }

        const chars = writtenIn( index , event ) ;

        // One key too many, a key held down, or the same code said again as a composition ends.
        const extra = typingRef.current.done && index === length - 1
            && ( chars.length === 1 || chars.join( '' ) === values.join( '' ) ) ;

        if ( chars.length > 0 && !extra )
        {
            fill( chars , index ) ;
        }
    } ;

    /** The character already in the box, typed again : React calls no `onChange`, for nothing changes. */
    const handleInput = ( index, event ) =>
    {
        onInput?.( event ) ;

        // The end of a composition says the same text once more.
        const same = values[ index ] && event.target.value === values[ index ] && !event.nativeEvent?.isComposing ;

        if ( locked || !same || typingRef.current.done )
        {
            return ;
        }

        const code = values.join( '' ) ;

        if ( index < length - 1 )
        {
            typingRef.current.over = typingRef.current.over || ( index === 0 && code.length === length ) ;
            inputsRef.current[ index + 1 ]?.focus() ;
        }
        else if ( code.length === length )
        {
            typingRef.current = { done : true , over : false } ;
            unsaidRef.current = false ;
            onComplete?.( code ) ;
        }
    } ;

    /** Nothing more is typed over the code : it is whole as it is. */
    const settle = () =>
    {
        typingRef.current.over = false ;

        if ( unsaidRef.current && !locked )
        {
            unsaidRef.current = false ;
            onComplete?.( values.join( '' ) ) ;
        }
    } ;

    const handleBlur = event =>
    {
        const { currentTarget , relatedTarget } = event ;

        // Still the active element : the whole window was left, to read the message that has the code.
        const away = currentTarget.ownerDocument.activeElement === currentTarget ;

        if ( !away && !inputsRef.current.includes( relatedTarget ) )
        {
            settle() ;
        }

        onBlur?.( event ) ;
    } ;

    /** What comes next is written in place of the box. */
    const select = event =>
    {
        typingRef.current.done = false ;
        event.currentTarget.select() ;
    } ;

    const handleKeyDown = ( index, event ) =>
    {
        if ( MOVES.includes( event.key ) )
        {
            typingRef.current.over = false ;
        }

        if ( event.key === 'Enter' )
        {
            const { form } = event.currentTarget ;

            // In a form with a button, this key sends the code itself.
            if ( form && [ ...form.elements ].some( ( { disabled : off , type : kind } ) => kind === 'submit' && !off ) )
            {
                unsaidRef.current = false ;
            }
            else
            {
                settle() ;
            }
        }

        if ( event.key === 'Backspace' && !locked )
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

            change( newValues ) ;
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

    const handlePaste = ( index , event ) =>
    {
        if ( locked )
        {
            return ;
        }

        event.preventDefault() ;

        const chars = keepAccepted( event.clipboardData.getData( 'text' ) ) ;

        if ( chars.length > 0 )
        {
            fill( chars , index ) ;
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
            aria-labelledby = { label && !ariaLabel ? labelId : undefined }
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
                        aria-describedby = { [ ariaDescribedBy , ( error || ( helper && index === 0 ) ) && messageId ].filter( Boolean ).join( ' ' ) || undefined }
                        aria-invalid     = { error ? true : ariaInvalid }
                        aria-label       = { format( labels.digit ?? 'Digit {0}' , index + 1 ) }
                        // On the first box only : a phone would fill each of them with the code.
                        autoComplete     = { index === 0 ? 'one-time-code' : 'off' }
                        autoFocus        = { autoFocus && index === 0 }
                        className        = { classNames }
                        disabled         = { disabled }
                        form             = { form }
                        id               = { index === 0 ? firstId : undefined }
                        inputMode        = { inputMode ?? ( letters ? 'text' : 'numeric' ) }
                        key              = { index }
                        // No `maxLength` : it would cut a code filled in by the phone.
                        onBlur           = { handleBlur }
                        onChange         = { e => handleChange( index, e ) }
                        onClick          = { e => { typingRef.current.over = false ; select( e ) ; } }
                        onFocus          = { select }
                        onInput          = { e => handleInput( index, e ) }
                        onKeyDown        = { e => handleKeyDown( index, e ) }
                        onPaste          = { e => handlePaste( index, e ) }
                        readOnly         = { readOnly }
                        ref              = { el => { inputsRef.current[ index ] = el } }
                        type             = { type === 'number' ? 'text' : type } // text, to avoid the number stepper arrows
                        value            = { String( val ?? '' ) }
                    />
                )
            )}
            { name && <input disabled={ disabled } form={ form } name={ name } type="hidden" value={ values.join( '' ) } /> }
        </div>
    ) ;

    const labelElement = label && (
        <FieldTitle className={ cn( 'font-medium' , textAlignClass ) } htmlFor={ firstId } id={ labelId }>
            { label }
        </FieldTitle>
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
                { labelElement }
                { content }
            </fieldset>
        ) ;
    }

    return (
        <div className={ cn( 'flex flex-col gap-1 w-full' , itemsAlignClass ) }>
            { labelElement }
            { content }
        </div>
    ) ;
} ;

InputPin.displayName = 'InputPin' ;

export default InputPin ;
