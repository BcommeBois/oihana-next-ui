'use client' ;

import { useRef , useState } from 'react' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import dayjs    from '../../helpers/date/configureDayjs' ;
import toDate   from '../../helpers/date/toDate' ;

import { DEFAULT_RANGE_DURATION } from '../../helpers/date/moveDateTimeRange' ;

import useDisabledModel from '../../hooks/useDisabledModel' ;
import useValue         from '../../hooks/useValue' ;

import Popover from '../Popover' ;

import InputDateTimeRange from './InputDateTimeRange' ;

import { END , START } from './datetimerange/ends' ;
import RangePanel      from './datetimerange/RangePanel' ;
import useRangePanel   from './datetimerange/useRangePanel' ;

/** The size the panel is expected to have, to choose the side it opens on. */
const PANEL_WIDTH  = 510 ;
const PANEL_HEIGHT = 550 ;

/** A column more : AM / PM, or the seconds. */
const COLUMN_WIDTH = 64 ;

/** The content shrinks, not the buttons below it. As a modal, `Popover` wraps it in one more box. */
const PANEL_CLASS = 'flex max-h-[calc(100dvh-1.5rem)] flex-col *:first:flex *:first:min-h-0 *:first:flex-col' ;

const EMPTY = { end : null , start : null } ;

const keyOf = ( { end , start } ) => `${ start?.getTime() }|${ end?.getTime() }` ;

/**
 * A start and an end, each a day and an hour : the two fields of
 * {@link module:components/inputs/InputDateTimeRange}, and one panel to choose them.
 *
 * Each field opens the panel on its own tab, and one goes from an end to the other
 * without closing it. The length of the range is written under the hours. The fields
 * change on « Apply » only : « Cancel », Escape and a click outside leave them.
 *
 * An empty range opens on the next quarter of an hour, so a click on a day always
 * gives an hour too.
 *
 * It needs a `LangProvider` once open, as `Calendar` does.
 *
 * @module components/inputs/InputDateTimeRangePicker
 *
 * @param {Object}  props
 * @param {boolean} [props.adjust=true] - Keep the pair in order. See {@link module:components/inputs/InputDateTimeRange}.
 * @param {boolean} [props.ampm=false] - 12-hour time.
 * @param {string}  [props.applyLabel] - Defaults to the one of `Popover`.
 * @param {Object}  [props.calendarProps] - More props for the `Calendar` (`shortcuts`, `weekStartsOn`…). Its mode, its value and its `onChange` cannot be replaced.
 * @param {string}  [props.cancelLabel] - Defaults to the one of `Popover`.
 * @param {{ start?: Date|number|string, end?: Date|number|string }} [props.defaultValue] - Initial pair (uncontrolled).
 * @param {boolean} [props.disabled=false]
 * @param {Date|{from?:Date,to?:Date}|Array|((date:Date)=>boolean)} [props.disabledDates] - Blocked days.
 * @param {string}  [props.disabledLabel] - Error of a day that is blocked, with `strict`.
 * @param {number|{year?:number,month:number}|Array|((year:number,month:number)=>boolean)} [props.disabledMonths] - Blocked months.
 * @param {number|string|Array<number|string>} [props.disabledWeekdays] - Blocked weekdays.
 * @param {number|{from?:number,to?:number}|Array|((year:number)=>boolean)} [props.disabledYears] - Blocked years.
 * @param {'responsive'|'dropdown'|'modal'} [props.display='responsive'] - How the panel opens.
 * @param {?number} [props.duration=60] - Minutes between the start and the end proposed when there is none ; `null` proposes nothing.
 * @param {string}  [props.endError] - Error under the end.
 * @param {string}  [props.endLabel]
 * @param {Object}  [props.endProps] - More props for the `Input` of the end.
 * @param {string}  [props.label] - Name of the group, and of the panel.
 * @param {Date}    [props.max] - Latest moment, hour included.
 * @param {Date}    [props.min] - Earliest moment, hour included.
 * @param {number}  [props.minuteStep=1] - Minutes between two choices. What is typed is not rounded.
 * @param {(range: { start: ?Date, end: ?Date }) => void} [props.onChange] - Called with the pair when one of its dates changes.
 * @param {(range: { start: ?Date, end: ?Date }) => void} [props.onDisabledDate] - Called instead of `onChange` when `strict` refuses a pair.
 * @param {string}  [props.path='components.picker.dateTimeRange'] - i18n path of the labels.
 * @param {number}  [props.secondStep=1]
 * @param {string}  [props.startError] - Error under the start.
 * @param {string}  [props.startLabel]
 * @param {Object}  [props.startProps] - More props for the `Input` of the start.
 * @param {boolean} [props.strict=false] - Refuse a pair whose start or end falls on a blocked day, typed or carried there by the other end. The text stays, with an error.
 * @param {boolean} [props.useSeconds=false]
 * @param {{ start: ?(Date|number|string), end: ?(Date|number|string) }} [props.value] - Controlled pair.
 * @param {Object}  props.rest - Everything else goes to `InputDateTimeRange` (`clearable`, `error`, `helper`, `mode`, `readOnly`, `required`, `separator`, `size`…).
 *
 * @example
 * ```jsx
 * const [ slot , setSlot ] = useState( { start : null , end : null } ) ;
 *
 * <InputDateTimeRangePicker label="Slot" minuteStep={ 5 } value={ slot } onChange={ setSlot } />
 * ```
 *
 * @example
 * ```jsx
 * // Never on a Sunday, whether it is clicked or typed.
 * <InputDateTimeRangePicker disabledWeekdays="sun" strict value={ slot } onChange={ setSlot } />
 * ```
 */
