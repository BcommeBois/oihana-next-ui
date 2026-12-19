'use client' ;

import { useEffect , useMemo , useRef , useState } from 'react' ;

import { useMaskito } from '@maskito/react' ;
import { maskitoParseDate } from '@maskito/kit' ;

import daysInMonthOf from 'vegas-js-core/src/date/daysInMonth' ;

import cn from '../../themes/helpers/cn' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useValue from '../../hooks/useValue' ;
import useDisabledModel from '../../hooks/useDisabledModel' ;
import useMergeRefs from '../../hooks/useMergeRefs' ;
import useBreakpoint from '../../themes/hooks/useBreakpoint' ;
import useDropdownPosition from '../../themes/hooks/useDropdownPosition' ;

import getButtonClassNames , { GHOST , SQUARE } from '../../themes/components/button' ;

import dayjs from '../../helpers/date/configureDayjs' ;
import formatDateForMode from '../../helpers/date/formatDateForMode' ;
import { joinDateTime } from '../../helpers/date/formatDateTimeForMode' ;
import readInputValue from '../../helpers/react/readInputValue' ;
import { DD_MM_YYYY } from '../../helpers/date/dateModes' ;
import Time from '../../helpers/time/Time' ;
import convertTo24Hour from '../../helpers/time/convertTo24Hour' ;
import { AM , PM } from '../../helpers/time/meridies' ;

import Input from './Input' ;
import SwapButton from '../buttons/SwapButton' ;
import Calendar from '../dates/Calendar' ;
import TimeColumns from '../times/TimeColumns' ;
import Popover from '../Popover' ;

import { MdEditCalendar as DateTimeIcon , MdClose as ClearIcon , MdAccessTime as TimeFieldIcon } from 'react-icons/md' ;

/** Joins the date / time parts into the field string (no meridiem) — the shape `formatDateTimeForMode` writes. */
const joinField = ( datePart , timePart ) => joinDateTime( datePart , timePart ) ;

/** Per-date-segment config : max / min value + the first-digit constraint. */
const DATE_SEG = {
    d : { max : 31 , min : 1 , first : /[0-3]/ } ,
    m : { max : 12 , min : 1 , first : /[0-1]/ } ,
    y : { max : null , min : null , first : /\d/ } ,
} ;

/**
 * Builds the combined `date + ' ' + HH:MM[:SS]` maskito mask AND the ordered list of
 * `{ max, min }` per numeric segment, so a postprocessor can clamp out-of-range input
 * (month ≤ 12, day ≤ 31, hour ≤ 23 / 12, minute ≤ 59…). First digits are constrained
 * in the mask itself for immediate feedback.
 */
/**
 * Number of days in a month (`month` 1–12 here). Delegates to vegas-js-core's
 * `daysInMonth( year , monthIndex0 )` — note the arg order and the 0-based month.
 * When the year is unknown mid-typing, a leap year (2000) is used as a fallback so
 * February stays permissive (29, letting a 29/02 be typed until the year is known);
 * the fallback year is irrelevant for the other months.
 */
const daysInMonth = ( month , year ) => daysInMonthOf( year ?? 2000 , month - 1 ) ;

