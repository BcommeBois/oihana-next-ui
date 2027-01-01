'use client' ;

import { Fragment , startTransition , useEffect , useMemo , useState } from 'react' ;

import useLang       from '../../contexts/lang/useLang' ;
import NO_LOCALE     from '../../contexts/locale/noLocale' ;
import useI18n       from '../../contexts/locale/useI18n' ;
import useValue      from '../../hooks/useValue' ;
import useBreakpoint from '../../themes/hooks/useBreakpoint' ;

import cn                  from '../../themes/helpers/cn' ;
import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import rows , { ROW } from './calendar/rows' ;

import dayjs from '../../helpers/date/configureDayjs' ;

import getCalendarClasses , { CALENDAR_CELL_MAX , CALENDAR_CELL_MIN } from '../../themes/components/calendar' ;

import { getRangeShortcuts , getSingleShortcuts } from '../../helpers/date/shortcuts' ;
import createDisabledModel from '../../helpers/date/createDisabledModel' ;

import { ViewTransition , addTransitionType } from '../../helpers/react/viewTransition' ;

import MonthGrid from './calendar/MonthGrid' ;
import MonthsGrid from './calendar/MonthsGrid' ;
import YearsGrid from './calendar/YearsGrid' ;
import Shortcuts from './calendar/Shortcuts' ;

import './styles/calendar-transition.css' ;

/** Single-date selection mode. */
export const SINGLE = 'single' ;

/** Date-range selection mode. */
export const RANGE = 'range' ;

const EMPTY_RANGE = { from : null , to : null } ;

// Which way the reader is going. The month leaves on that side and the next one
// arrives from the other — see styles/calendar-transition.css.
const NEXT     = 'next' ;
const PREVIOUS = 'previous' ;

const MONTH_UPDATE =
{
    [ NEXT ]     : 'oihana-calendar-next' ,
    [ PREVIOUS ] : 'oihana-calendar-previous' ,
} ;

// Quick-navigation picker kinds (a month column shows one in place of its days).
const MONTHS_VIEW = 'months' ;
const YEARS_VIEW  = 'years' ;

/**
 * A cell bound as CSS can read it.
 *
 * A bare number is pixels — the unit anybody reaches for first — and anything
 * else is passed through untouched, so `'3rem'`, `'2.5em'` or a calculation of
 * one's own all work. `undefined` means « keep the theme's ».
 *
 * @param {number|string} [value]
 * @returns {string|undefined}
 */
const toLength = ( value ) =>
    ( value === undefined || value === null || value === '' ? undefined
    : typeof value === 'number' ? `${ value }px`
    : String( value ) ) ;

