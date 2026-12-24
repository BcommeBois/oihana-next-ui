'use client' ;

import { useState } from 'react' ;

import ChordChart     from '@/components/charts/ChordChart' ;
import PieChart       from '@/components/charts/PieChart' ;
import PolarBarChart  from '@/components/charts/PolarBarChart' ;
import RadarChart     from '@/components/charts/RadarChart' ;
import RadialBarChart from '@/components/charts/RadialBarChart' ;

import Divider from '@/components/Divider' ;

import useI18n from '@/contexts/locale/useI18n' ;

import PalettePicker from '@/demo/PalettePicker' ;
import Section       from './Section' ;

const PIE_DATA =
[
    { id : 'python' , label : 'python' , value : 339 } ,
    { id : 'css'    , label : 'css'    , value :  53 } ,
    { id : 'sass'   , label : 'sass'   , value : 525 } ,
    { id : 'php'    , label : 'php'    , value :  61 } ,
    { id : 'erlang' , label : 'erlang' , value : 223 } ,
] ;

const CHANNELS = [ 'supermarket' , 'corner' , 'online' ] ;
const PRODUCTS = [ 'vegetables' , 'fruits' , 'meat' ] ;

const TASTES = [ 'fruity' , 'bitter' , 'heavy' , 'strong' , 'sunny' ] ;
const WINES  = [ 'chardonnay' , 'carménère' , 'syrah' ] ;

const CHORD_KEYS = [ 'John' , 'Raoul' , 'Jane' , 'Marcel' , 'Ibrahim' ] ;

// Square and symmetric — data[i][j] is the flow from keys[i] to keys[j].
const CHORD_DATA = CHORD_KEYS.map( ( _ , row ) =>
    CHORD_KEYS.map( ( __ , column ) =>
        row === column ? 0 : Math.round( 10 + ( Math.sin( ( row + 1 ) * ( column + 1 ) * 1.7 ) + 1 ) * 60 ) ,
    ) ,
) ;

const BUDGET_KEYS = [ 'rent' , 'groceries' , 'transport' , 'savings' , 'other' ] ;

/**
 * What a half circle costs, and how it is paid.
 *
 * nivo centres the WHOLE circle in the plot area and draws only the swept
 * part, so an arc spanning the top half leaves the bottom half empty by
 * construction. No margin builder can know that — none of them receives the
 * angles — so the room is taken back here, with the escape hatch meant for it.
 *
 * The band left under the arc is exactly `( height - top + bottom ) / 2`,
 * whatever the width : the centre sits in the middle of the plot area, and
 * the plot area is pushed below the frame by the negative bottom. With a top
 * margin of 40 that is `( 460 - 40 - 320 ) / 2 = 50 px`, enough for the radial
 * ticks written along the base and no more. To move it, move one number.
 *
 * The radius stays capped by the width, so a narrower screen only opens the
 * gap ABOVE the arc — the band underneath does not move.
 *
 * @type {Object}
 */
const HALF_CIRCLE_HEIGHT = 460 ;

/**
 * @see HALF_CIRCLE_HEIGHT
 * @type {Object}
 */
const HALF_CIRCLE_MARGIN = { bottom : -320 } ;

// Twelve months around the circle : a cyclical index is exactly what a polar
// layout reads better than a straight line, December sitting next to January.
const BUDGET =
[
    [  64 , 109 ,  34 , 141 ,  16 ] ,
    [  20 , 123 ,  94 , 198 ,  43 ] ,
    [ 169 , 130 ,   8 , 198 ,   5 ] ,
    [ 156 , 108 ,  94 ,  25 , 166 ] ,
    [ 137 ,  36 ,  37 ,   7 , 189 ] ,
    [  10 ,  52 , 105 ,  92 ,  24 ] ,
    [  50 , 128 ,  42 , 194 ,  16 ] ,
    [ 170 ,  64 , 127 , 117 , 168 ] ,
    [ 120 ,  84 , 158 ,  42 , 181 ] ,
    [ 188 , 152 ,  93 , 136 , 187 ] ,
    [  44 , 199 ,  75 ,  64 , 131 ] ,
    [   9 , 116 ,  56 , 115 ,  43 ] ,
] ;

/**
 * The data of the page, named in the language on screen : a chart writes the
 * identifiers of its series and of its categories as they are.
 *
 * Every figure is computed, never drawn at random : the page does not change at each render.
 *
 * @param {Object} t - The texts of the demo.
 * @returns {Object} The data of each example.
 */
