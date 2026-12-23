'use client' ;

import { useId } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import { FIELD_ERROR_CLASS , FIELD_HELPER_CLASS } from '../../themes/components/fieldMessage' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import { DD_MM_YYYY }    from '../../helpers/date/dateModes' ;
import moveDateTimeRange , { DEFAULT_RANGE_DURATION } from '../../helpers/date/moveDateTimeRange' ;
import toDate            from '../../helpers/date/toDate' ;

import useValue from '../../hooks/useValue' ;

import DateTimeField from './datetimerange/DateTimeField' ;

const EMPTY = { end : null , start : null } ;

/** Side by side once each field has room for its text and its buttons. */
const COLUMNS      = '@xl:grid-cols-2' ;
const COLUMNS_LONG = '@3xl:grid-cols-2' ;

const sameDate = ( date , other ) => ( date?.getTime() ?? null ) === ( other?.getTime() ?? null ) ;

/**
 * A start and an end, each a day and an hour, typed in two masked fields.
 *
 * The value is a pair of dates, not a text. It changes when a field is left, or on
 * Enter — never while an hour is half typed, and never when the page opens.
 *
 * **The start carries the range, the end changes its length.** A new start takes the
 * end along ; a new end placed before the start takes the start back. See
 * {@link module:helpers/date/moveDateTimeRange}, which holds the rule.
 *
 * @module components/inputs/InputDateTimeRange
 *
 * @param {Object}  props
 * @param {boolean} [props.adjust=true] - Keep the pair in order. `false` : the other end never moves, and an end that does not follow the start is an error.
 * @param {boolean} [props.ampm=false] - 12-hour time, with an AM / PM button.
 * @param {string}  [props.className] - Extra classes for the group.
 * @param {boolean} [props.clearable=true] - A button to empty each end.
 * @param {{ start?: Date|number|string, end?: Date|number|string }} [props.defaultValue] - Initial pair (uncontrolled).
 * @param {boolean} [props.disabled=false]
 * @param {?number} [props.duration=60] - Minutes between the start and the end proposed when there is none ; `null` proposes nothing, for an end that is optional.
 * @param {string}  [props.endError] - Error under the end.
 * @param {string}  [props.endLabel] - Label of the end. Defaults to the i18n one.
 * @param {Object}  [props.endProps] - More props for the `Input` of the end (`id`, `name`, `actions`…).
 * @param {string}  [props.error] - Error under the two fields.
 * @param {string}  [props.helper] - Help under the two fields.
 * @param {string}  [props.label] - Name of the group.
 * @param {Date}    [props.max] - Latest moment, hour included. What is typed after it is brought back to it.
 * @param {Date}    [props.min] - Earliest moment, hour included.
 * @param {string}  [props.mode='dd/mm/yyyy'] - Date mode (see `dateModes`).
 * @param {(range: { start: ?Date, end: ?Date }) => void} [props.onChange] - Called with the pair when one of its dates changes.
 * @param {string}  [props.path='components.picker.dateTimeRange'] - i18n path of the labels.
 * @param {boolean} [props.readOnly=false]
 * @param {boolean} [props.required=false] - Both fields are required.
 * @param {string}  [props.separator='/'] - Date separator.
 * @param {boolean} [props.showIcon=true] - The clock at the left of each field.
 * @param {import('../../themes/sizing/sizes').Size} [props.size]
 * @param {string}  [props.startError] - Error under the start.
 * @param {string}  [props.startLabel] - Label of the start. Defaults to the i18n one.
 * @param {Object}  [props.startProps] - More props for the `Input` of the start.
 * @param {boolean} [props.useSeconds=false] - The seconds too.
 * @param {{ start: ?(Date|number|string), end: ?(Date|number|string) }} [props.value] - Controlled pair. A `Date`, milliseconds or an ISO text for each.
 * @param {Object}  props.rest - Everything else goes to the group.
 *
 * @example
 * ```jsx
 * const [ slot , setSlot ] = useState( { start : null , end : null } ) ;
 *
 * <InputDateTimeRange label="Slot" value={ slot } onChange={ setSlot } />
 * ```
 *
 * @example
 * ```jsx
 * // The end is optional, and nothing starts in the past.
 * <InputDateTimeRange duration={ null } min={ now } value={ slot } onChange={ setSlot } />
 * ```
 */
const InputDateTimeRange =
({
    adjust = true ,
    ampm = false ,
    className ,
    clearable = true ,
    defaultValue = EMPTY ,
    disabled = false ,
    duration = DEFAULT_RANGE_DURATION ,
    endError ,
    endLabel ,
    endProps ,
    error ,
    helper ,
    label ,
    max ,
    min ,
    mode = DD_MM_YYYY ,
    onChange ,
    path = 'components.picker.dateTimeRange' ,
    readOnly = false ,
    required = false ,
    separator = '/' ,
    showIcon = true ,
    size ,
    startError ,
    startLabel ,
    startProps ,
    useSeconds = false ,
    value : valueFromProps ,
    ...rest
}) =>
{
    const {
        clearEnd   = 'Clear the end' ,
        clearStart = 'Clear the start' ,
        end        : endFromI18n   = 'End' ,
        incomplete = 'This date is not complete' ,
        meridiem   = 'Morning or afternoon' ,
        reversed   = 'The end must follow the start' ,
        start      : startFromI18n = 'Start' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const id        = useId() ;
    const labelId   = `${ id }-label` ;
    const messageId = `${ id }-message` ;

    const [ value , setValue ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const range = { end : toDate( value?.end ) , start : toDate( value?.start ) } ;

    const move = change =>
    {
        const next = moveDateTimeRange( range , change , { adjust , duration , max , min } ) ;

        if ( !sameDate( next.start , range.start ) || !sameDate( next.end , range.end ) )
        {
            setValue( next ) ;
        }
    } ;

    const isReversed = Boolean( range.start && range.end && range.end.getTime() <= range.start.getTime() ) ;

    const common =
    {
        ampm , clearable , disabled , mode , readOnly , required , separator , showIcon , size , useSeconds ,
        incompleteLabel : incomplete ,
        meridiemLabel   : meridiem ,
    } ;

    const message = error || helper ;

    return (
        <fieldset
            { ...rest }
            aria-describedby = { message ? messageId : undefined }
            aria-labelledby  = { label ? labelId : undefined }
            className        = { cn( 'flex w-full min-w-0 flex-col gap-2' , className ) }
        >
            { label && <span className="font-medium" id={ labelId }>{ label }</span> }

            <div className="@container">
                <div className={ cn( 'grid grid-cols-1 gap-3' , ampm || useSeconds ? COLUMNS_LONG : COLUMNS ) }>
                    <DateTimeField
                        { ...common }
                        clearLabel = { clearStart }
                        error      = { startError }
                        label      = { startLabel ?? startFromI18n }
                        { ...startProps }
                        onCommit   = { start => move( { start } ) }
                        value      = { range.start }
                    />
                    <DateTimeField
                        { ...common }
                        clearLabel = { clearEnd }
                        error      = { endError ?? ( isReversed ? reversed : undefined ) }
                        label      = { endLabel ?? endFromI18n }
                        { ...endProps }
                        onCommit   = { end => move( { end } ) }
                        value      = { range.end }
                    />
                </div>
            </div>

            { message && <p className={ error ? FIELD_ERROR_CLASS : FIELD_HELPER_CLASS } id={ messageId }>{ message }</p> }
        </fieldset>
    ) ;
} ;

InputDateTimeRange.displayName = 'InputDateTimeRange' ;

export default InputDateTimeRange ;
