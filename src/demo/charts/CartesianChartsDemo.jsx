'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import BarChart       from '@/components/charts/BarChart' ;
import LineChart      from '@/components/charts/LineChart' ;
import toLineSerie    from '@/helpers/charts/toLineSerie' ;
import MarimekkoChart from '@/components/charts/MarimekkoChart' ;

import Button     from '@/components/Button' ;
import Divider    from '@/components/Divider' ;
import EmptyState from '@/components/EmptyState' ;
import Select     from '@/components/selects/Select' ;

import { MdBarChart as NoChartIcon , MdRefresh as RefreshIcon } from 'react-icons/md' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import PalettePicker from '@/demo/PalettePicker' ;
import RichText      from '@/demo/RichText' ;
import Section       from './Section' ;

// Where the legend can go. `'none'` is the picker's word for `legend={ false }`,
// which is a boolean and cannot be the value of an <option>.
const LEGEND_PLACES = [ 'bottom' , 'top' , 'right' , 'left' , 'none' ] ;

const TRANSPORTS = [ 'plane' , 'helicopter' , 'boat' , 'train' , 'subway' , 'bus' , 'car' , 'moto' , 'bicycle' ] ;

const LINE_COUNTRIES = [ 'norway' , 'germany' , 'us' , 'france' , 'japan' ] ;

const FOODS = [ 'hotDog' , 'burger' , 'sandwich' , 'kebab' , 'fries' , 'donut' ] ;

const STACK_COUNTRIES = [ 'FR' , 'EN' , 'IT' , 'ES' , 'DE' , 'ND' , 'BE' ] ;

const REVENUE_YEARS = [ 2025 , 2026 ] ;

const QUARTERS = [ 3_412_587.42 , 3_987_104.19 , 2_756_930.07 , 4_120_655.73 ] ;

const POPULATIONS =
[
    { country : 'us'      , population : 480 } ,
    { country : 'china'   , population : 355 } ,
    { country : 'japan'   , population : 230 } ,
    { country : 'germany' , population : 145 } ,
] ;

const TIME_POINTS = Array.from( { length : 24 } , ( _ , index ) =>
({
    x : `2026-0${ 1 + Math.floor( index / 12 ) }-${ String( ( index % 12 ) * 2 + 1 ).padStart( 2 , '0' ) }` ,
    y : Math.round( 200 + Math.sin( index / 2 ) * 120 ) ,
}) ) ;

// Cohorts of very different sizes on purpose : that difference is what the
// bar thickness carries, and what a plain stacked bar would hide.
const SURVEY =
[
    { statement : 'remote'    , participants : 480 , yes : 312 , no :  98 , neutral :  70 } ,
    { statement : 'fourDays'  , participants : 260 , yes : 201 , no :  34 , neutral :  25 } ,
    { statement : 'flex'      , participants : 120 , yes :  38 , no :  61 , neutral :  21 } ,
    { statement : 'openSpace' , participants : 640 , yes : 190 , no : 372 , neutral :  78 } ,
] ;

const OPINIONS = [ 'yes' , 'neutral' , 'no' ] ;

/**
 * Two years of made-up monthly sign-ups : the past one with a month never
 * measured, the running one cut at its last closed month.
 */
const SIGN_UPS_2025 = [ 140 , 152 , 171 , null , 188 , 204 , 199 , 176 , 210 , 223 , 231 , 248 ] ;
const SIGN_UPS_2026 = [ 161 , 170 , 'n/a' , 205 , 219 , 236 , 241 , 0 , 0 , 0 , 0 , 0 ] ;

/**
 * The data of the page, named in the language on screen : a chart writes the
 * identifiers of its series and of its categories as they are.
 *
 * Every figure is computed, never drawn at random : the page does not change at each render.
 *
 * @param {Object} t - The texts of the demo.
 * @returns {Object} The data of each example.
 */
const nameData = ( { axes , countries , foods , months , opinions , statements , transports } ) =>
({
    bars : POPULATIONS.map( ( { country , population } ) => ( { country : countries[ country ] , [ axes.population ] : population } ) ) ,

    gaps :
    [
        toLineSerie( 2025 , SIGN_UPS_2025 , { labels : months } ) ,
        toLineSerie( 2026 , SIGN_UPS_2026 , { labels : months , upTo : 6 } ) ,
    ] ,

    lines : LINE_COUNTRIES.map( ( country , row ) =>
    ({
        id   : countries[ country ] ,
        data : TRANSPORTS.map( ( transport , index ) =>
        ({
            x : transports[ transport ] ,
            y : Math.round( 120 + ( Math.sin( ( row + 1 ) * 3.7 + index * 1.9 ) + 1 ) * 380 ) ,
        }) ) ,
    }) ) ,

    opinions : OPINIONS.map( id => ( { id : opinions[ id ] , value : id } ) ) ,

    quarters : QUARTERS.map( ( revenue , index ) => ( { quarter : format( axes.quarter , index + 1 ) , [ axes.revenue ] : revenue } ) ) ,

    revenue : REVENUE_YEARS.map( ( year , row ) =>
    ({
        id   : String( year ) ,
        data : months.map( ( x , index ) =>
        ({
            x ,
            y : Math.round( ( 900_000 + ( Math.sin( row * 2.1 + index * 0.8 ) + 1 ) * 350_000 ) * 100 ) / 100 + 0.89 ,
        }) ) ,
    }) ) ,

    stack : STACK_COUNTRIES.map( ( country , row ) =>
    ({
        country ,
        ...Object.fromEntries( FOODS.map( ( food , index ) => [ foods[ food ] , Math.round( 30 + ( Math.sin( row * 2.3 + index * 1.7 ) + 1 ) * 90 ) ] ) ) ,
    }) ) ,

    survey : SURVEY.map( ( { statement , ...answers } ) => ( { statement : statements[ statement ] , ...answers } ) ) ,

    time : [ { id : axes.sessions , data : TIME_POINTS } ] ,
}) ;