const InputDateTimeRangePicker =
({
    adjust = true ,
    ampm = false ,
    applyLabel ,
    calendarProps ,
    cancelLabel ,
    defaultValue = EMPTY ,
    disabled = false ,
    disabledDates ,
    disabledLabel ,
    disabledMonths ,
    disabledWeekdays ,
    disabledYears ,
    display = 'responsive' ,
    duration = DEFAULT_RANGE_DURATION ,
    endError ,
    endLabel ,
    endProps ,
    label ,
    max ,
    min ,
    minuteStep = 1 ,
    onChange ,
    onDisabledDate ,
    path = 'components.picker.dateTimeRange' ,
    secondStep = 1 ,
    startError ,
    startLabel ,
    startProps ,
    strict = false ,
    useSeconds = false ,
    value : valueFromProps ,
    ...rest
}) =>
{
    const {
        disabled  : disabledFromI18n = 'This date is not available' ,
        duration  : durationLabel    = 'Duration' ,
        end       : endFromI18n      = 'End' ,
        name      = 'Start and end' ,
        openEnd   = 'Choose the end' ,
        openStart = 'Choose the start' ,
        reversed  = 'The end must follow the start' ,
        start     : startFromI18n    = 'Start' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const startRef = useRef( null ) ;
    const endRef   = useRef( null ) ;

    const [ rawValue , setValue ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const value = { end : toDate( rawValue?.end ) , start : toDate( rawValue?.start ) } ;

    // A pair `strict` refused stays on screen, until the value is another one.
    const [ refused , setRefused ] = useState( null ) ;

    if ( refused && refused.key !== keyOf( value ) )
    {
        setRefused( null ) ;
    }

    const shown = refused?.range ?? value ;

    const blocks = { disabledDates , disabledMonths , disabledWeekdays , disabledYears } ;

    const { isDayDisabled } = useDisabledModel( blocks ) ;

    const isBlocked = date => Boolean( date ) && isDayDisabled( dayjs( date ) ) ;
    const refuses   = date => strict && isBlocked( date ) ;

    const { close , draft , isOpen , open , opener , pick , show , tab } =
        useRangePanel( { adjust , duration , isBlocked , max , min , minuteStep , value : shown } ) ;

    const submit = range =>
    {
        if ( refuses( range.start ) || refuses( range.end ) )
        {
            setRefused( { key : keyOf( value ) , range } ) ;
            onDisabledDate?.( range ) ;
            return ;
        }

        setRefused( null ) ;

        if ( keyOf( range ) !== keyOf( value ) )
        {
            setValue( range ) ;
        }
    } ;

    const apply = () =>
    {
        submit( draft ) ;
        close() ;
    } ;

    const disabledText = disabledLabel ?? disabledFromI18n ;

    const isReversed = Boolean( draft.start && draft.end && draft.end.getTime() <= draft.start.getTime() ) ;
    const isRefused  = refuses( draft.start ) || refuses( draft.end ) ;

    let draftError ;

    if ( isRefused )
    {
        draftError = disabledText ;
    }
    else if ( isReversed )
    {
        draftError = reversed ;
    }

    return (
        <>
            <InputDateTimeRange
                { ...rest }
                adjust     = { adjust }
                ampm       = { ampm }
                disabled   = { disabled }
                duration   = { duration }
                endError   = { refuses( shown.end ) ? disabledText : endError }
                endLabel   = { endLabel }
                endProps   = { { ...endProps , expanded : opener === END , fieldRef : endRef , onOpen : () => open( END ) , openLabel : openEnd } }
                label      = { label }
                max        = { max }
                min        = { min }
                onChange   = { submit }
                path       = { path }
                startError = { refuses( shown.start ) ? disabledText : startError }
                startLabel = { startLabel }
                startProps = { { ...startProps , expanded : opener === START , fieldRef : startRef , onOpen : () => open( START ) , openLabel : openStart } }
                useSeconds = { useSeconds }
                value      = { shown }
            />

            <Popover
                anchorRef      = { opener === END ? endRef : startRef }
                applyDisabled  = { isRefused || isReversed }
                applyLabel     = { applyLabel }
                ariaLabel      = { label ?? name }
                autoPosition
                cancelLabel    = { cancelLabel }
                display        = { display }
                isOpen         = { isOpen }
                onApply        = { apply }
                onCancel       = { close }
                onClose        = { close }
                panelClassName = { PANEL_CLASS }
                panelHeight    = { PANEL_HEIGHT }
                panelWidth     = { PANEL_WIDTH + ( ampm ? COLUMN_WIDTH : 0 ) + ( useSeconds ? COLUMN_WIDTH : 0 ) }
                showFooter
            >
                { isOpen && (
                    <RangePanel
                        ampm          = { ampm }
                        calendarProps = { { ...blocks , ...calendarProps } }
                        draft         = { draft }
                        error         = { draftError }
                        isBlocked     = { isBlocked }
                        labels        = { { duration : durationLabel , end : endLabel ?? endFromI18n , name , start : startLabel ?? startFromI18n } }
                        max           = { max }
                        min           = { min }
                        minuteStep    = { minuteStep }
                        onPick        = { pick }
                        onTab         = { show }
                        secondStep    = { secondStep }
                        tab           = { tab }
                        useSeconds    = { useSeconds }
                    />
                ) }
            </Popover>
        </>
    ) ;
} ;

InputDateTimeRangePicker.displayName = 'InputDateTimeRangePicker' ;

export default InputDateTimeRangePicker ;
