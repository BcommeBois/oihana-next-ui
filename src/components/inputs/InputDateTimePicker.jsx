'use client' ;

import { useEffect , useMemo , useRef , useState } from 'react' ;

import { useMaskito } from '@maskito/react' ;
import { maskitoParseDate } from '@maskito/kit' ;

import cn from '../../themes/helpers/cn' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useValue from '../../hooks/useValue' ;
import useDateLetters from '../../hooks/useDateLetters' ;
import useDisabledModel from '../../hooks/useDisabledModel' ;
import useMergeRefs from '../../hooks/useMergeRefs' ;
import useBreakpoint from '../../themes/hooks/useBreakpoint' ;
import useDropdownPosition from '../../themes/hooks/useDropdownPosition' ;

import getButtonClassNames , { GHOST , SQUARE } from '../../themes/components/button' ;

import dayjs from '../../helpers/date/configureDayjs' ;
import buildDateTime from '../../helpers/date/buildDateTime' ;
import buildDateTimeMask from '../../helpers/date/buildDateTimeMask' ;
import clampDateTimeText from '../../helpers/date/clampDateTimeText' ;
import dateTimeBounds from '../../helpers/date/dateTimeBounds' ;
import formatDateForMode from '../../helpers/date/formatDateForMode' ;
import formatDateTimeForMode , { joinDateTime } from '../../helpers/date/formatDateTimeForMode' ;
import getDateTimePlaceholder from '../../helpers/date/getDateTimePlaceholder' ;
import splitDateTime from '../../helpers/date/splitDateTime' ;
import readInputValue from '../../helpers/react/readInputValue' ;
import { DD_MM_YYYY } from '../../helpers/date/dateModes' ;
import isCompleteTime from '../../helpers/time/isCompleteTime' ;
import { AM , PM } from '../../helpers/time/meridies' ;

import Input from './Input' ;
import SwapButton from '../buttons/SwapButton' ;
import Calendar from '../dates/Calendar' ;
import TimeColumns from '../times/TimeColumns' ;
import Popover from '../Popover' ;

import { MdEditCalendar as DateTimeIcon , MdClose as ClearIcon , MdAccessTime as TimeFieldIcon } from 'react-icons/md' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import rows , { ROW } from '../dates/calendar/rows' ;

const ENTER = 'Enter' ;

/** A press on `AM` / `PM` leaves the focus in the text : it is not left yet. */
const keepFocus = event => event.preventDefault() ;

/** The day of a text, between the days of the bounds, or `null`. */
const readDay = ( text , { max , min , mode } ) =>
{
    if ( !text )
    {
        return null ;
    }

    try
    {
        const day = maskitoParseDate( text , { max , min , mode } ) ;
        return day && !Number.isNaN( day.getTime() ) ? day : null ;
    }
    catch
    {
        return null ;
    }
} ;

const sameDay = ( date , other ) => Boolean( date && other ) && dayjs( date ).isSame( other , 'day' ) ;

/** Joins the date / time parts into the field string (no meridiem) — the shape `formatDateTimeForMode` writes. */
const joinField = ( datePart , timePart ) => joinDateTime( datePart , timePart ) ;