/**
 * Cartesian charts showcase — Line, Bar, StackBar, Marimekko.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.charts.cartesian'] - Dot notation path to the demo locale.
 */
const CartesianChartsDemo = ( { path = 'demo.charts.cartesian' } ) =>
{
    const t = useI18n( path ) ;

    const { axes , states } = t ;

    const data = nameData( t ) ;

    const [ palette , setPalette ] = useState( 'nivo' ) ;
    const [ loading , setLoading ] = useState( false ) ;

    const [ legendPosition , setLegendPosition ] = useState( 'bottom' ) ;

    const { lang } = useLang() ;

    const formatEuro = ( value ) => new Intl.NumberFormat( lang , { style : 'currency' , currency : 'EUR' } ).format( value ) ;

    // The axis stays compact (`1,05 M`) : seven raw digits do not fit the left margin,
    // and the exact figure is the tooltip's job. Two fraction digits, because the
    // ticks step by 50 k — with one, 1 050 000 and 1 100 000 both read `1,1 M`.
    const formatCompact = ( value ) => new Intl.NumberFormat( lang , { notation : 'compact' , maximumFractionDigits : 2 } ).format( value ) ;

    return (
        <div className="flex flex-col gap-8">

            <PalettePicker value={ palette } onChange={ setPalette } />

            <Divider />

            <Section
                title       = { t.line?.title }
                description = { t.line?.text }
            >
                <Select
                    className = "max-w-xs"
                    label     = { t.line.legend }
                    size      = "sm"
                    value     = { legendPosition }
                    onChange  = { ( event ) => setLegendPosition( event.target.value ) }
                >
                    { LEGEND_PLACES.map( place => (
                        <option key={ place } value={ place }>{ t.line[ place ] }</option>
                    ) ) }
                </Select>

                <LineChart
                    ariaLabel = { t.line.aria }
                    data      = { data.lines }
                    palette   = { palette }
                    height    = { 420 }
                    legend    = { legendPosition === 'none' ? false : legendPosition }
                    xAxis     = {{ legend : axes.transport }}
                    yAxis     = {{ legend : axes.count }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.time?.title }
                description = { t.time?.text }
            >
                <LineChart
                    ariaLabel = { t.time.aria }
                    data      = { data.time }
                    palette   = { palette }
                    height    = { 320 }
                    curve     = "monotoneX"
                    enableArea
                    legend    = { false }
                    xScale    = "time"
                    xAxis     = {{ legend : axes.date , tickRotation : -35 }}
                    yAxis     = {{ legend : axes.sessions }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.gaps?.title }
                description = { t.gaps?.text }
            >
                <LineChart
                    ariaLabel = { t.gaps.aria }
                    curve     = "monotoneX"
                    data      = { data.gaps }
                    height    = { 320 }
                    palette   = { palette }
                    xAxis     = {{ legend : axes.month }}
                    yAxis     = {{ legend : axes.signUps }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.format?.title }
                description = { t.format?.text }
            >
                <div className="grid gap-6 lg:grid-cols-2">
                    <LineChart
                        ariaLabel = { t.format.lineUsual }
                        curve     = "monotoneX"
                        data      = { data.revenue }
                        height    = { 300 }
                        palette   = { palette }
                        xAxis     = {{ legend : t.format.withoutY }}
                        yAxis     = {{ format : formatCompact }}
                    />
                    <LineChart
                        ariaLabel = { t.format.lineEuro }
                        curve     = "monotoneX"
                        data      = { data.revenue }
                        height    = { 300 }
                        palette   = { palette }
                        xAxis     = {{ legend : 'yFormat = { value => euros }' }}
                        yAxis     = {{ format : formatCompact }}
                        yFormat   = { formatEuro }
                    />
                    <BarChart
                        ariaLabel = { t.format.barUsual }
                        data      = { data.quarters }
                        height    = { 300 }
                        indexBy   = "quarter"
                        keys      = { [ axes.revenue ] }
                        legend    = { false }
                        palette   = { palette }
                        xAxis     = {{ legend : t.format.withoutValue }}
                        yAxis     = {{ format : formatCompact }}
                    />
                    <BarChart
                        ariaLabel   = { t.format.barEuro }
                        data        = { data.quarters }
                        height      = { 300 }
                        indexBy     = "quarter"
                        keys        = { [ axes.revenue ] }
                        legend      = { false }
                        palette     = { palette }
                        valueFormat = { formatEuro }
                        xAxis       = {{ legend : 'valueFormat = { value => euros }' }}
                        yAxis       = {{ format : formatCompact }}
                    />
                </div>
            </Section>

            <Divider />

            <Section
                title       = { t.bar?.title }
                description = { t.bar?.text }
            >
                <BarChart
                    ariaLabel = { t.bar.aria }
                    data      = { data.bars }
                    indexBy   = "country"
                    palette   = { palette }
                    height    = { 340 }
                    legend    = { false }
                    xAxis     = {{ legend : axes.country }}
                    yAxis     = {{ legend : axes.population }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.stack?.title }
                description = { t.stack?.text }
            >
                <BarChart
                    ariaLabel = { t.stack.aria }
                    data      = { data.stack }
                    indexBy   = "country"
                    keys      = { FOODS.map( food => t.foods[ food ] ) }
                    palette   = { palette }
                    stacked
                    height    = { 460 }
                    legend    = {{ values : true }}
                    xAxis     = {{ legend : axes.country }}
                    yAxis     = {{ legend : axes.food }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.horizontal?.title }
                description = { t.horizontal?.text }
            >
                <BarChart
                    ariaLabel = { t.horizontal.aria }
                    data      = { data.bars }
                    indexBy   = "country"
                    layout    = "horizontal"
                    palette   = { palette }
                    height    = { 320 }
                    legend    = { false }
                    xAxis     = {{ legend : axes.population }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.marimekko?.title }
                description = { t.marimekko?.text }
            >
                <MarimekkoChart
                    ariaLabel  = { t.marimekko.aria }
                    data       = { data.survey }
                    id         = "statement"
                    value      = "participants"
                    dimensions = { data.opinions }
                    palette    = { palette }
                    height     = { 460 }
                    xAxis      = {{ legend : axes.respondents }}
                    yAxis      = {{ legend : axes.answers }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.expand?.title }
                description = { t.expand?.text }
            >
                <MarimekkoChart
                    ariaLabel  = { t.expand.aria }
                    data       = { data.survey }
                    id         = "statement"
                    value      = "participants"
                    dimensions = { data.opinions }
                    offset     = "expand"
                    palette    = { palette }
                    height     = { 420 }
                    xAxis      = {{ legend : axes.respondents }}
                />
            </Section>

            <Divider />

            <Section
                title       = { states?.title }
                description = { states?.text }
            >
                <div className="flex flex-col gap-4">
                    <Button size="sm" onClick={ () => setLoading( ( value ) => !value ) }>
                        { loading ? states.stop : states.start }
                    </Button>

                    <div className="grid gap-4 md:grid-cols-2">
                        <BarChart
                            ariaLabel = { states.loading }
                            data      = { data.bars }
                            indexBy   = "country"
                            palette   = { palette }
                            height    = { 260 }
                            legend    = { false }
                            loading   = { loading }
                        />

                        <BarChart
                            ariaLabel  = { states.empty }
                            data       = { [] }
                            indexBy    = "country"
                            palette    = { palette }
                            height     = { 260 }
                            legend     = { false }
                            loading    = { loading }
                            emptyLabel = { states.none }
                        />

                        <BarChart
                            ariaLabel  = { states.rich }
                            data       = { [] }
                            indexBy    = "country"
                            palette    = { palette }
                            height     = { 260 }
                            legend     = { false }
                            loading    = { loading }
                            emptyState = {
                                <EmptyState
                                    className   = "size-full"
                                    size        = "sm"
                                    icon        = { <NoChartIcon /> }
                                    title       = { states.none }
                                    description = { states.advice }
                                    actions     = {
                                        <Button size="sm" style="outline">
                                            <RefreshIcon size={ 16 } />
                                            { states.reset }
                                        </Button>
                                    }
                                />
                            }
                        />
                    </div>
                </div>
            </Section>

            <Divider />

            <Section
                title       = { t.tooltip?.title }
                description = { t.tooltip?.text }
            >
                <div className="flex flex-col gap-4 sm:flex-row">

                    <div className="min-w-0 flex-1">
                        <LineChart
                            ariaLabel = { t.tooltip.edge }
                            data      = { data.time }
                            palette   = { palette }
                            height    = { 260 }
                            curve     = "monotoneX"
                            legend    = { false }
                            xScale    = "time"
                            xAxis     = {{ tickRotation : -35 }}
                        />
                    </div>

                    <div className="min-w-0 flex-1 overflow-hidden rounded-box border border-base-300 p-3">
                        <p className="mb-2 text-xs text-base-content/60">
                            <RichText>{ t.tooltip.clipped }</RichText>
                        </p>

                        <BarChart
                            ariaLabel = { t.tooltip.aria }
                            data      = { data.bars }
                            indexBy   = "country"
                            palette   = { palette }
                            height    = { 200 }
                            legend    = { false }
                        />
                    </div>

                </div>
            </Section>

        </div>
    ) ;
} ;

export default CartesianChartsDemo ;
