'use client' ;

import { useState } from 'react' ;

import Container from '@/display/Container' ;

import InputDateTimeRange       from '@/components/inputs/InputDateTimeRange' ;
import InputDateTimeRangePicker from '@/components/inputs/InputDateTimeRangePicker' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import clockDuration         from '@/helpers/date/clockDuration' ;
import formatDateTimeForMode from '@/helpers/date/formatDateTimeForMode' ;
import formatDuration        from '@/helpers/date/formatDuration' ;

import Heading from './Heading' ;

/** The day of every example : a fixed one, so that the page says the same on the server. */
const at = ( hour , minute = 0 , day = 28 ) => new Date( 2026 , 11 , day , hour , minute ) ;

/** What the parent holds, and how long it lasts. */
const Reading = ( { value } ) =>
{
    const { lang } = useLang() ;

    const { end , start } = value ;

    return (
        <p className="text-sm opacity-70">
            <span className="font-mono">{ formatDateTimeForMode( start ) || '—' } → { formatDateTimeForMode( end ) || '—' }</span>
            { start && end && end > start && <span> · { formatDuration( clockDuration( start , end ) , lang ) }</span> }
        </p>
    ) ;
} ;

/** One example : its field, controlled, and the pair it gives. */
const Example = ( { Field = InputDateTimeRangePicker , initial = { end : null , start : null } , ...props } ) =>
{
    const [ value , setValue ] = useState( initial ) ;

    return (
        <div className="flex flex-col gap-2">
            <Field { ...props } onChange={ setValue } value={ value } />
            <Reading value={ value } />
        </div>
    ) ;
} ;

/**
 * Showcase for InputDateTimeRangePicker, and for its two fields alone,
 * InputDateTimeRange : a start and an end, each a day and an hour.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.dates.dateTimeRange'] - Dot notation path to the demo locale.
 */
const DateTimeRangeDemo = ( { path = 'demo.dates.dateTimeRange' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <Heading { ...t.picker } />

            <Example
                { ...t.slot }
                initial    = { { start : at( 14 ) , end : at( 15 ) } }
                minuteStep = { 5 }
            />

            <Example { ...t.empty } />

            <Example
                { ...t.optional }
                duration   = { null }
                minuteStep = { 15 }
            />

            <Example
                { ...t.bounds }
                initial = { { start : at( 16 ) , end : at( 17 ) } }
                max     = { at( 18 ) }
                min     = { at( 9 ) }
            />

            <Example
                { ...t.free }
                adjust  = { false }
                initial = { { start : at( 14 ) , end : at( 13 ) } }
            />

            <Example
                { ...t.ampm }
                ampm
                initial = { { start : at( 14 ) , end : at( 15 ) } }
                mode    = "mm/dd/yyyy"
            />

            <Example
                { ...t.working }
                disabledWeekdays = { [ 'sat' , 'sun' ] }
                initial          = { { start : at( 14 ) , end : at( 15 ) } }
                minuteStep       = { 15 }
                strict
            />

            <Example
                { ...t.days }
                display    = "modal"
                initial    = { { start : at( 14 ) , end : at( 10 , 0 , 31 ) } }
                minuteStep = { 15 }
            />

            <Heading { ...t.fields } />

            <Example
                { ...t.typed }
                Field   = { InputDateTimeRange }
                initial = { { start : at( 14 ) , end : at( 15 ) } }
            />

        </Container>
    ) ;
} ;

export default DateTimeRangeDemo ;
