'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import CalendarChart  from '@/components/charts/CalendarChart' ;
import HeatMapChart   from '@/components/charts/HeatMapChart' ;
import TimeRangeChart from '@/components/charts/TimeRangeChart' ;
import WaffleChart    from '@/components/charts/WaffleChart' ;

import Divider from '@/components/Divider' ;

import useI18n         from '@/contexts/locale/useI18n' ;
import useNumberFormat from '@/hooks/useNumberFormat' ;

import PalettePicker from '@/demo/PalettePicker' ;
import Section       from './Section' ;

/**
 * Builds one datum per day over a span, with a deterministic value so the
 * demo does not reshuffle on every render.
 *
 * @param {string} from - First day, `YYYY-MM-DD`.
 * @param {number} days - How many days to generate.
 * @param {number} [density=0.75] - Share of days that carry a value.
 * @returns {Array<{day:string,value:number}>} The days.
 */
const makeDays = ( from , days , density = 0.75 ) =>
{
    const start = new Date( `${ from }T00:00:00` ) ;
    const out   = [] ;

    for ( let index = 0 ; index < days ; index++ )
    {
        const date = new Date( start ) ;
        date.setDate( start.getDate() + index ) ;

        // Deterministic gaps and values — no Math.random in a demo.
        if ( ( Math.sin( index * 2.7 ) + 1 ) / 2 > density )
        {
            continue ;
        }

        out.push
        ({
            day   : date.toISOString().slice( 0 , 10 ) ,
            value : Math.round( 20 + ( Math.sin( index / 3.1 ) + 1 ) * 140 ) ,
        }) ;
    }

    return out ;
} ;

const CALENDAR_DATA = makeDays( '2026-01-01' , 365 ) ;

const TIME_RANGE_DATA = makeDays( '2026-04-01' , 120 , 0.85 ) ;

const PEOPLE =
[
    { id : 'men'      , value : 32 } ,
    { id : 'women'    , value : 28 } ,
    { id : 'children' , value : 11 } ,
] ;

const COUNTRIES  = [ 'japan' , 'france' , 'norway' , 'germany' , 'brazil' , 'canada' ] ;
const TRANSPORTS = [ 'train' , 'subway' , 'bus' , 'car' , 'bike' , 'boat' , 'plane' ] ;

/**
 * The data of the page, named in the language on screen : a chart writes the
 * identifiers of its rows and of its columns as they are.
 *
 * Every figure is computed, never drawn at random : the page does not change at each render.
 *
 * @param {Object} t - The texts of the demo.
 * @returns {Object} The data of each example.
 */
const nameData = ( { countries , people , target , transports } ) =>
({
    heatmap : COUNTRIES.map( ( country , row ) =>
    ({
        id   : countries[ country ] ,
        data : TRANSPORTS.map( ( transport , index ) =>
        ({
            x : transports[ transport ] ,
            y : Math.round( ( Math.sin( row * 1.9 + index * 2.6 ) + 1 ) * 48 ) ,
        }) ) ,
    }) ) ,

    target : [ { id : 'reached' , label : target.reached , value : 42 } ] ,

    waffle : PEOPLE.map( ( { id , value } ) => ( { id , label : people[ id ] , value } ) ) ,
}) ;

/**
 * Grid charts showcase — Waffle, Calendar, TimeRange, HeatMap.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.charts.grid'] - Dot notation path to the demo locale.
 */
const GridChartsDemo = ( { path = 'demo.charts.grid' } ) =>
{
    const t = useI18n( path ) ;

    const { formatNumber } = useNumberFormat() ;

    const data = nameData( t ) ;

    const [ palette , setPalette ] = useState( 'nivo' ) ;

    return (
        <div className="flex flex-col gap-8">

            <PalettePicker value={ palette } onChange={ setPalette } />

            <Divider />

            <Section
                title       = { t.waffle?.title }
                description = { t.waffle?.text }
            >
                <WaffleChart
                    ariaLabel = { t.waffle.aria }
                    data      = { data.waffle }
                    total     = { 100 }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 460 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.target?.title }
                description = { t.target?.text }
            >
                <WaffleChart
                    ariaLabel     = { t.target.aria }
                    data          = { data.target }
                    total         = { 100 }
                    palette       = { palette }
                    aspect        = "1/1"
                    maxHeight     = { 340 }
                    rows          = { 10 }
                    columns       = { 10 }
                    padding       = { 2 }
                    legend        = { false }
                    fillDirection = "bottom"
                />
            </Section>

            <Divider />

            <Section
                title       = { t.calendar?.title }
                description = { t.calendar?.text }
            >
                <CalendarChart
                    ariaLabel = { t.calendar.aria }
                    data      = { CALENDAR_DATA }
                    from      = "2026-01-01"
                    to        = "2026-12-31"
                    legend    = "bottom"
                    palette   = { palette }
                    height    = { 240 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.range?.title }
                description = { t.range?.text }
            >
                <TimeRangeChart
                    ariaLabel = { t.range.aria }
                    data      = { TIME_RANGE_DATA }
                    from      = "2026-04-01"
                    to        = "2026-07-29"
                    palette   = { palette }
                    height    = { 240 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.heatmap?.title }
                description = { t.heatmap?.text }
            >
                <HeatMapChart
                    ariaLabel = { t.heatmap.aria }
                    data      = { data.heatmap }
                    palette   = { palette }
                    height    = { 460 }
                    xAxis     = {{ legend : t.heatmap.transport }}
                    yAxis     = {{ legend : t.heatmap.country }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.format?.title }
                description = { t.format?.text }
            >
                <HeatMapChart
                    ariaLabel     = { t.heatmap.aria }
                    data          = { data.heatmap }
                    height        = { 420 }
                    palette       = { palette }
                    tooltipFormat = { value => Number.isFinite( value ) ? format( t.format.passengers , formatNumber( value ) ) : '—' }
                    valueFormat   = "~s"
                />
            </Section>

            <Divider />

            <Section
                title       = { t.bare?.title }
                description = { t.bare?.text }
            >
                <HeatMapChart
                    ariaLabel = { t.bare.aria }
                    data      = { data.heatmap }
                    palette   = { palette }
                    height    = { 420 }
                    labels    = { false }
                />
            </Section>

        </div>
    ) ;
} ;

export default GridChartsDemo ;
