'use client' ;

import { useMemo , useRef } from 'react' ;

import { useMaskito } from '@maskito/react' ;

import cn from '../../../themes/helpers/cn' ;

import getButtonClassNames , { GHOST , SQUARE } from '../../../themes/components/button' ;

import buildDateTimeMask      from '../../../helpers/date/buildDateTimeMask' ;
import getDateTimePlaceholder from '../../../helpers/date/getDateTimePlaceholder' ;
import readInputValue         from '../../../helpers/react/readInputValue' ;

import { AM , PM } from '../../../helpers/time/meridies' ;

import useDateLetters from '../../../hooks/useDateLetters' ;
import useMergeRefs   from '../../../hooks/useMergeRefs' ;

import SwapButton from '../../buttons/SwapButton' ;
import Input      from '../Input' ;

import useDateTimeText from './useDateTimeText' ;

import { MdAccessTime as TimeIcon , MdClose as ClearIcon , MdEditCalendar as OpenIcon } from 'react-icons/md' ;

const ENTER = 'Enter' ;

/** A press on a button of the field leaves the focus where it is : the text is not read halfway. */
const keepFocus = event =>
{
    if ( event.target.closest( 'button, .btn' ) )
    {
        event.preventDefault() ;
    }
} ;

/**
 * One end of an {@link module:components/inputs/InputDateTimeRange} : a masked text
 * that gives its date when the field is left, or on Enter.
 *
 * @module components/inputs/datetimerange/DateTimeField
 *
 * @param {Object}  props
 * @param {React.ReactNode[]} [props.actions] - More buttons, between the clear one and the one that opens.
 * @param {boolean} [props.ampm=false]
 * @param {boolean} [props.clearable=true]
 * @param {string}  [props.clearLabel] - Name of the clear button.
 * @param {boolean} [props.disabled=false]
 * @param {string}  [props.error]
 * @param {boolean} [props.expanded=false] - What `onOpen` opens is open.
 * @param {import('react').Ref<HTMLDivElement>} [props.fieldRef] - The whole field, to anchor a panel on.
 * @param {string}  [props.incompleteLabel] - The error of a text that is not a date.
 * @param {string}  [props.meridiemLabel] - Name of the AM / PM button.
 * @param {string}  props.mode
 * @param {(date: ?Date) => void} props.onCommit
 * @param {() => void} [props.onOpen] - Adds a button that opens a panel. The text is read first.
 * @param {string}  [props.openLabel] - Name of that button.
 * @param {boolean} [props.readOnly=false]
 * @param {import('react').Ref<HTMLInputElement>} [props.ref]
 * @param {string}  props.separator
 * @param {boolean} [props.showIcon=true]
 * @param {import('../../../themes/sizing/sizes').Size} [props.size]
 * @param {boolean} [props.useSeconds=false]
 * @param {?Date}   props.value
 * @param {Object}  props.rest - Everything else goes to `Input`.
 */
const DateTimeField =
({
    actions = [] ,
    ampm = false ,
    clearable = true ,
    clearLabel ,
    disabled = false ,
    error ,
    expanded = false ,
    fieldRef ,
    incompleteLabel ,
    meridiemLabel ,
    mode ,
    onCommit ,
    onOpen ,
    openLabel ,
    readOnly = false ,
    ref ,
    separator ,
    showIcon = true ,
    size ,
    useSeconds = false ,
    value ,
    ...rest
}) =>
{
    const { clear , commit , field , incomplete , meridiem , setField , toggleMeridiem } =
        useDateTimeText( { ampm , mode , onCommit , separator , useSeconds , value } ) ;

    const letters = useDateLetters() ;

    const options   = useMemo( () => buildDateTimeMask( { ampm , mode , separator , useSeconds } ) , [ ampm , mode , separator , useSeconds ] ) ;
    const maskedRef = useMaskito( { options } ) ;
    const textRef   = useRef( null ) ;
    const inputRef  = useMergeRefs( maskedRef , textRef , ref ) ;

    const handleBlur = event =>
    {
        // From the text to a button of the same field : still the same gesture.
        if ( !event.currentTarget.contains( event.relatedTarget ) )
        {
            commit() ;
        }
    } ;

    const handleKeyDown = event =>
    {
        // Not prevented : in a form, Enter still submits, with the date just read.
        if ( event.key === ENTER && event.target.matches( 'input[type="text"]' ) )
        {
            commit() ;
        }
    } ;

    const handleClear = event =>
    {
        // The button leaves with the text : pressed from the keyboard, it hands the focus over.
        if ( event.currentTarget === document.activeElement )
        {
            textRef.current?.focus() ;
        }

        clear() ;
    } ;

    const handleOpen = event =>
    {
        // The panel gives the focus back to what had it : this button, not the text.
        event.currentTarget.focus() ;
        commit() ;
        onOpen() ;
    } ;

    const editable = !disabled && !readOnly ;

    const meridiemButton = ampm ? (
        <SwapButton
            key       = "meridiem"
            checked   = { meridiem === AM }
            className = "join-item"
            disabled  = { !editable }
            off       = { PM }
            on        = { AM }
            onChange  = { toggleMeridiem }
            title     = { meridiemLabel }
        />
    ) : null ;

    const clearButton = clearable && editable && field ? (
        <button
            key        = "clear"
            aria-label = { clearLabel }
            className  = { cn( getButtonClassNames( { shape : SQUARE , size , style : GHOST } ) , 'join-item' ) }
            onClick    = { handleClear }
            type       = "button"
        >
            <ClearIcon className="size-5" />
        </button>
    ) : null ;

    const openButton = onOpen && !readOnly ? (
        <button
            key           = "open"
            aria-expanded = { expanded }
            aria-haspopup = "dialog"
            aria-label    = { openLabel }
            className     = { cn( getButtonClassNames( { shape : SQUARE , size } ) , 'join-item' ) }
            disabled      = { disabled }
            onClick       = { handleOpen }
            type          = "button"
        >
            <OpenIcon className="size-5" />
        </button>
    ) : null ;

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: it listens to its own text and buttons, and offers nothing to press.
        <div onBlur={ handleBlur } onKeyDown={ handleKeyDown } onMouseDown={ keepFocus } ref={ fieldRef }>
            <Input
                placeholder = { getDateTimePlaceholder( { letters , mode , separator , useSeconds } ) }
                { ...rest }
                actions      = { [ meridiemButton , clearButton , ...actions , openButton ] }
                autoComplete = "off"
                disabled     = { disabled }
                error        = { incomplete ? incompleteLabel : error }
                icon         = { showIcon ? <TimeIcon /> : undefined }
                inputMode    = "numeric"
                onChange     = { event => setField( readInputValue( event ) ) }
                readOnly     = { readOnly }
                ref          = { inputRef }
                size         = { size }
                type         = "text"
                value        = { field }
            />
        </div>
    ) ;
} ;

DateTimeField.displayName = 'DateTimeField' ;

export default DateTimeField ;
