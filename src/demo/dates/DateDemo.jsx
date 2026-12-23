'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdCalendarMonth , MdDateRange , MdHistory , MdToday } from 'react-icons/md' ;

import Container from '@/display/Container' ;
import Divider   from '@/components/Divider' ;

import Calendar             from '@/components/dates/Calendar' ;
import InputDatePicker      from '@/components/inputs/InputDatePicker' ;
import InputDateRangePicker from '@/components/inputs/InputDateRangePicker' ;
import InputDateTimePicker  from '@/components/inputs/InputDateTimePicker' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import dayjs                 from '@/helpers/date/configureDayjs' ;
import { YYYY_MM_DD }        from '@/helpers/date/dateModes' ;
import { getRangeShortcuts } from '@/helpers/date/shortcuts' ;

import { CALENDAR_CELL_MIN } from '@/themes/components/calendar' ;

import RichText from '@/demo/RichText' ;

import Block   from './Block' ;
import Frame   from './Frame' ;
import Heading from './Heading' ;
import Reading from './Reading' ;

const WEEKEND = [ 'sat' , 'sun' ] ;

const NO_RANGE = { from : null , to : null } ;

/** A date of the examples, and the same with its time. */
const DAY    = 'ddd D MMM YYYY' ;
const MOMENT = 'ddd D MMM YYYY HH:mm:ss' ;

const ICONS =
{
    last30    : MdDateRange ,
    last7     : MdDateRange ,
    lastMonth : MdCalendarMonth ,
    thisMonth : MdCalendarMonth ,
    today     : MdToday ,
    yesterday : MdHistory ,
} ;

/**
 * Showcase for the date family : the Calendar (one date or a range, one or two
 * months, with shortcuts) and the field pickers built on it.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.dates.calendar'] - Dot notation path to the demo locale.
 */