/**
 * InputDateTimePicker — a single masked `JJ/MM/AAAA HH:MM` field paired with a popover
 * hosting a {@link module:components/dates/Calendar} and a {@link module:components/times/TimeColumns}.
 * Combines the building blocks of `InputDatePicker` and `InputTimePicker`.
 *
 * The value is the combined formatted string (e.g. `"25/12/2026 14:30"`, or with a
 * trailing `AM` / `PM` when `ampm`), with the parsed `Date` available via `onDateTime`.
 * To seed it from a `Date`, `helpers/date/formatDateTimeForMode( date , { mode , separator ,
 * useSeconds , ampm } )` writes that string for the same settings.
 * The popover does not close on each pick — it closes on outside-click / `Escape`, or
 * via the optional Apply / Cancel **`footer`** (deferred commit).
 *
 * @module components/inputs/InputDateTimePicker
 *
 * @param {Object} props
 * @param {boolean} [props.ampm=false] - 12-hour time with an AM/PM toggle + column.
 * @param {string} [props.applyLabel='Apply'] - Footer Apply button label.
 * @param {Object} [props.calendarProps] - Extra props forwarded to the `Calendar` (shortcuts, months…).
 *        `onChange` is applied after this spread and cannot be replaced.
 * @param {string} [props.cancelLabel='Cancel'] - Footer Cancel button label.
 * @param {boolean} [props.clearable=true] - Show the clear button when there is a value.
 * @param {string} [props.clearLabel='Clear date-time'] - Clear button aria-label (localizable).
 * @param {string} [props.defaultValue=''] - Initial combined value (uncontrolled).
 * @param {boolean} [props.disabled=false] - Disable the field and buttons.
 * @param {Date|{from?:Date,to?:Date}|Array|((date:Date)=>boolean)} [props.disabledDates] - Blackout days, forwarded to the `Calendar`.
 * @param {string} [props.disabledLabel='This date is not available'] - Error shown by `strict` when the typed date is blocked (localizable).
 * @param {number|{year?:number,month:number}|Array|((year:number,month:number)=>boolean)} [props.disabledMonths] - Blocked months, forwarded to the `Calendar`.
 * @param {number|string|Array<number|string>} [props.disabledWeekdays] - Blocked weekdays, forwarded to the `Calendar`.
 * @param {number|{from?:number,to?:number}|Array|((year:number)=>boolean)} [props.disabledYears] - Blocked years, forwarded to the `Calendar`.
 * @param {'responsive'|'dropdown'|'modal'} [props.display='responsive'] - Popover display mode.
 * @param {string} [props.error] - Error message shown under the field.
 * @param {'never'|'always'|'mobile'|'desktop'|boolean} [props.footer='never'] - Apply / Cancel footer (deferred commit).
 * @param {Date} [props.max] - Latest moment, hour included ; at midnight, the whole day. An hour typed after it comes back to it when the field is left, or on Enter.
 * @param {Date} [props.min] - Earliest moment, hour included.
 * @param {string} [props.mode='dd/mm/yyyy'] - Date format mode (see `dateModes`).
 * @param {number} [props.minuteStep=1] - Minutes increment in the picker.
 * @param {(value: string) => void} [props.onChange] - Change handler (combined string).
 * @param {(date: Date|null) => void} [props.onDateTime] - Parsed date-time handler. `null` while the text is half typed ; midnight for a day without its hour.
 * @param {(date: Date) => void} [props.onDisabledDate] - Called instead of `onDateTime` when `strict` refuses the typed date.
 * @param {string} [props.placeholder] - The text of the empty field. By default, the expected shape in the language of the page (`JJ/MM/AAAA HH:MM`).
 * @param {number} [props.secondStep=1] - Seconds increment in the picker.
 * @param {string} [props.separator='/'] - Date segment separator.
 * @param {boolean} [props.strict=false] - Refuse, rather than emit, a typed date the calendar would not let you click : `onDateTime` stays silent, the text stays in the field and the field goes into error. The blocked days have no hour ; `min` and `max` do.
 * @param {boolean} [props.showIcon=true] - Show the left icon of the field.
 * @param {import('../../themes/sizing/sizes').Size} [props.size] - Field + button size.
 * @param {string} [props.triggerLabel='Open date-time picker'] - Trigger button aria-label (localizable).
 * @param {boolean} [props.useSeconds=false] - Add a seconds segment / column.
 * @param {string} [props.value] - Controlled combined value.
 * @param {Object} props.rest - Other props forwarded to Input (label, error, helper…).
 *
 * @example
 * ```jsx
 * const [ dt , setDt ] = useState('') ;
 * <InputDateTimePicker label="Rendez-vous" value={ dt } onChange={ setDt } onDateTime={ console.log } />
 * ```
 */
