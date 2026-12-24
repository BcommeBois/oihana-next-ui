'use client' ;

/**
 * Marimekko chart — stacked bars of variable thickness.
 *
 * @module components/charts/MarimekkoChart
 */

import { useCallback , useMemo } from 'react' ;

import { ResponsiveMarimekko } from '@nivo/marimekko' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import isMarimekkoDataValid from '../../helpers/charts/isMarimekkoDataValid' ;

import useChartLayout  from '../../hooks/useChartLayout' ;
import useChartLegend  from '../../hooks/useChartLegend' ;
import usePalette from '../../hooks/usePalette' ;
import useChartTheme   from '../../hooks/useChartTheme' ;

import { CARTESIAN } from '../../themes/charts/layout' ;
import { sumBy }     from '../../themes/charts/legendItems' ;
import { NIVO }      from '../../themes/charts/palettes' ;

import { tooltipValue } from '../../themes/charts/tooltip' ;

import ChartFrame   from './ChartFrame' ;
import ChartTooltip from './ChartTooltip' ;

/**
 * Marimekko chart.
 *
 * A stacked bar chart where each bar's *thickness* also carries a value —
 * so it shows a breakdown and a weight at once. Market share by segment
 * where the segments are not the same size; survey answers where the
 * cohorts differ in headcount.
 *
 * **Three separate accessors, which is what makes it unusual.** `id` names
 * each bar, `value` drives its **thickness**, and `dimensions` lists the
 * stacked slices. A bar can therefore be thin and tall, or thick and short,
 * and both readings matter — that is the whole point of the chart.
 *
 * `offset="expand"` normalizes every bar to the same length, turning the
 * stacks into percentages while thickness keeps the absolute weight.
 *
 * **SVG only** — nivo ships no canvas renderer for this chart.
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - Animate transitions ; forced off under `prefers-reduced-motion`.
 * @param {string} [props.ariaDescribedBy] - Id of a longer description elsewhere on the page.
 * @param {string} [props.ariaLabel] - Text alternative. Without one the chart is invisible to a screen reader.
 * @param {string} [props.ariaLabelledBy] - Id of an existing visible label, used instead of `ariaLabel`.
 * @param {string|number} [props.aspect] - CSS aspect ratio ; takes precedence over `height`.
 * @param {number} [props.borderWidth=1] - Slice border width.
 * @param {string} [props.className] - Additional classes for the frame.
 * @param {Object[]} props.data - The raw bars.
 * @param {string} [props.emptyLabel] - Text shown when there is nothing to plot. Defaults to the one of `ChartFrame`.
 * @param {Object} [props.emptyProps] - Spread onto the default empty state : `icon`, `description`, `actions`… Left aside with `emptyState`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {number|string} [props.height=420] - Frame height.
 * @param {string|Function} props.id - Accessor naming each bar.
 * @param {number} [props.innerPadding=0] - Gap between slices of a bar.
 * @param {string} [props.layout='vertical'] - `'vertical'` or `'horizontal'`.
 * @param {boolean|string|Object} [props.legend='bottom'] - `false`, a position — `'bottom'`, `'top'`, `'right'`, `'left'` — or `{ position , values , valueFormatter , marker , orientation , size , className , items }`.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the chart.
 * @param {Object} [props.margin] - Explicit margin overrides, merged over the computed one.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height. Pair it with `aspect` : a circular chart takes its radius from the smaller inner dimension, so a fixed `height` leaves two empty bands on a narrow screen.
 * @param {Object} [props.nivoProps] - Escape hatch — spread last onto the nivo component.
 * @param {string} [props.offset='none'] - Stack offset — `'none'`, `'expand'`, `'diverging'`, `'silouhette'`, `'wiggle'`.
 * @param {number} [props.outerPadding=6] - Gap between bars.
 * @param {string|string[]} [props.palette='nivo'] - Dimension palette.
 * @param {Object} [props.theme] - Partial nivo theme, deeply merged over the DaisyUI one.
 * @param {string|Function} props.value - Accessor driving each bar's thickness.
 * @param {Function} [props.tooltipFormat] - Formats the value in the TOOLTIP : `( value , datum ) => React.ReactNode`. Without it, the value follows `valueFormat`, and the active locale when there is none.
 * @param {string} [props.valueFormat] - d3-format string for values.
 * @param {Object|boolean} [props.xAxis] - Bottom axis — `{ legend , format , tickRotation , hide }`.
 * @param {Object|boolean} [props.yAxis] - Left axis — `{ legend , format , hide }`.
 *
 * @example
 * ```jsx
 * <MarimekkoChart
 *     data       = { data }
 *     id         = "statement"
 *     value      = "participants"
 *     dimensions = {[
 *         { id : 'agree'    , value : 'agree'    } ,
 *         { id : 'disagree' , value : 'disagree' } ,
 *     ]}
 * />
 * ```
 */