const DateDemo = ( { path = 'demo.dates.calendar' } ) =>
{
    const t = useI18n( path ) ;

    const shortcutLabels = useI18n( 'components.calendar.shortcuts' ) ;

    const { lang } = useLang() ;

    const [ date         , setDate         ] = useState( new Date() ) ;
    const [ range        , setRange        ] = useState( NO_RANGE ) ;
    const [ pickDate     , setPickDate     ] = useState( '' ) ;
    const [ pickRange    , setPickRange    ] = useState( '' ) ;
    const [ pickDateTime , setPickDateTime ] = useState( '' ) ;
    const [ dtObject     , setDtObject     ] = useState( null ) ;

    const [ inlineDate       , setInlineDate       ] = useState( null ) ;
    const [ inlineDateEmits  , setInlineDateEmits  ] = useState( 0 ) ;
    const [ inlineRange      , setInlineRange      ] = useState( null ) ;
    const [ inlineRangeEmits , setInlineRangeEmits ] = useState( 0 ) ;

    const [ lenientDate , setLenientDate ] = useState( null ) ;
    const [ strictDate  , setStrictDate  ] = useState( null ) ;
    const [ lastRefused , setLastRefused ] = useState( null ) ;

    const write = ( value , pattern = DAY ) => ( value ? dayjs( value ).locale( lang ).format( pattern ) : '—' ) ;

    const today    = new Date() ;
    const inAMonth = new Date( today.getFullYear() , today.getMonth() + 1 , today.getDate() ) ;

    // A blocked day and a blocked range, this month.
    const blocked =
    [
        new Date( today.getFullYear() , today.getMonth() , 10 ) ,
        { from : new Date( today.getFullYear() , today.getMonth() , 18 ) , to : new Date( today.getFullYear() , today.getMonth() , 22 ) } ,
    ] ;

    // Every day of a month, without the month itself being declared blocked.
    const nextYear = today.getFullYear() + 1 ;
    const march    = { from : new Date( nextYear , 2 , 1 ) , to : new Date( nextYear , 2 , 31 ) } ;

    const withIcons     = getRangeShortcuts( shortcutLabels ).map( shortcut => ( { ...shortcut , Icon : ICONS[ shortcut.id ] } ) ) ;
    const richShortcuts = [ ...withIcons.slice( 0 , 2 ) , { divider : true } , ...withIcons.slice( 2 ) ] ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            {/* ---------------------------------------------------------------- Calendar : one date */}

            <Heading { ...t.single } />

            <div className="flex flex-wrap items-start gap-8">
                <Frame>
                    <Calendar clearable value={ date } onChange={ setDate } />
                </Frame>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.selected }>{ write( date ) }</Reading>
                    <p className="text-xs opacity-50">{ t.single?.note }</p>
                </div>
            </div>

            <Block { ...t.bounds }>
                <Frame>
                    <Calendar defaultValue={ today } min={ today } max={ inAMonth } />
                </Frame>
            </Block>

            <Block { ...t.wide } values={ [ nextYear - 1 , nextYear + 1 ] }>
                <Frame>
                    <Calendar min={ new Date( nextYear - 1 , 0 , 1 ) } max={ new Date( nextYear + 1 , 11 , 31 ) } />
                </Frame>
            </Block>

            <Block { ...t.month }>
                <Frame>
                    <Calendar defaultMonth={ new Date( 2030 , 0 , 1 ) } />
                </Frame>
            </Block>

            <Block { ...t.animate }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.animate?.without }>
                        <Calendar />
                    </Frame>
                    <Frame caption={ t.animate?.animated }>
                        <Calendar animate />
                    </Frame>
                </div>
            </Block>

            <Block { ...t.weekStart }>
                <Frame>
                    <Calendar weekStartsOn="sun" />
                </Frame>
            </Block>

            <Block { ...t.weekdays }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.weekdays?.weekends }>
                        <Calendar disabledWeekdays={ WEEKEND } />
                    </Frame>
                    <Frame caption={ t.weekdays?.both }>
                        <Calendar disabledWeekdays={ WEEKEND } disabledDates={ blocked } />
                    </Frame>
                </div>
            </Block>

            <Block { ...t.periods }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.periods?.summer }>
                        <Calendar disabledMonths={ [ 6 , 7 ] } defaultMonth={ new Date( today.getFullYear() , 6 , 1 ) } />
                    </Frame>
                    <Frame caption={ format( t.periods?.future , nextYear + 1 ) }>
                        <Calendar disabledYears={ { from : nextYear + 1 } } />
                    </Frame>
                </div>
            </Block>

            <Block { ...t.emptyMonths } values={ [ nextYear ] }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.emptyMonths?.without }>
                        <Calendar disabledDates={ march } defaultMonth={ march.from } />
                    </Frame>
                    <Frame caption={ t.emptyMonths?.derived }>
                        <Calendar deriveEmptyMonths disabledDates={ march } defaultMonth={ march.from } />
                    </Frame>
                </div>
            </Block>

            <Divider />

            {/* ---------------------------------------------------------------- Calendar : a range */}

            <Heading { ...t.range } />

            <Block { ...t.twoMonths }>
                <Frame>
                    <Calendar
                        clearable
                        mode     = "range"
                        months   = "auto"
                        onChange = { setRange }
                        shortcuts
                        value    = { range }
                    />
                </Frame>
                <p className="text-sm opacity-70">
                    <RichText values={ [ write( range.from ) , write( range.to ) ] }>{ t.twoMonths?.result }</RichText>
                </p>
            </Block>

            <Block { ...t.oneMonth }>
                <Frame>
                    <Calendar mode="range" months={ 1 } defaultValue={ NO_RANGE } />
                </Frame>
            </Block>

            <Block { ...t.blackout }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.blackout?.without }>
                        <Calendar mode="range" months={ 1 } disabledDates={ blocked } defaultValue={ NO_RANGE } />
                    </Frame>
                    <Frame caption={ t.blackout?.allowed }>
                        <Calendar mode="range" months={ 1 } disabledDates={ blocked } allowDisabledInRange defaultValue={ NO_RANGE } />
                    </Frame>
                </div>
            </Block>

            <Block { ...t.rangeWeekdays }>
                <div className="flex flex-wrap items-start gap-6">
                    <Frame caption={ t.rangeWeekdays?.without }>
                        <Calendar mode="range" months={ 1 } disabledWeekdays={ WEEKEND } defaultValue={ NO_RANGE } />
                    </Frame>
                    <Frame caption={ t.rangeWeekdays?.allowed }>
                        <Calendar mode="range" months={ 1 } disabledWeekdays={ WEEKEND } allowDisabledInRange defaultValue={ NO_RANGE } />
                    </Frame>
                </div>
            </Block>

            <Block { ...t.icons }>
                <Frame>
                    <Calendar mode="range" months={ 1 } shortcuts={ richShortcuts } defaultValue={ NO_RANGE } />
                </Frame>
            </Block>

            <Divider />

            {/* ---------------------------------------------------------------- Input date picker */}

            <Heading { ...t.datePicker } />

            <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                <InputDatePicker
                    { ...t.datePicker?.main }
                    calendarProps = { { shortcuts : true } }
                    onChange      = { setPickDate }
                    value         = { pickDate }
                />
                <InputDatePicker { ...t.datePicker?.dropdown } display="dropdown" />
                <InputDatePicker { ...t.datePicker?.modal } display="modal" />
                <InputDatePicker { ...t.datePicker?.bounds } max={ inAMonth } min={ today } />
            </div>

            <Reading label={ t.selected }>{ pickDate || null }</Reading>

            <Block { ...t.sizes }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-3">
                    <InputDatePicker size="sm" label={ t.sizes?.sm } defaultValue="24/12/2024" />
                    <InputDatePicker size="md" label={ t.sizes?.md } defaultValue="24/12/2024" />
                    <InputDatePicker size="lg" label={ t.sizes?.lg } defaultValue="24/12/2024" />
                </div>
            </Block>

            <Block { ...t.formats }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                    <InputDatePicker { ...t.formats?.iso } defaultValue="2024-12-24" mode={ YYYY_MM_DD } separator="-" />
                    <InputDatePicker { ...t.formats?.disabled } defaultValue="24/12/2024" disabled />
                </div>
            </Block>

            <Block text={ t.strict?.text } title={ t.strict?.title }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                    <InputDatePicker
                        { ...t.strict?.loose }
                        disabledWeekdays = { WEEKEND }
                        onDate           = { setLenientDate }
                    />
                    <InputDatePicker
                        { ...t.strict?.field }
                        disabledWeekdays = { WEEKEND }
                        onDate           = { setStrictDate }
                        onDisabledDate   = { setLastRefused }
                        strict
                    />
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                    <Reading label={ t.strict?.given }>{ write( lenientDate ) }</Reading>
                    <Reading label={ t.strict?.strict }>{ write( strictDate ) }</Reading>
                    <Reading label={ t.strict?.refused }>{ write( lastRefused ) }</Reading>
                </div>
            </Block>

            <Divider />

            {/* ---------------------------------------------------------------- Input date range picker */}

            <Heading { ...t.rangePicker } />

            <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                <InputDateRangePicker
                    { ...t.rangePicker?.main }
                    calendarProps = { { shortcuts : true } }
                    onChange      = { setPickRange }
                    value         = { pickRange }
                />
                <InputDateRangePicker { ...t.rangePicker?.dropdown } display="dropdown" />
                <InputDateRangePicker { ...t.rangePicker?.modal } display="modal" />
                <InputDateRangePicker { ...t.rangePicker?.bounds } max={ inAMonth } min={ today } />
            </div>

            <Reading label={ t.selected }>{ pickRange || null }</Reading>

            <Block { ...t.separator }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                    <InputDateRangePicker { ...t.separator?.custom } rangeSeparator=" → " />
                    <InputDateRangePicker { ...t.separator?.disabled } defaultValue="01/01/2024 – 31/01/2024" disabled />
                </div>
            </Block>

            <Block { ...t.strictRange }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                    <InputDateRangePicker
                        { ...t.strictRange?.weekends }
                        calendarProps    = { { allowDisabledInRange : true } }
                        disabledWeekdays = { WEEKEND }
                        strict
                    />
                    <InputDateTimePicker { ...t.strictRange?.blackout } disabledDates={ blocked } strict />
                </div>
            </Block>

            <Block { ...t.footer }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-3">
                    <InputDateRangePicker { ...t.footer?.always } footer="always" />
                    <InputDateRangePicker { ...t.footer?.mobile } footer="mobile" />
                    <InputDateRangePicker { ...t.footer?.desktop } footer="desktop" />
                </div>
            </Block>

            {/* The handlers are inline and set a fresh value on purpose : the counts must settle. */}
            <Block text={ t.handlers?.text } title={ t.handlers?.title }>
                <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                    <InputDatePicker
                        { ...t.handlers?.date }
                        defaultValue = "24/12/2024"
                        onDate       = { value => { setInlineDateEmits( count => count + 1 ) ; setInlineDate( value ) ; } }
                    />
                    <InputDateRangePicker
                        { ...t.handlers?.range }
                        defaultValue = "01/01/2026 – 31/01/2026"
                        onDateRange  = { value => { setInlineRangeEmits( count => count + 1 ) ; setInlineRange( value ) ; } }
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <Reading label={ format( t.handlers?.dateCount , inlineDateEmits ) }>{ write( inlineDate ) }</Reading>
                    <Reading label={ format( t.handlers?.rangeCount , inlineRangeEmits ) }>
                        { inlineRange ? `${ write( inlineRange.start ) } → ${ write( inlineRange.end ) }` : null }
                    </Reading>
                </div>
            </Block>

            <Divider />

            {/* ---------------------------------------------------------------- Input date-time picker */}

            <Heading { ...t.dateTimePicker } />

            <div className="grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
                <InputDateTimePicker
                    { ...t.dateTimePicker?.main }
                    calendarProps = { { shortcuts : true } }
                    minuteStep    = { 5 }
                    onChange      = { setPickDateTime }
                    onDateTime    = { setDtObject }
                    value         = { pickDateTime }
                />
                <InputDateTimePicker { ...t.dateTimePicker?.seconds } ampm useSeconds />
                <InputDateTimePicker { ...t.dateTimePicker?.modal } display="modal" />
                <InputDateTimePicker { ...t.dateTimePicker?.footer } footer="always" minuteStep={ 15 } />
                <InputDateTimePicker
                    { ...t.dateTimePicker?.bounds }
                    max = { new Date( today.getFullYear() , today.getMonth() , today.getDate() + 1 , 18 ) }
                    min = { new Date( today.getFullYear() , today.getMonth() , today.getDate() , 9 ) }
                />
            </div>

            <Reading label={ t.selected }>
                { pickDateTime ? `${ pickDateTime }${ dtObject ? ` · ${ write( dtObject , MOMENT ) }` : '' }` : null }
            </Reading>

            <Divider />

            {/* ---------------------------------------------------------------- Width */}

            <Heading { ...t.width } />

            <p className="text-sm opacity-70 -mt-2"><RichText>{ t.width?.drag }</RichText></p>

            <div className="w-fit max-w-full resize-x overflow-auto rounded-box border border-dashed border-base-300 bg-base-100 p-4">
                <Calendar value={ date } onChange={ setDate } />
            </div>

            <p className="text-sm opacity-70 -mt-2">{ t.width?.compare }</p>

            <div className="grid gap-6 lg:grid-cols-3">
                { [
                    { key : 'normal' , props : {} } ,
                    { key : 'large'  , props : { cellMax : 64 } } ,
                    { key : 'fixed'  , props : { cellMax : CALENDAR_CELL_MIN } } ,
                ].map( ( { key , props } ) => (
                    <div key={ key } className="flex flex-col gap-2">
                        <p className="text-xs font-medium opacity-60">{ t.width?.[ key ] }</p>
                        <div className="rounded-box border border-base-300 bg-base-100 p-4">
                            <Calendar value={ date } onChange={ setDate } { ...props } />
                        </div>
                    </div>
                ) ) }
            </div>

            <p className="text-sm opacity-70 -mt-2"><RichText>{ t.width?.months }</RichText></p>

            <div className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
                <Calendar months={ 2 } mode="range" value={ range } onChange={ setRange } />
            </div>

        </Container>
    ) ;
} ;

export default DateDemo ;