const InputDateTimePicker =
({
    ampm = false ,
    applyLabel ,
    calendarProps ,
    cancelLabel ,
    clearable = true ,
    clearLabel ,
    defaultValue = '' ,
    disabled = false ,
    disabledDates ,
    disabledLabel ,
    disabledMonths ,
    disabledWeekdays ,
    disabledYears ,
    display = 'responsive' ,
    error ,
    footer = 'never' ,
    max ,
    min ,
    mode = DD_MM_YYYY ,
    minuteStep = 1 ,
    onChange : onChangeFromProps ,
    onDateTime ,
    onDisabledDate ,
    path = 'components.picker.dateTime' ,
    placeholder : placeholderFromProps ,
    secondStep = 1 ,
    separator = '/' ,
    strict = false ,
    showIcon = true ,
    size ,
    triggerLabel ,
    useSeconds = false ,
    value : valueFromProps ,
    ...rest
}) =>
{
    // Only the labels naming *what* is picked are resolved here ; the two footer
    // buttons are left undefined on purpose, so `Popover` resolves them from the
    // shared `components.picker` block rather than each picker restating them.
    const {
        clear    : clearFromI18n    = 'Clear date-time' ,
        disabled : disabledFromI18n = 'This date is not available' ,
        open     : openFromI18n     = 'Open date-time picker' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const clearText    = clearLabel    ?? clearFromI18n ;
    const triggerText  = triggerLabel  ?? openFromI18n ;
    const disabledText = disabledLabel ?? disabledFromI18n ;

    const [ value , setValue ] = useValue( defaultValue , valueFromProps , onChangeFromProps ) ;

    const { isDayDisabled } = useDisabledModel({ disabledDates , disabledMonths , disabledWeekdays , disabledYears , min , max }) ;

    // ---- Parse the combined value : field digits (no meridiem) + meridiem + parts.
    const { datePart , field : fieldValue , meridiem , timePart } = splitDateTime( value ) ;

    const withMeridiem = ( field , mer ) => ( ampm && mer ) ? joinDateTime( field , '' , mer ) : field ;

    // ---- The hours the bounds allow. A text typed waits to be left ; a pick is brought back at once.
    const bounds = dateTimeBounds({ max , min , useSeconds }) ;

    const fit = ( text ) => clampDateTimeText( text , { ampm , mode , separator , useSeconds , ...bounds } ) ;

    const typedRef = useRef( false ) ;

    /** The text once it is left. Not typed, it is the host's : passing through the field changes nothing. */
    const settle = () =>
    {
        const text = typedRef.current ? fit( value ) : value ;

        typedRef.current = false ;

        if ( text !== value )
        {
            setValue( text ) ;
        }

        return text ;
    } ;

    // ---- Combined mask (date pattern + ' ' + HH:MM[:SS]) with per-segment clamping.
    const maskOptions = useMemo(
        () => buildDateTimeMask({ ampm , mode , separator , useSeconds }) ,
        [ mode , separator , useSeconds , ampm ]
    ) ;

    const maskedRef   = useMaskito({ options : maskOptions }) ;
    const internalRef = useRef( null ) ;
    const mergedRef   = useMergeRefs( maskedRef , internalRef ) ;

    const letters     = useDateLetters() ;
    const placeholder = placeholderFromProps ?? getDateTimePlaceholder({ letters , mode , separator , useSeconds }) ;

    // ---- Parsed Date (date part only) + emit the full Date-time on change.
    const dateObj = useMemo( () => readDay( datePart , { mode , min , max } ) , [ datePart , mode , min , max ] ) ;

    // The date part is parsed from the field, never from the grid, so the rules
    // have to be asked here too — otherwise the keyboard accepts what the click
    // refuses. Derived rather than stored : `dateObj` already is.
    const refused = strict && !!dateObj && isDayDisabled( dayjs( dateObj ) ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: the effect emits when the *value* changes. The two handlers are usually inline, so listing them would fire the emit on every render instead.
    useEffect( () =>
    {
        if ( refused )
        {
            onDisabledDate?.( dateObj ) ;
            return ;
        }
        onDateTime?.( !timePart || isCompleteTime( timePart ) ? buildDateTime( dateObj , timePart , { ampm , meridiem } ) : null ) ;
    }
    , [ dateObj , timePart , meridiem , refused ] ) ;

    // ---- Popover + draft (deferred when a footer is active).
    const [ open , setOpen ] = useState( false ) ;
    const [ draftDate , setDraftDate ] = useState( null ) ;
    const [ draftTime , setDraftTime ] = useState( '' ) ;
    const [ draftMeridiem , setDraftMeridiem ] = useState( undefined ) ;

    const isMdUp     = useBreakpoint( 'md' , { scaled : true } ) ;
    const row        = rows[ useScaledBreakpoint( ROW ) ] ;
    const footerMode = footer === true ? 'always' : ( !footer ? 'never' : footer ) ;
    const footerActive = footerMode === 'always'
        || ( footerMode === 'mobile' && !isMdUp )
        || ( footerMode === 'desktop' && isMdUp ) ;

    const committedRef = useRef({ date : null , time : '' , meridiem : undefined }) ;

    const { ref : anchorRef , direction , placement , recalculate } = useDropdownPosition({
        panelWidth         : 470 ,
        panelHeight        : 380 ,
        preferredDirection : 'bottom' ,
        preferredPlacement : 'start' ,
    }) ;

    const toggleOpen = () =>
    {
        if ( !open )
        {
            const { datePart : day , meridiem : half , timePart : time } = splitDateTime( settle() ) ;
            const date = readDay( day , { max , min , mode } ) ;

            committedRef.current = { date , time , meridiem : half } ;
            setDraftDate( date ) ;
            setDraftTime( time ) ;
            setDraftMeridiem( half ) ;
            recalculate() ;
        }
        setOpen( ( previous ) => !previous ) ;
    } ;

    // ---- Field typing / AM-PM toggle.
    const handleFieldChange = ( event ) =>
    {
        const fv = readInputValue( event ) ;
        typedRef.current = true ;
        setValue( withMeridiem( fv , meridiem ) ) ;
    } ;

    const toggleMeridiem = () => setValue( fit( withMeridiem( fieldValue , ( meridiem ?? AM ) === AM ? PM : AM ) ) ) ;

    const handleBlur = ( event ) =>
    {
        // From the text to a button of the same field : still the same gesture.
        if ( !event.currentTarget.contains( event.relatedTarget ) )
        {
            settle() ;
        }
    } ;

    const handleKeyDown = ( event ) =>
    {
        // Not prevented : in a form, Enter still submits.
        if ( event.key === ENTER && event.target === internalRef.current )
        {
            settle() ;
        }
    } ;

    // ---- Picker → draft ; commit live only when there is no footer.
    const pick = ( { date , time , half } ) =>
    {
        const text = fit( withMeridiem( joinField( date , time ) , half ) ) ;
        const next = splitDateTime( text ) ;

        setDraftTime( next.timePart ) ;
        setDraftMeridiem( next.meridiem ?? half ) ;

        if ( !footerActive )
        {
            setValue( text ) ;
        }
    } ;

    /** What a pick starts from : the draft with a footer, the field without one. */
    const current = footerActive
        ? { date : draftDate ? formatDateForMode( draftDate , mode , separator ) : datePart , half : draftMeridiem , time : draftTime }
        : { date : datePart , half : meridiem , time : timePart } ;

    const handlePickDate = ( d ) =>
    {
        setDraftDate( d ) ;
        pick( { ...current , date : d ? formatDateForMode( d , mode , separator ) : '' } ) ;
    } ;

    const handlePickTime = ( t ) => pick( { ...current , time : t } ) ;

    const handlePickMeridiem = ( m ) => pick( { ...current , half : m } ) ;

    // The day and the hour in one write : two would each keep the other half of the old value.
    const handlePickNow = ( now ) =>
    {
        const text = fit( formatDateTimeForMode( now , { ampm , mode , separator , useSeconds } ) ) ;
        const next = splitDateTime( text ) ;

        setDraftDate( now ) ;
        setDraftTime( next.timePart ) ;
        setDraftMeridiem( next.meridiem ) ;

        if ( !footerActive )
        {
            setValue( text ) ;
        }
    } ;

    const handleApply = () =>
    {
        setValue( fit( withMeridiem( joinField( current.date , current.time ) , current.half ) ) ) ;
        setOpen( false ) ;
    } ;

    const revertDraft = () =>
    {
        setDraftDate( committedRef.current.date ) ;
        setDraftTime( committedRef.current.time ) ;
        setDraftMeridiem( committedRef.current.meridiem ) ;
    } ;

    const handleCancel = () =>
    {
        revertDraft() ;
        setOpen( false ) ;
    } ;

    const handlePopoverClose = () =>
    {
        if ( footerActive )
        {
            revertDraft() ;
        }
        setOpen( false ) ;
    } ;

    const handleClear = () =>
    {
        setValue( '' ) ;
        setDraftDate( null ) ;
        setDraftTime( '' ) ;
    } ;

    // ---- Actions : AM/PM toggle (12h) + clear + trigger.
    const meridiemButton = ampm
        ? (
            <SwapButton
                key         = "meridiem"
                className   = "join-item"
                checked     = { ( meridiem ?? AM ) === AM }
                disabled    = { disabled }
                on          = { AM }
                off         = { PM }
                onChange    = { toggleMeridiem }
                onMouseDown = { keepFocus }
            />
        )
        : null ;

    const clearButton = clearable && fieldValue
        ? (
            <button
                key        = "clear"
                type       = "button"
                aria-label = { clearText }
                disabled   = { disabled }
                className  = { cn( getButtonClassNames({ shape : SQUARE , size , style : GHOST }) , 'join-item' ) }
                onClick    = { handleClear }
            >
                <ClearIcon className="size-5" />
            </button>
        )
        : null ;

    const trigger = (
        <button
            key        = "trigger"
            type       = "button"
            aria-label = { triggerText }
            disabled   = { disabled }
            className  = { cn( getButtonClassNames({ shape : SQUARE , size }) , 'join-item' ) }
            onClick    = { toggleOpen }
        >
            <DateTimeIcon className="size-5" />
        </button>
    ) ;

    const iconElement = showIcon && (
        <div className="flex items-center justify-center">
            <TimeFieldIcon />
        </div>
    ) ;

    return (
        <>
            {/* biome-ignore lint/a11y/noStaticElementInteractions: it listens to its own text, and offers nothing to press. */}
            <div onBlur={ handleBlur } onKeyDown={ handleKeyDown } ref={ anchorRef }>
                <Input
                    { ...rest }
                    type         = "text"
                    inputMode    = "numeric"
                    autoComplete = "off"
                    ref          = { mergedRef }
                    size         = { size }
                    disabled     = { disabled }
                    icon         = { iconElement }
                    value        = { fieldValue }
                    onChange     = { handleFieldChange }
                    error        = { refused ? disabledText : error }
                    placeholder  = { placeholder }
                    actions      = { [ meridiemButton , clearButton , trigger ] }
                />
            </div>

            <Popover
                anchorRef   = { anchorRef }
                isOpen      = { open }
                onClose     = { handlePopoverClose }
                display     = { display }
                direction   = { direction }
                placement   = { placement }
                showFooter  = { footerActive }
                onApply     = { handleApply }
                onCancel    = { handleCancel }
                applyLabel  = { applyLabel }
                cancelLabel = { cancelLabel }
            >
                <div className={ cn( 'flex flex-col gap-4' , row.beside ) }>
                    <Calendar
                        value            = { draftDate }
                        min              = { min }
                        max              = { max }
                        disabledDates    = { disabledDates }
                        disabledMonths   = { disabledMonths }
                        disabledWeekdays = { disabledWeekdays }
                        disabledYears    = { disabledYears }
                        { ...calendarProps }
                        onChange         = { handlePickDate }
                    />
                    <TimeColumns
                        ampm             = { ampm }
                        useSeconds       = { useSeconds }
                        minuteStep       = { minuteStep }
                        secondStep       = { secondStep }
                        disabled         = { disabled }
                        max              = { sameDay( draftDate , bounds.max ) ? bounds.max : undefined }
                        min              = { sameDay( draftDate , bounds.min ) ? bounds.min : undefined }
                        isNowDisabled    = { now => isDayDisabled( dayjs( now ) ) || dayjs( now ).isBefore( min ?? now , 'minute' ) || dayjs( now ).isAfter( bounds.max ?? now , 'minute' ) }
                        value            = { draftTime }
                        meridiem         = { ampm ? draftMeridiem : undefined }
                        onChange         = { handlePickTime }
                        onChangeMeridiem = { handlePickMeridiem }
                        onNow            = { handlePickNow }
                    />
                </div>
            </Popover>
        </>
    ) ;
} ;

InputDateTimePicker.displayName = 'InputDateTimePicker' ;

export default InputDateTimePicker ;