const MarimekkoChart =
({
    animate = true ,
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    borderWidth = 1 ,
    className ,
    data ,
    dimensions ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    height = 420 ,
    id ,
    innerPadding = 0 ,
    layout = 'vertical' ,
    legend = 'bottom' ,
    loading ,
    margin ,
    maxHeight ,
    nivoProps ,
    offset = 'none' ,
    outerPadding = 6 ,
    palette = NIVO ,
    theme : themeOverrides ,
    value ,
    tooltipFormat ,
    valueFormat ,
    xAxis ,
    yAxis ,
    ...rest
}) =>
{
    const theme = useChartTheme( { overrides : themeOverrides } ) ;

    const colors = usePalette( { palette , count : dimensions?.length ?? 0 } ) ;

    const reduceMotion = usePrefersReducedMotion() ;

    // nivo dereferences the three accessors without checking they exist, so a
    // missing one throws mid-render — caught here and shown as the empty state.
    const invalid = !isMarimekkoDataValid( data , id , value , dimensions ) ;

    if ( invalid && process.env.NODE_ENV === 'development' )
    {
        console.warn(
            '[MarimekkoChart] `data`, `id`, `value` and `dimensions` are all required — ' +
            'showing the empty state instead.' ,
        ) ;
    }

    // The legend is drawn in HTML under the frame, so nothing is reserved for it
    // in the margin any more and the plot gets that room back.
    const { margin : resolvedMargin , axisBottom , axisLeft } = useChartLayout
    ({
        kind    : CARTESIAN ,
        margin ,
        xAxis ,
        yAxis ,
    }) ;

    // A dimension is an accessor read on every bar, so its legend value is the
    // total of that slice across them.
    const legendValues = useMemo
    (
        () => dimensions?.map( dimension => sumBy( data , dimension?.value ) ) ,
        [ dimensions , data ] ,
    ) ;

    const legendNames = useMemo
    (
        () => dimensions?.map( dimension => dimension?.id ) ,
        [ dimensions ] ,
    ) ;

    const legendProps = useChartLegend
    ({
        colors ,
        legend ,
        names  : legendNames ,
        values : legendValues ,
    }) ;

    // The bar carries both its own slice and the datum it belongs to.
    const tooltip = useCallback
    (
        ( { bar } ) => (
            <ChartTooltip
                title = { bar?.datum?.id }
                color = { bar?.color }
                label = { bar?.id }
                value = { tooltipValue( { datum : bar , formatted : valueFormat ? bar?.formattedValue : undefined , tooltipFormat , value : bar?.value } ) }
            />
        ) ,
        [ tooltipFormat , valueFormat ] ,
    ) ;

    return (
        <ChartFrame
            ariaDescribedBy = { ariaDescribedBy }
            ariaLabel       = { ariaLabel }
            ariaLabelledBy  = { ariaLabelledBy }
            aspect          = { aspect }
            className       = { className }
            data            = { data }
            empty           = { invalid }
            emptyLabel      = { emptyLabel }
            emptyProps      = { emptyProps }
            emptyState      = { emptyState }
            height          = { height }
            legend          = { legendProps }
            loading         = { loading }
            maxHeight       = { maxHeight }
        >
            <ResponsiveMarimekko
                animate      = { animate && !reduceMotion }
                axisBottom   = { axisBottom }
                axisLeft     = { axisLeft }
                axisRight    = { null }
                axisTop      = { null }
                borderColor  = {{ from : 'color' , modifiers : [ [ 'darker' , 0.8 ] ] }}
                borderWidth  = { borderWidth }
                colors       = { colors }
                data         = { data }
                dimensions   = { dimensions }
                id           = { id }
                innerPadding = { innerPadding }
                layout       = { layout }
                margin       = { resolvedMargin }
                offset       = { offset }
                outerPadding = { outerPadding }
                theme        = { theme }
                tooltip      = { tooltip }
                value        = { value }
                valueFormat  = { valueFormat }
                { ...rest }
                { ...nivoProps }
            />
        </ChartFrame>
    ) ;
} ;

MarimekkoChart.displayName = 'MarimekkoChart' ;

export default MarimekkoChart ;