/**
 * Calendar — a self-contained, dayjs-based month calendar. Single date or date
 * range, one or two months. Locale-aware via {@link useLang}
 * (month / weekday names + first day of week), controlled or uncontrolled via
 * {@link useValue}. No react-day-picker / date-fns.
 *
 * In `single` mode the value is a `Date` (or null). In `range` mode the value is
 * `{ from: Date|null, to: Date|null }`.
 *
 * @module components/dates/Calendar
 *
 * @param {Object} props
 * @param {boolean} [props.allowDisabledInRange=false] - Allow a selected range to span blocked days (by default a range stops before the first blocked day).
 * @param {boolean} [props.animate=false] - Slide the month in the direction being navigated, through the browser's View Transition API. Off by default : it is a change of behaviour, and the arrows work the same without it. Needs React 19.3 — an older one simply does not animate. Honours `prefers-reduced-motion` by fading instead of travelling.
 * @param {number|string} [props.cellMax] - How large a day cell may become when there is room. A number is pixels. **Set it to `cellMin` and the month stops growing altogether** — which is how this is turned off, rather than with a second prop. Defaults to the theme's, half again the floor.
 * @param {number|string} [props.cellMin] - How small a day cell may become. Defaults to the theme's, which is what a `btn-sm btn-square` measures — the value that keeps a calendar in a popover exactly as it was.
 * @param {boolean} [props.clearable=false] - Re-clicking the selected day (single) or a range endpoint clears the selection; `Escape` also clears.
 * @param {string} [props.className] - Extra classes for the panel.
 * @param {Date} [props.defaultMonth] - Month shown on first render when there is no value (quick navigation start).
 * @param {Date|{from:Date|null,to:Date|null}|null} [props.defaultValue] - Initial value (uncontrolled).
 * @param {boolean} [props.deriveEmptyMonths=false] - Also grey out, in the quick month picker, a month whose every day is blocked (costs a scan of the month).
 * @param {Date|{from?:Date,to?:Date}|Array|((date:Date)=>boolean)} [props.disabledDates] - Blackout days : a date, a `{from,to}` range, an array of those, or a predicate.
 * @param {number|{year?:number,month:number}|Array|((year:number,month:number)=>boolean)} [props.disabledMonths] - Blocked months : `0`–`11` (every year), a `{year,month}` pair, an array of those, or a predicate.
 * @param {number|string|Array<number|string>} [props.disabledWeekdays] - Blocked weekdays : `0`–`6` (0 = Sunday) or `'sun'`…`'sat'`, alone or in an array. Absolute — independent of `weekStartsOn`.
 * @param {number|{from?:number,to?:number}|Array|((year:number)=>boolean)} [props.disabledYears] - Blocked years : a year, a `{from,to}` range, an array of those, or a predicate.
 * @param {Date} [props.max] - Latest selectable date (inclusive).
 * @param {Date} [props.min] - Earliest selectable date (inclusive).
 * @param {'single'|'range'} [props.mode='single'] - Selection mode.
 * @param {1|2|'auto'} [props.months=1] - Number of months shown. `'auto'` = 2 on `md`+ screens, 1 below.
 * @param {(value: Date|{from:Date|null,to:Date|null}) => void} [props.onChange] - Selection handler.
 * @param {string} [props.path='components.calendar'] - i18n path of the labels : the arrows, and the default shortcuts.
 * @param {boolean|{id?:string,label?:string,value?:Function,Icon?:Function,divider?:boolean}[]} [props.shortcuts=false] - `true` for the default presets (Today, Last 7 days, This month… in range mode; Today / Yesterday / Tomorrow in single mode), or a custom array. Items may carry an `Icon` and `{ divider: true }` separators are supported.
 * @param {Date|{from:Date|null,to:Date|null}|null} [props.value] - Controlled value.
 * @param {number|string} [props.weekStartsOn] - Force the first day of week (0–6, 0=Sunday, or 'sun'…'sat'); defaults to the locale.
 *
 * @example
 * ```jsx
 * // Single
 * <Calendar value={ date } onChange={ setDate } min={ new Date() } />
 *
 * // Range over two months (auto on desktop)
 * <Calendar mode="range" months="auto" value={ range } onChange={ setRange } />
 *
 * // Weekdays only — a range may then span a week-end with allowDisabledInRange
 * <Calendar disabledWeekdays={ [ 'sat' , 'sun' ] } />
 *
 * // August is out every year, and so is everything from 2030 on
 * <Calendar disabledMonths={ 7 } disabledYears={ { from : 2030 } } />
 * ```
 */
