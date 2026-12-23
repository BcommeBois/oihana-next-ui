'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import PopoverButton from '@/components/PopoverButton' ;

import InputMonthYearPicker from '@/components/inputs/InputMonthYearPicker' ;
import InputYearPicker      from '@/components/inputs/InputYearPicker' ;

import MonthPicker     from '@/components/dates/MonthPicker' ;
import MonthYearPicker from '@/components/dates/MonthYearPicker' ;
import YearPicker      from '@/components/dates/YearPicker' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import dayjs from '@/helpers/date/configureDayjs' ;

import { MdCalendarMonth as PeriodIcon } from 'react-icons/md' ;

import Block   from './Block' ;
import Frame   from './Frame' ;
import Heading from './Heading' ;
import Reading from './Reading' ;

/**
 * Showcase for the pickers that select a period without ever showing a day : the
 * three grids (YearPicker, MonthPicker, MonthYearPicker) inline, then behind a
 * PopoverButton, then the two masked fields built on them.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.dates.monthYear'] - Dot notation path to the demo locale.
 */
const MonthYearDemo = ( { path = 'demo.dates.monthYear' } ) =>
{
    const t = useI18n( path ) ;

    const { lang } = useLang() ;

    const [ year     , setYear     ] = useState( new Date().getFullYear() ) ;
    const [ bounded  , setBounded  ] = useState( null ) ;
    const [ month    , setMonth    ] = useState( new Date().getMonth() ) ;
    const [ longName , setLongName ] = useState( null ) ;
    const [ period   , setPeriod   ] = useState( null ) ;
    const [ billing  , setBilling  ] = useState( new Date( new Date().getFullYear() , 0 , 1 ) ) ;

    const [ billingText , setBillingText ] = useState( '' ) ;
    const [ billingDate , setBillingDate ] = useState( null ) ;
    const [ vintageText , setVintageText ] = useState( '' ) ;
    const [ vintageYear , setVintageYear ] = useState( null ) ;
    const [ strictText  , setStrictText  ] = useState( '' ) ;
    const [ strictDate  , setStrictDate  ] = useState( null ) ;
    const [ lastRefused , setLastRefused ] = useState( null ) ;

    const thisYear = new Date().getFullYear() ;

    const monthName  = ( m ) => ( m === null ? null : dayjs( new Date( 2021 , m , 1 ) ).locale( lang ).format( 'MMMM' ) ) ;
    const periodName = ( date ) => ( date ? dayjs( date ).locale( lang ).format( 'MMMM YYYY' ) : null ) ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            {/* ---------------------------------------------------------------- Year picker */}

            <Heading { ...t.year } />

            <div className="flex flex-wrap items-start gap-8">
                <Frame>
                    <YearPicker clearable value={ year } onChange={ setYear } />
                </Frame>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.selected }>{ year }</Reading>
                    <p className="text-xs opacity-50">{ t.year?.note }</p>
                </div>
            </div>

            <Block { ...t.yearBounds }>
                <div className="flex flex-wrap items-start gap-8">
                    <Frame>
                        <YearPicker
                            disabledYears = { y => y % 4 !== 0 }
                            max           = { thisYear + 6 }
                            min           = { thisYear - 6 }
                            onChange      = { setBounded }
                            value         = { bounded }
                        />
                    </Frame>
                    <Reading label={ t.selected }>{ bounded }</Reading>
                </div>
            </Block>

            {/* ---------------------------------------------------------------- Month picker */}

            <Heading { ...t.month } />

            <div className="flex flex-wrap items-start gap-8">
                <Frame>
                    <MonthPicker clearable value={ month } onChange={ setMonth } />
                </Frame>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.selected }>{ month === null ? null : `${ month } · ${ monthName( month ) }` }</Reading>
                    <p className="text-xs opacity-50">{ t.month?.note }</p>
                </div>
            </div>

            <Block { ...t.monthNames }>
                <div className="flex flex-wrap items-start gap-8">
                    <Frame>
                        <MonthPicker
                            columns        = { 3 }
                            disabledMonths = { [ 6 , 7 ] }
                            labelFormat    = "MMMM"
                            onChange       = { setLongName }
                            value          = { longName }
                        />
                    </Frame>
                    <Reading label={ t.selected }>{ monthName( longName ) }</Reading>
                </div>
            </Block>

            {/* ---------------------------------------------------------------- Month and year picker */}

            <Heading { ...t.period } />

            <div className="flex flex-wrap items-start gap-8">
                <Frame>
                    <MonthYearPicker clearable value={ period } onChange={ setPeriod } />
                </Frame>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.selected }>{ periodName( period ) }</Reading>
                    <p className="text-xs opacity-50">{ t.period?.note }</p>
                </div>
            </div>

            <Block { ...t.billing }>
                <div className="flex flex-wrap items-start gap-8">
                    <Frame>
                        <MonthYearPicker
                            max      = { new Date() }
                            min      = { new Date( thisYear , 0 , 1 ) }
                            onChange = { setBilling }
                            value    = { billing }
                        />
                    </Frame>
                    <Reading label={ t.billing?.selected }>{ periodName( billing ) }</Reading>
                </div>
            </Block>

            {/* ---------------------------------------------------------------- In a popover */}

            <Heading { ...t.popover } />

            <div className="flex flex-wrap items-start gap-8">

                <div className="flex flex-col gap-1">
                    <PopoverButton
                        ariaLabel   = { t.popover?.pickPeriod }
                        icon        = { PeriodIcon }
                        panel       = { ({ close }) => (
                            <MonthYearPicker
                                onChange = { ( value ) => { setPeriod( value ) ; close() ; } }
                                value    = { period }
                            />
                        ) }
                        panelHeight = { 260 }
                        panelWidth  = { 280 }
                    >
                        { periodName( period ) ?? t.popover?.pickPeriod }
                    </PopoverButton>
                    <span className="text-xs opacity-50">{ t.popover?.responsive }</span>
                </div>

                <div className="flex flex-col gap-1">
                    <PopoverButton
                        ariaLabel = { t.popover?.pickYear }
                        display   = "modal"
                        panel     = { ({ close }) => (
                            <YearPicker
                                onChange = { ( value ) => { setYear( value ) ; close() ; } }
                                value    = { year }
                            />
                        ) }
                        style     = "outline"
                    >
                        { year ? format( t.popover?.chosenYear , year ) : t.popover?.pickYear }
                    </PopoverButton>
                    <span className="text-xs opacity-50">{ t.popover?.modal }</span>
                </div>

            </div>

            {/* ---------------------------------------------------------------- Input month-year picker */}

            <Heading { ...t.inputPeriod } />

            <div className="flex flex-wrap items-start gap-8">
                <div className="w-full max-w-xs">
                    <InputMonthYearPicker
                        { ...t.inputPeriod?.field }
                        max      = { new Date() }
                        onChange = { setBillingText }
                        onDate   = { setBillingDate }
                        value    = { billingText }
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.text }>{ billingText || null }</Reading>
                    <Reading label={ t.date }>{ billingDate ? dayjs( billingDate ).locale( lang ).format( 'LL' ) : null }</Reading>
                    <p className="text-xs opacity-50">{ t.inputPeriod?.note }</p>
                </div>
            </div>

            <Block { ...t.strict }>
                <div className="flex flex-wrap items-start gap-8">
                    <div className="w-full max-w-xs">
                        <InputMonthYearPicker
                            { ...t.strict?.field }
                            disabledMonths = { [ 6 , 7 , 8 , 9 , 10 , 11 ] }
                            max            = { thisYear + 2 }
                            min            = { thisYear - 2 }
                            onChange       = { setStrictText }
                            onDate         = { setStrictDate }
                            onDisabledDate = { setLastRefused }
                            strict
                            value          = { strictText }
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <Reading label={ t.accepted }>{ periodName( strictDate ) }</Reading>
                        <Reading label={ t.refused }>{ periodName( lastRefused ) }</Reading>
                        <p className="text-xs opacity-50">{ t.strict?.note }</p>
                    </div>
                </div>
            </Block>

            {/* ---------------------------------------------------------------- Input year picker */}

            <Heading { ...t.inputYear } />

            <div className="flex flex-wrap items-start gap-8">
                <div className="w-full max-w-xs">
                    <InputYearPicker
                        { ...t.inputYear?.field }
                        disabledYears = { y => y % 10 === 0 }
                        max           = { thisYear }
                        min           = { 1950 }
                        onChange      = { setVintageText }
                        onYear        = { setVintageYear }
                        value         = { vintageText }
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <Reading label={ t.text }>{ vintageText || null }</Reading>
                    <Reading label={ t.yearRead }>{ vintageYear }</Reading>
                    <p className="text-xs opacity-50">{ t.inputYear?.note }</p>
                </div>
            </div>

        </Container>
    ) ;
} ;

export default MonthYearDemo ;
