'use client' ;

import useLang from '../../../contexts/lang/useLang' ;

import buildDateTime  from '../../../helpers/date/buildDateTime' ;
import clockDuration  from '../../../helpers/date/clockDuration' ;
import dayjs          from '../../../helpers/date/configureDayjs' ;
import formatDuration from '../../../helpers/date/formatDuration' ;
import splitDateTime  from '../../../helpers/date/splitDateTime' ;

import formatDateTimeForMode from '../../../helpers/date/formatDateTimeForMode' ;

import { AM } from '../../../helpers/time/meridies' ;

import SegmentedControl from '../../SegmentedControl' ;
import Calendar         from '../../dates/Calendar' ;
import TimeColumns      from '../../times/TimeColumns' ;

import { END , START } from './ends' ;

import cn                  from '../../../themes/helpers/cn' ;
import useScaledBreakpoint from '../../../themes/hooks/useScaledBreakpoint' ;

import rows , { ROW } from '../../dates/calendar/rows' ;

const NONE = '—' ;

const sameDay = ( date , other ) => Boolean( date && other ) && dayjs( date ).isSame( other , 'day' ) ;

/** A day of the calendar, at the hour of a date. */
const onDay = ( day , date ) =>
{
    const next = new Date( date ) ;
    next.setFullYear( day.getFullYear() , day.getMonth() , day.getDate() ) ;
    return next ;
} ;

/**
 * The content of the panel of an {@link module:components/inputs/InputDateTimeRangePicker} :
 * one tab per end, its day and its hour, and the length of the range.
 *
 * @module components/inputs/datetimerange/RangePanel
 *
 * @param {Object}  props
 * @param {boolean} [props.ampm=false]
 * @param {Object}  [props.calendarProps]
 * @param {{ start : ?Date , end : ?Date }} props.draft
 * @param {string}  [props.error] - Said in the place of the length.
 * @param {(date: Date) => boolean} [props.isBlocked] - A day the calendar does not offer.
 * @param {{ duration : string , end : string , name : string , start : string }} props.labels
 * @param {?Date}   [props.max]
 * @param {?Date}   [props.min]
 * @param {number}  [props.minuteStep=1]
 * @param {(change: (date: Date) => Date) => void} props.onPick
 * @param {(tab: string) => void} props.onTab
 * @param {number}  [props.secondStep=1]
 * @param {string}  props.tab
 * @param {boolean} [props.useSeconds=false]
 */
const RangePanel =
({
    ampm = false ,
    calendarProps ,
    draft ,
    error ,
    isBlocked = () => false ,
    labels ,
    max ,
    min ,
    minuteStep = 1 ,
    onPick ,
    onTab ,
    secondStep = 1 ,
    tab ,
    useSeconds = false ,
}) =>
{
    const row = rows[ useScaledBreakpoint( ROW ) ] ;

    const { lang } = useLang() ;

    const { end , start } = draft ;

    const date = draft[ tab ] ;

    const { meridiem , timePart } = splitDateTime( formatDateTimeForMode( date , { ampm , useSeconds } ) ) ;

    const hours = `${ ampm ? 'hh' : 'HH' }:mm${ useSeconds ? ':ss' : '' }${ ampm ? ' A' : '' }` ;
    const write = ( moment , pattern ) => ( moment ? dayjs( moment ).locale( lang ).format( pattern ) : NONE ) ;
    const day   = `ddd D MMM · ${ hours }` ;

    const item = ( key , label , text ) => (
    {
        key ,
        label : (
            <>
                <span className="text-xs font-normal">{ label }</span>
                <span className="text-sm">{ text }</span>
            </>
        ) ,
    } ) ;

    const pickNow = now =>
    {
        const next = new Date( now ) ;
        next.setSeconds( useSeconds ? now.getSeconds() : 0 , 0 ) ;
        onPick( () => next ) ;
    } ;

    return (
        <div className="flex min-h-0 flex-col gap-3">

            <SegmentedControl
                ariaLabel     = { labels.name }
                className     = "w-full shrink-0"
                itemClassName = "h-auto min-w-0 flex-1 flex-col gap-0 px-2 py-1"
                items         =
                { [
                    item( START , labels.start , write( start , day ) ) ,
                    item( END   , labels.end   , write( end , sameDay( start , end ) ? hours : day ) ) ,
                ] }
                onChange      = { onTab }
                value         = { tab }
            />

            {/* On a small screen this part alone scrolls : the ends, the length and the buttons stay in view. */}
            <div className={ cn( 'flex min-h-0 flex-col gap-4 overflow-y-auto' , row.beside ) }>
                <Calendar
                    max = { max }
                    min = { min }
                    { ...calendarProps }
                    mode     = "single"
                    onChange = { chosen =>
                    {
                        if ( chosen )
                        {
                            onPick( current => onDay( chosen , current ) ) ;
                        }
                    } }
                    value    = { date }
                />
                <TimeColumns
                    ampm             = { ampm }
                    isNowDisabled    = { now => isBlocked( now ) || dayjs( now ).isBefore( min ?? now , 'minute' ) || dayjs( now ).isAfter( max ?? now , 'minute' ) }
                    max              = { sameDay( date , max ) ? max : undefined }
                    meridiem         = { ampm ? meridiem : undefined }
                    min              = { sameDay( date , min ) ? min : undefined }
                    minuteStep       = { minuteStep }
                    onChange         = { time => onPick( current => buildDateTime( current , time , { ampm , meridiem : splitDateTime( formatDateTimeForMode( current , { ampm } ) ).meridiem } ) ) }
                    onChangeMeridiem = { half => onPick( current => buildDateTime( current , splitDateTime( formatDateTimeForMode( current , { ampm : true , useSeconds : true } ) ).timePart , { ampm : true , meridiem : half ?? AM } ) ) }
                    onNow            = { pickNow }
                    secondStep       = { secondStep }
                    showNow          = { tab === START }
                    useSeconds       = { useSeconds }
                    value            = { timePart }
                />
            </div>

            <p className={ error ? 'min-h-5 shrink-0 text-sm text-error' : 'min-h-5 shrink-0 text-sm' } role="status">
                { error ?? ( start && end ? `${ labels.duration } : ${ formatDuration( clockDuration( start , end ) , lang ) }` : null ) }
            </p>

        </div>
    ) ;
} ;

RangePanel.displayName = 'RangePanel' ;

export default RangePanel ;