const nameData = ( { budget , channels , months , products , tastes } ) =>
({
    budget : BUDGET.map( ( amounts , index ) =>
    ({
        month : months[ index ] ,
        ...Object.fromEntries( BUDGET_KEYS.map( ( key , column ) => [ budget[ key ] , amounts[ column ] ] ) ) ,
    }) ) ,

    budgetKeys : BUDGET_KEYS.map( key => budget[ key ] ) ,

    radar : TASTES.map( ( taste , row ) =>
    ({
        taste : tastes[ taste ] ,
        ...Object.fromEntries( WINES.map( ( wine , index ) => [ wine , Math.round( 30 + ( Math.sin( row * 1.7 + index * 2.4 ) + 1 ) * 35 ) ] ) ) ,
    }) ) ,

    radial : CHANNELS.map( ( channel , row ) =>
    ({
        id   : channels[ channel ] ,
        data : PRODUCTS.map( ( product , index ) =>
        ({
            x : products[ product ] ,
            y : Math.round( 30 + ( Math.sin( row * 2.1 + index * 1.3 ) + 1 ) * 35 ) ,
        }) ) ,
    }) ) ,
}) ;

/**
 * Circular charts showcase — Pie, RadialBar, Radar, Chord, PolarBar.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.charts.circular'] - Dot notation path to the demo locale.
 */
const CircularChartsDemo = ( { path = 'demo.charts.circular' } ) =>
{
    const t = useI18n( path ) ;

    const data = nameData( t ) ;

    const [ palette , setPalette ] = useState( 'nivo' ) ;

    return (
        <div className="flex flex-col gap-8">

            <PalettePicker value={ palette } onChange={ setPalette } />

            <Divider />

            <Section
                title       = { t.pie?.title }
                description = { t.pie?.text }
            >
                <PieChart
                    ariaLabel = { t.pie.aria }
                    className = "max-w-2xl mx-auto"
                    data      = { PIE_DATA }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 600 }
                    legend    = {{ values : true }}
                />
            </Section>

            <Divider />

            <Section
                title       = { t.full?.title }
                description = { t.full?.text }
            >
                <PieChart
                    ariaLabel     = { t.full.aria }
                    className     = "max-w-3xl mx-auto"
                    data          = { PIE_DATA }
                    palette       = { palette }
                    aspect        = "1/1"
                    maxHeight     = { 480 }
                    innerRadius   = { 0 }
                    arcLinkLabels = { false }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.radial?.title }
                description = { t.radial?.text }
            >
                <RadialBarChart
                    ariaLabel = { t.radial.aria }
                    className = "max-w-2xl mx-auto"
                    data      = { data.radial }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 560 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.radar?.title }
                description = { t.radar?.text }
            >
                <RadarChart
                    ariaLabel = { t.radar.aria }
                    className = "max-w-2xl mx-auto"
                    data      = { data.radar }
                    indexBy   = "taste"
                    keys      = { WINES }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 560 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.linear?.title }
                description = { t.linear?.text }
            >
                <RadarChart
                    ariaLabel = { t.linear.aria }
                    className = "max-w-3xl mx-auto"
                    data      = { data.radar }
                    indexBy   = "taste"
                    keys      = { WINES }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 520 }
                    gridShape = "linear"
                />
            </Section>

            <Divider />

            <Section
                title       = { t.chord?.title }
                description = { t.chord?.text }
            >
                <ChordChart
                    ariaLabel = { t.chord.aria }
                    className = "max-w-2xl mx-auto"
                    data      = { CHORD_DATA }
                    keys      = { CHORD_KEYS }
                    palette   = { palette }
                    aspect    = "1/1"
                    maxHeight = { 620 }
                />
            </Section>

            <Divider />

            <Section
                title       = { t.polar?.title }
                description = { t.polar?.text }
            >
                <PolarBarChart
                    ariaLabel   = { t.polar.aria }
                    arcLabels   = { true }
                    className   = "max-w-2xl mx-auto"
                    data        = { data.budget }
                    indexBy     = "month"
                    keys        = { data.budgetKeys }
                    nivoProps   = {{ arcLabelsSkipRadius : 14 }}
                    palette     = { palette }
                    aspect      = "1/1"
                    maxHeight   = { 640 }
                    innerRadius = { 0.25 }
                    valueSteps  = { 5 }
                    valueFormat = ">-.0f"
                />
            </Section>

            <Divider />

            <Section
                title       = { t.half?.title }
                description = { t.half?.text }
            >
                <PolarBarChart
                    ariaLabel   = { t.half.aria }
                    className   = "max-w-4xl mx-auto"
                    data        = { data.budget }
                    indexBy     = "month"
                    keys        = { data.budgetKeys }
                    margin      = { HALF_CIRCLE_MARGIN }
                    palette     = { palette }
                    height      = { HALF_CIRCLE_HEIGHT }
                    startAngle  = { -90 }
                    endAngle    = { 90 }
                    innerRadius = { 0.2 }
                    valueSteps  = { 4 }
                    radialAxis  = {{ ticksPosition : 'before' }}
                />
            </Section>

        </div>
    ) ;
} ;

export default CircularChartsDemo ;
