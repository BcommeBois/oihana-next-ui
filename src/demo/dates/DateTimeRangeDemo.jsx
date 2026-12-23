'use client' ;

import { useState } from 'react' ;

import Container from '@/display/Container' ;

import InputDateTimeRange from '@/components/inputs/InputDateTimeRange' ;

import useLang from '@/contexts/lang/useLang' ;

import formatDateTimeForMode from '@/helpers/date/formatDateTimeForMode' ;
import formatDuration        from '@/helpers/date/formatDuration' ;

/** The day of every example : a fixed one, so that the page says the same on the server. */
const at = ( hour , minute = 0 ) => new Date( 2026 , 11 , 28 , hour , minute ) ;

/** What the parent holds, and how long it lasts. */
const Reading = ( { value } ) =>
{
    const { lang } = useLang() ;

    const { end , start } = value ;

    return (
        <p className="text-sm opacity-70">
            <span className="font-mono">{ formatDateTimeForMode( start ) || '—' } → { formatDateTimeForMode( end ) || '—' }</span>
            { start && end && end > start && <span> · { formatDuration( end - start , lang ) }</span> }
        </p>
    ) ;
} ;

/** One example : its field, controlled, and the pair it gives. */
const Example = ( { initial = { end : null , start : null } , ...props } ) =>
{
    const [ value , setValue ] = useState( initial ) ;

    return (
        <div className="flex flex-col gap-2">
            <InputDateTimeRange { ...props } onChange={ setValue } value={ value } />
            <Reading value={ value } />
        </div>
    ) ;
} ;

/**
 * Showcase for InputDateTimeRange : a start and an end, each a day and an hour.
 */
const DateTimeRangeDemo = () =>
(
    <Container className="flex flex-col gap-8 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

        <h2 className="text-3xl font-bold">Input date-time range</h2>
        <p className="text-sm opacity-70 -mt-4">
            A start and an end, typed in two masked fields. The value is a pair of dates,
            <span className="font-mono"> { '{ start , end }' }</span>, given when a field is left or on Enter.
            <strong> The start carries the range, the end changes its length </strong> : move the start and the
            end follows ; put the end before the start and the start goes back.
        </p>

        <Example
            helper  = "Type 14:30 over the start, then leave the field : the end becomes 15:30."
            initial = { { start : at( 14 ) , end : at( 15 ) } }
            label   = "Slot"
        />

        <Example
            helper = "Empty : an end is proposed one hour after the start."
            label  = "Nothing chosen yet"
        />

        <Example
            duration = { null }
            helper   = "duration={ null } — nothing is proposed, the end may stay empty."
            label    = "Optional end"
        />

        <Example
            helper  = "Between 9:00 and 18:00 on 28/12/2026 : an hour outside comes back to the nearest one."
            initial = { { start : at( 16 ) , end : at( 17 ) } }
            label   = "With min and max"
            max     = { at( 18 ) }
            min     = { at( 9 ) }
        />

        <Example
            adjust  = { false }
            helper  = "adjust={ false } — each end moves alone, and an end that does not follow is an error."
            initial = { { start : at( 14 ) , end : at( 13 ) } }
            label   = "Without adjustment"
        />

        <Example
            ampm
            initial = { { start : at( 14 ) , end : at( 15 ) } }
            label   = "12-hour time"
            mode    = "mm/dd/yyyy"
        />

    </Container>
) ;

export default DateTimeRangeDemo ;