const Calendar =
({
    allowDisabledInRange = false ,
    animate = false ,
    cellMax ,
    cellMin ,
    className ,
    clearable = false ,
    defaultMonth ,
    defaultValue ,
    deriveEmptyMonths = false ,
    disabledDates ,
    disabledMonths ,
    disabledWeekdays ,
    disabledYears ,
    max ,
    min ,
    mode = SINGLE ,
    months = 1 ,
    onChange : onChangeFromProps ,
    path = 'components.calendar' ,
    shortcuts = false ,
    value : valueFromProps ,
    weekStartsOn ,
    ...rest
}) =>
{
    const { lang } = useLang() ;

    const { shortcuts : shortcutLabels } = useI18n( path , NO_LOCALE , false ) ;

    const isRange = mode === RANGE ;

    // Responsive month count (auto: 2 on md+, 1 below).
    const isMdUp     = useBreakpoint( 'md' , { scaled : true } ) ;
    const row        = rows[ useScaledBreakpoint( ROW ) ] ;
    const monthCount = months === 'auto' ? ( isMdUp ? 2 : 1 ) : ( Number( months ) === 2 ? 2 : 1 ) ;

    const [ rawValue , setRawValue ] = useValue( defaultValue , valueFromProps , onChangeFromProps ) ;
    const selected = isRange ? ( rawValue ?? EMPTY_RANGE ) : ( rawValue ?? null ) ;

    const fromDay   = isRange && selected.from ? dayjs( selected.from ) : null ;
    const toDay     = isRange && selected.to   ? dayjs( selected.to )   : null ;
    const singleDay = !isRange && selected     ? dayjs( selected )      : null ;

    const [ hovered , setHovered ] = useState( null ) ;

    const anchorTime = isRange
        ? ( selected.from ? +new Date( selected.from ) : null )
        : ( selected ? +new Date( selected ) : null ) ;

    const [ viewMonth , setViewMonth ] = useState( () => dayjs( anchorTime ?? defaultMonth ?? undefined ).startOf( 'month' ) ) ;

    // Quick month / year navigation : which month column (if any) has its picker
    // open, the kind of grid, and the working year / 12-year page. `null` index =
    // every column shows its days.
    const [ pickerIndex   , setPickerIndex   ] = useState( null ) ;
    const [ pickerKind    , setPickerKind    ] = useState( MONTHS_VIEW ) ;
    const [ pickerYear    , setPickerYear    ] = useState( () => dayjs( anchorTime ?? defaultMonth ?? undefined ).year() ) ;
    const [ yearPageStart , setYearPageStart ] = useState( () => dayjs( anchorTime ?? defaultMonth ?? undefined ).year() - 4 ) ;

    // Bring the anchor's month into view when the value changes — but only when it
    // is not already visible, so picking a range endpoint in the second month of a
    // dual view never makes the calendar jump.
    useEffect( () =>
    {
        if ( !anchorTime )
        {
            return ;
        }
        const a = dayjs( anchorTime ).startOf( 'month' ) ;
        setViewMonth( ( m ) =>
        {
            const last    = m.add( monthCount - 1 , 'month' ) ;
            const visible = !a.isBefore( m , 'month' ) && !a.isAfter( last , 'month' ) ;
            return visible ? m : a ;
        } ) ;
    }
    , [ anchorTime , monthCount ] ) ;

    const minDay = useMemo( () => ( min ? dayjs( min ).startOf( 'day' ) : null ) , [ min ] ) ;
    const maxDay = useMemo( () => ( max ? dayjs( max ).startOf( 'day' ) : null ) , [ max ] ) ;

    // A stable region, tagged only when asked : without `animate` this is a plain
    // Fragment and no transition is ever started.
    const Frame      = animate ? ViewTransition : Fragment ;
    const frameProps = animate ? { update : MONTH_UPDATE } : {} ;

    // Arrow navigation. The transition type is what tells the stylesheet which way
    // the reader is going ; without `animate` the state is set plainly, so nothing
    // is marked as a Transition and nothing animates.
    const goMonths = ( delta ) =>
    {
        const move = () => setViewMonth( ( m ) => m.add( delta , 'month' ) ) ;

        if ( !animate )
        {
            move() ;
            return ;
        }

        startTransition( () =>
        {
            addTransitionType( delta < 0 ? PREVIOUS : NEXT ) ;
            move() ;
        } ) ;
    } ;

    // Quick-navigation handlers, per month column. Picking a month sets the anchor
    // so the picked month lands in the column it was opened from (in a dual view
    // the right column is anchor + 1). The years grid chains into the months grid
    // (years → month → day).
    const slotMonth  = ( index ) => viewMonth.add( index , 'month' ) ;
    const openMonths = ( index ) => { setPickerIndex( index ) ; setPickerKind( MONTHS_VIEW ) ; setPickerYear( slotMonth( index ).year() ) ; } ;
    const openYears  = ( index , fromYear ) => { setPickerIndex( index ) ; setPickerKind( YEARS_VIEW ) ; setYearPageStart( ( fromYear ?? slotMonth( index ).year() ) - 4 ) ; } ;
    const pickMonth  = ( m ) => { setViewMonth( dayjs( new Date( pickerYear , m , 1 ) ).subtract( pickerIndex , 'month' ) ) ; setPickerIndex( null ) ; } ;
    const pickYear   = ( y ) => { setPickerYear( y ) ; setPickerKind( MONTHS_VIEW ) ; } ;

    // Every rule that makes a cell non-selectable, resolved in one place : the
    // min/max bounds, the blocked weekdays / months / years and the blackout
    // dates. Each getter also says which rule matched, so the theme can mute a
    // week-end without striking it through like an exceptional blackout day.
    const { getDayReason , getMonthReason , getYearReason } = useMemo
    (
        () => createDisabledModel({ disabledDates , disabledWeekdays , disabledMonths , disabledYears , minDay , maxDay , deriveEmptyMonths }) ,
        [ disabledDates , disabledWeekdays , disabledMonths , disabledYears , minDay , maxDay , deriveEmptyMonths ]
    ) ;

    const isDisabled = ( day ) => getDayReason( day ) !== null ;

    // Furthest day reachable from `from` toward `end` without crossing a blocked
    // day (so a range can never span one, unless `allowDisabledInRange`). `from`
    // is assumed selectable. The span is bounded by the visible months → cheap.
    const capTowardBlock = ( from , end ) =>
    {
        if ( !from || !end || allowDisabledInRange )
        {
            return end ;
        }
        const step = end.isBefore( from , 'day' ) ? -1 : 1 ;
        let cursor = from ;
        while ( !cursor.isSame( end , 'day' ) )
        {
            const nextDay = cursor.add( step , 'day' ) ;
            if ( isDisabled( nextDay ) )
            {
                break ;
            }
            cursor = nextDay ;
        }
        return cursor ;
    } ;

    const shortcutItems = useMemo( () =>
    {
        if ( shortcuts === true )
        {
            return isRange ? getRangeShortcuts( shortcutLabels ) : getSingleShortcuts( shortcutLabels ) ;
        }
        return Array.isArray( shortcuts ) ? shortcuts : [] ;
    }
    , [ shortcuts , shortcutLabels , isRange ] ) ;

    const applyShortcut = ( item ) =>
    {
        setRawValue( typeof item.value === 'function' ? item.value() : item.value ) ;
        setHovered( null ) ;
    } ;

    const handlePick = day =>
    {
        if ( isDisabled( day ) )
        {
            return ;
        }

        if ( !isRange )
        {
            // Re-clicking the selected day clears it (when clearable).
            if ( clearable && singleDay && day.isSame( singleDay , 'day' ) )
            {
                setRawValue( null ) ;
                return ;
            }
            setRawValue( day.toDate() ) ;
            return ;
        }

        // Re-clicking an endpoint clears the whole range (when clearable).
        if ( clearable && ( ( fromDay && day.isSame( fromDay , 'day' ) ) || ( toDay && day.isSame( toDay , 'day' ) ) ) )
        {
            setRawValue({ from : null , to : null }) ;
            setHovered( null ) ;
            return ;
        }

        // Range : start a new range, or complete the open one (swapping if needed).
        if ( !fromDay || ( fromDay && toDay ) )
        {
            setRawValue({ from : day.toDate() , to : null }) ;
            setHovered( null ) ;
            return ;
        }

        // Cap the second endpoint so the range never spans a blocked day (no-op
        // when `allowDisabledInRange`) — commits exactly what the preview showed.
        const end = capTowardBlock( fromDay , day ) ;
        const lo  = end.isBefore( fromDay , 'day' ) ? end : fromDay ;
        const hi  = end.isBefore( fromDay , 'day' ) ? fromDay : end ;
        setRawValue({ from : lo.toDate() , to : hi.toDate() }) ;
        setHovered( null ) ;
    } ;

    const handleHover = ( day ) =>
    {
        if ( isRange && fromDay && !toDay )
        {
            setHovered( day ) ;
        }
    } ;

    // Effective range endpoints (with the live hover preview while picking). The
    // preview stops before the first blocked day (unless `allowDisabledInRange`).
    const previewEnd = ( isRange && fromDay && !toDay && hovered ) ? capTowardBlock( fromDay , hovered ) : toDay ;
    let lo = fromDay ;
    let hi = previewEnd ;
    if ( lo && hi && hi.isBefore( lo , 'day' ) )
    {
        [ lo , hi ] = [ hi , lo ] ;
    }

    const today = dayjs() ;

    const getDayState = ( day , monthAnchor ) =>
    {
        const reason = getDayReason( day ) ;

        const base =
        {
            outside        : !day.isSame( monthAnchor , 'month' ) ,
            disabled       : reason !== null ,
            disabledReason : reason ?? undefined ,
            today          : day.isSame( today , 'day' ) ,
        } ;

        if ( !isRange )
        {
            return { ...base , selected : !!singleDay && day.isSame( singleDay , 'day' ) } ;
        }

        return {
            ...base ,
            rangeStart : !!lo && day.isSame( lo , 'day' ) ,
            rangeEnd   : !!hi && day.isSame( hi , 'day' ) ,
            inRange    : !!lo && !!hi && day.isAfter( lo , 'day' ) && day.isBefore( hi , 'day' ) ,
        } ;
    } ;

    const hasValue = isRange ? !!( selected.from || selected.to ) : !!selected ;

    // Escape clears the selection (when clearable). Stop it here so it doesn't also
    // close a surrounding Modal in the input pickers — a second Escape (no value) will.
    const handleKeyDown = ( event ) =>
    {
        if ( clearable && hasValue && event.key === 'Escape' )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
            setRawValue( isRange ? { from : null , to : null } : null ) ;
            setHovered( null ) ;
        }
    } ;

    // Highlight the shortcut whose value matches the current selection.
    const activeShortcutId = shortcutItems.length === 0 ? null : ( shortcutItems.find( ( item ) =>
    {
        const v = typeof item.value === 'function' ? item.value() : item.value ;
        if ( isRange )
        {
            return !!( v?.from && v?.to && selected.from && selected.to
                && dayjs( v.from ).isSame( selected.from , 'day' )
                && dayjs( v.to ).isSame( selected.to , 'day' ) ) ;
        }
        return !!( v && selected && dayjs( v ).isSame( selected , 'day' ) ) ;
    } )?.id ?? null ) ;

    const monthsArr = Array.from( { length : monthCount } , ( _ , i ) => viewMonth.add( i , 'month' ) ) ;

    // Navigation bounds. Only min / max ever bound navigation : a blocked month or
    // year stays reachable, otherwise the month after it would be too. The rule is
    // simply never to bring into view a month entirely outside the bounds.
    const minYear = minDay ? minDay.year() : null ;
    const maxYear = maxDay ? maxDay.year() : null ;

    const prevMonthDisabled = !!minDay && viewMonth.subtract( 1 , 'month' ).isBefore( minDay , 'month' ) ;
    const nextMonthDisabled = !!maxDay && viewMonth.add( monthCount , 'month' ).isAfter( maxDay , 'month' ) ;

    const prevYearDisabled = minYear !== null && pickerYear - 1 < minYear ;
    const nextYearDisabled = maxYear !== null && pickerYear + 1 > maxYear ;

    // A 12-year page is out when even its last year falls short of the bound.
    const prevPageDisabled = minYear !== null && yearPageStart - 1 < minYear ;
    const nextPageDisabled = maxYear !== null && yearPageStart + 12 > maxYear ;

    return (
        // The two bounds travel as **CSS variables on the root**, never as
        // generated classes : a class carrying a computed length would have to
        // survive the scanner that emits it, and a value coming from a prop never
        // does. A variable is read at paint time and cannot be missed — the same
        // reasoning `Aura` follows for its duration.
        <div
            className = { getCalendarClasses({ className }) }
            onKeyDown = { handleKeyDown }
            { ...rest }
            style     = {{
                '--cal-cell-max' : toLength( cellMax ) ?? CALENDAR_CELL_MAX ,
                '--cal-cell-min' : toLength( cellMin ) ?? CALENDAR_CELL_MIN ,
                ...rest.style ,
            }}
        >
            <div className={ cn( 'flex min-w-0 flex-col gap-3' , row.body ) }>

                { shortcutItems.length > 0 && (
                    <Shortcuts items={ shortcutItems } onSelect={ applyShortcut } activeId={ activeShortcutId } />
                )}

                {/* Wider apart than the 1rem two content-sized months used to need :
                    now that each one fills its half, the space between them is all
                    that tells the eye where one month ends and the next begins. */}
                {/* One stable region whose content changes, rather than a wrapper
                    per column : `update` is what animates a replacement in place,
                    and a keyed element that comes and goes is never tagged. */}
                <Frame { ...frameProps }>
                <div className={ cn( 'flex min-w-0 flex-1 flex-col gap-4' , row.months ) }>
                    { monthsArr.map( ( month , i ) =>
                    {
                        if ( pickerIndex === i && pickerKind === MONTHS_VIEW )
                        {
                            return (
                                <MonthsGrid
                                    key            = { `picker-${ i }` }
                                    year           = { pickerYear }
                                    currentMonth   = { slotMonth( i ).month() }
                                    currentYear    = { slotMonth( i ).year() }
                                    lang           = { lang }
                                    getMonthReason = { getMonthReason }
                                    prevDisabled   = { prevYearDisabled }
                                    nextDisabled   = { nextYearDisabled }
                                    onPick         = { pickMonth }
                                    onPrevYear     = { () => setPickerYear( ( y ) => y - 1 ) }
                                    onNextYear     = { () => setPickerYear( ( y ) => y + 1 ) }
                                    onYearClick    = { () => openYears( i , pickerYear ) }
                                    path           = { path }
                                />
                            ) ;
                        }

                        if ( pickerIndex === i && pickerKind === YEARS_VIEW )
                        {
                            return (
                                <YearsGrid
                                    key           = { `picker-${ i }` }
                                    pageStart     = { yearPageStart }
                                    currentYear   = { slotMonth( i ).year() }
                                    getYearReason = { getYearReason }
                                    prevDisabled  = { prevPageDisabled }
                                    nextDisabled  = { nextPageDisabled }
                                    onPick        = { pickYear }
                                    onPrevPage    = { () => setYearPageStart( ( s ) => s - 12 ) }
                                    onNextPage    = { () => setYearPageStart( ( s ) => s + 12 ) }
                                    path          = { path }
                                />
                            ) ;
                        }

                        return (
                                <MonthGrid
                                    key          = { month.valueOf() }
                                    month        = { month }
                                    lang         = { lang }
                                    showPrev     = { i === 0 }
                                    showNext     = { i === monthCount - 1 }
                                    prevDisabled = { prevMonthDisabled }
                                    nextDisabled = { nextMonthDisabled }
                                    onPrev       = { () => goMonths( -1 ) }
                                    onNext       = { () => goMonths(  1 ) }
                                    getDayState  = { ( day ) => getDayState( day , month ) }
                                    onPick       = { handlePick }
                                    onHover      = { handleHover }
                                    onLeave      = { () => setHovered( null ) }
                                    headerInteractive = { true }
                                    onMonthClick = { () => openMonths( i ) }
                                    onYearClick  = { () => openYears( i ) }
                                    path         = { path }
                                    weekStartsOn = { weekStartsOn }
                                />
                        ) ;
                    } ) }
                </div>
                </Frame>
            </div>
        </div>
    ) ;
} ;

Calendar.displayName = 'Calendar' ;

export default Calendar ;