const buildDateTimeMask = ( mode , separator , useSeconds , ampm ) =>
{
    const mask = [] ;
    const segs = [] ;

    mode.split( /[/.\-]/ ).forEach( ( token , index , tokens ) =>
    {
        const type = token[ 0 ].toLowerCase() ;
        const cfg  = DATE_SEG[ type ] ?? DATE_SEG.y ;
        token.split( '' ).forEach( ( _ , i ) => mask.push( i === 0 ? cfg.first : /\d/ ) ) ;
        segs.push({ type , max : cfg.max , min : cfg.min }) ;
        if ( index < tokens.length - 1 )
        {
            mask.push( separator ) ;
        }
    } ) ;

    mask.push( ' ' , ampm ? /[0-1]/ : /[0-2]/ , /\d/ ) ;
    segs.push({ type : 'H' , max : ampm ? 12 : 23 , min : ampm ? 1 : 0 }) ;

    mask.push( ':' , /[0-5]/ , /\d/ ) ;
    segs.push({ type : 'M' , max : 59 , min : 0 }) ;

    if ( useSeconds )
    {
        mask.push( ':' , /[0-5]/ , /\d/ ) ;
        segs.push({ type : 'S' , max : 59 , min : 0 }) ;
    }

    const dayIdx   = segs.findIndex( ( s ) => s.type === 'd' ) ;
    const monthIdx = segs.findIndex( ( s ) => s.type === 'm' ) ;
    const yearIdx  = segs.findIndex( ( s ) => s.type === 'y' ) ;

    const clamp = ({ value , selection }) =>
    {
        // 1) per-segment static clamp (range of each field).
        const groups = ( value.match( /\d+/g ) ?? [] ).map( ( group , i ) =>
        {
            const seg = segs[ i ] ;
            if ( !seg || seg.max == null || group.length < 2 )
            {
                return group ;
            }
            let n = parseInt( group , 10 ) ;
            if ( n > seg.max ) { n = seg.max ; }
            if ( seg.min != null && n < seg.min ) { n = seg.min ; }
            return String( n ).padStart( 2 , '0' ) ;
        } ) ;

        // 2) day-within-month clamp, once day + month are complete.
        if ( dayIdx >= 0 && monthIdx >= 0 && groups[ dayIdx ]?.length === 2 && groups[ monthIdx ]?.length === 2 )
        {
            const yearGroup = yearIdx >= 0 ? groups[ yearIdx ] : '' ;
            const year      = yearGroup?.length === 4 ? parseInt( yearGroup , 10 ) : undefined ;
            const dim       = daysInMonth( parseInt( groups[ monthIdx ] , 10 ) , year ) ;
            if ( parseInt( groups[ dayIdx ] , 10 ) > dim )
            {
                groups[ dayIdx ] = String( dim ).padStart( 2 , '0' ) ;
            }
        }

        // 3) rebuild, keeping every separator in place.
        let i = 0 ;
        const fixed = value.replace( /\d+/g , () => groups[ i++ ] ) ;
        return { value : fixed , selection } ;
    } ;

    return { mask , postprocessors : [ clamp ] } ;
} ;

/** Content-based split of the field string : a token with ':' is the time, else the date. */
const splitField = ( field ) =>
{
    const out = { datePart : '' , timePart : '' } ;
    ( field ?? '' ).trim().split( /\s+/ ).filter( Boolean ).forEach( ( token ) =>
    {
        if ( token.includes( ':' ) )
        {
            out.timePart = token ;
        }
        else
        {
            out.datePart = token ;
        }
    } ) ;
    return out ;
} ;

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
 * @param {Date} [props.max] - Latest selectable date (Calendar + date bound).
 * @param {Date} [props.min] - Earliest selectable date (Calendar + date bound).
 * @param {string} [props.mode='dd/mm/yyyy'] - Date format mode (see `dateModes`).
 * @param {number} [props.minuteStep=1] - Minutes increment in the picker.
 * @param {(value: string) => void} [props.onChange] - Change handler (combined string).
 * @param {(date: Date|null) => void} [props.onDateTime] - Parsed date-time handler.
 * @param {(date: Date) => void} [props.onDisabledDate] - Called instead of `onDateTime` when `strict` refuses the typed date.
 * @param {number} [props.secondStep=1] - Seconds increment in the picker.
 * @param {string} [props.separator='/'] - Date segment separator.
 * @param {boolean} [props.strict=false] - Refuse, rather than emit, a typed date the calendar would not let you click : `onDateTime` stays silent, the text stays in the field and the field goes into error. The rules apply to the **date** part only — the time columns are not filtered.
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
    const meridiem   = ( value?.match( /(AM|PM)\s*$/i )?.[ 1 ] || '' ).toUpperCase() || undefined ;
    const fieldValue = ( value ?? '' ).replace( /\s*(AM|PM)\s*$/i , '' ) ;
    const { datePart , timePart } = splitField( fieldValue ) ;

    const withMeridiem = ( field , mer ) => ( ampm && mer ) ? joinDateTime( field , '' , mer ) : field ;

    // ---- Combined mask (date pattern + ' ' + HH:MM[:SS]) with per-segment clamping.
    const maskOptions = useMemo(
        () => buildDateTimeMask( mode , separator , useSeconds , ampm ) ,
        [ mode , separator , useSeconds , ampm ]
    ) ;

    const maskedRef   = useMaskito({ options : maskOptions }) ;
    const internalRef = useRef( null ) ;
    const mergedRef   = useMergeRefs( maskedRef , internalRef ) ;

    const placeholder = mode.toUpperCase().replace( /[/.\-]/g , separator )
        + ' HH:MM' + ( useSeconds ? ':SS' : '' ) ;

    // ---- Parsed Date (date part only) + emit the full Date-time on change.
    const dateObj = useMemo( () =>
    {
        if ( !datePart )
        {
            return null ;
        }
        try
        {
            // Every mode parses through Maskito, the ISO one included : `parseISO`
            // never clamped to the bounds, so a date typed outside them was emitted
            // as typed here and nowhere else.
            const d = maskitoParseDate( datePart , { mode , min , max } ) ;
            return d && !isNaN( d.getTime() ) ? d : null ;
        }
        catch ( error )
        {
            return null ;
        }
    }
    , [ datePart , mode , separator , min , max ] ) ;

    const buildDateTime = ( date , t , mer ) =>
    {
        if ( !date )
        {
            return null ;
        }
        const result = new Date( date ) ;
        if ( t )
        {
            const time = new Time( ampm && mer ? `${ t } ${ mer }` : t ) ;
            const hour = time.ampm ? convertTo24Hour( time.hour , time.meridiem ) : time.hour ;
            result.setHours( hour , time.minute , time.second , time.millisecond ) ;
        }
        else
        {
            result.setHours( 0 , 0 , 0 , 0 ) ;
        }
        return result ;
    } ;

    // The date part is parsed from the field, never from the grid, so the rules
    // have to be asked here too — otherwise the keyboard accepts what the click
    // refuses. Derived rather than stored : `dateObj` already is.
    const refused = strict && !!dateObj && isDayDisabled( dayjs( dateObj ) ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: the effect emits when the *value* changes. `buildDateTime` is rebuilt on every render and the two handlers are usually inline, so listing them would fire the emit on every render instead.
    useEffect( () =>
    {
        if ( refused )
        {
            onDisabledDate?.( dateObj ) ;
            return ;
        }
        onDateTime?.( buildDateTime( dateObj , timePart , meridiem ) ) ;
    }
    , [ dateObj , timePart , meridiem , refused ] ) ;

    // ---- Popover + draft (deferred when a footer is active).
    const [ open , setOpen ] = useState( false ) ;
    const [ draftDate , setDraftDate ] = useState( null ) ;
    const [ draftTime , setDraftTime ] = useState( '' ) ;
    const [ draftMeridiem , setDraftMeridiem ] = useState( undefined ) ;

    const isMdUp     = useBreakpoint( 'md' ) ;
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
            committedRef.current = { date : dateObj , time : timePart , meridiem } ;
            setDraftDate( dateObj ) ;
            setDraftTime( timePart ) ;
            setDraftMeridiem( meridiem ) ;
            recalculate() ;
        }
        setOpen( ( previous ) => !previous ) ;
    } ;

    // ---- Field typing / AM-PM toggle.
    const handleFieldChange = ( event ) =>
    {
        const fv = readInputValue( event ) ;
        setValue( withMeridiem( fv , meridiem ) ) ;
    } ;

    const toggleMeridiem = () => setValue( withMeridiem( fieldValue , ( meridiem ?? AM ) === AM ? PM : AM ) ) ;

    // ---- Picker → draft ; commit live only when there is no footer.
    const handlePickDate = ( d ) =>
    {
        setDraftDate( d ) ;
        if ( !footerActive )
        {
            setValue( withMeridiem( joinField( d ? formatDateForMode( d , mode , separator ) : '' , timePart ) , meridiem ) ) ;
        }
    } ;

    const handlePickTime = ( t ) =>
    {
        setDraftTime( t ) ;
        if ( !footerActive )
        {
            setValue( withMeridiem( joinField( datePart , t ) , meridiem ) ) ;
        }
    } ;

    const handlePickMeridiem = ( m ) =>
    {
        setDraftMeridiem( m ) ;
        if ( !footerActive )
        {
            setValue( withMeridiem( joinField( datePart , timePart ) , m ) ) ;
        }
    } ;

    const handleApply = () =>
    {
        const dp = draftDate ? formatDateForMode( draftDate , mode , separator ) : datePart ;
        setValue( withMeridiem( joinField( dp , draftTime ) , draftMeridiem ) ) ;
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
                key       = "meridiem"
                className = "join-item"
                checked   = { ( meridiem ?? AM ) === AM }
                disabled  = { disabled }
                on        = { AM }
                off       = { PM }
                onChange  = { toggleMeridiem }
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
        <div ref={ anchorRef }>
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
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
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
                        value            = { draftTime }
                        meridiem         = { ampm ? draftMeridiem : undefined }
                        onChange         = { handlePickTime }
                        onChangeMeridiem = { handlePickMeridiem }
                    />
                </div>
            </Popover>
        </div>
    ) ;
} ;

InputDateTimePicker.displayName = 'InputDateTimePicker' ;

export default InputDateTimePicker ;
