'use client' ;

/**
 * Line chart.
 *
 * @module components/charts/LineChart
 */

import { useCallback , useMemo } from 'react' ;

import { ResponsiveLine , ResponsiveLineCanvas } from '@nivo/line' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import useChartLayout  from '../../hooks/useChartLayout' ;
import useChartLegend  from '../../hooks/useChartLegend' ;
import usePalette from '../../hooks/usePalette' ;
import useChartTheme   from '../../hooks/useChartTheme' ;

import { formatTimeTick } from '../../themes/charts/axes' ;
import { CARTESIAN }      from '../../themes/charts/layout' ;
import { NIVO }           from '../../themes/charts/palettes' ;

import { tooltipValue } from '../../themes/charts/tooltip' ;

import { LINE } from '../../themes/components/metricLegend' ;

import ChartFrame   from './ChartFrame' ;
import ChartTooltip from './ChartTooltip' ;

/**
 * Expands the `xScale` shorthand into a nivo scale config.
 *
 * The `'time'` case is the one worth automating : nivo needs `format` to
 * parse string dates but must not receive it for real `Date` objects, and
 * getting that wrong yields an empty chart with no error.
 *
 * @param {string|Object} [xScale] - The shorthand or a full nivo scale config.
 * @param {Object[]} [data] - The chart series, used to sniff the x type.
 * @returns {Object} A nivo scale config.
 */
const resolveXScale = ( xScale , data ) =>
{
    if ( xScale && typeof xScale === 'object' )
    {
        return xScale ;
    }

    const type = xScale ?? 'point' ;

    if ( type !== 'time' )
    {
        return { type } ;
    }

    const firstX = data?.[ 0 ]?.data?.[ 0 ]?.x ;

    return {
        type      : 'time' ,
        useUTC    : false ,
        precision : 'day' ,
        ...( typeof firstX === 'string' ? { format : '%Y-%m-%d' } : {} ) ,
    } ;
} ;

/**
 * Expands the `yScale` shorthand into a nivo scale config.
 *
 * @param {string|Object} [yScale] - The shorthand or a full nivo scale config.
 * @param {boolean} [stacked=false] - Whether series stack.
 * @param {boolean} [filled=false] - Whether the area under the lines is filled.
 * @returns {Object} A nivo scale config.
 */
export const resolveYScale = ( yScale , stacked = false , filled = false ) =>
{
    if ( yScale && typeof yScale === 'object' )
    {
        return { stacked , ...yScale } ;
    }

    const type = yScale ?? 'linear' ;

    // A log scale cannot take min/max 'auto' with a zero floor.
    if ( type === 'log' )
    {
        return { type : 'log' , base : 10 } ;
    }

    // The area is filled down to zero, which an axis that starts higher puts under the chart.
    return { type , min : 'auto' , max : 'auto' , stacked , ...( filled ? { clamp : true } : {} ) } ;
} ;

/**
 * Renders a tooltip x value, which is a `Date` on a time scale — and a Date
 * put straight into JSX throws.
 *
 * @param {*} value - The raw x value.
 * @returns {React.ReactNode} Something React can render.
 */
const formatTooltipX = ( value ) => ( value instanceof Date ? formatTimeTick( value ) : value ) ;

/**
 * Line chart.
 *
 * Wraps nivo's line chart with the DaisyUI theme, automatic margins and
 * legend presets. Data keeps the native nivo shape :
 * `[ { id , data : [ { x , y } ] } ]`.
 *
 * `useMesh` is forced on — it is the voronoi mesh that makes hovering
 * anywhere near a point work, and turning it off has no upside.
 *
 * Points are drawn hollow (filled with the background, outlined with the
 * series color) so overlapping series stay readable.
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - Animate transitions ; forced off under `prefers-reduced-motion`.
 * @param {string} [props.ariaDescribedBy] - Id of a longer description elsewhere on the page.
 * @param {string} [props.ariaLabel] - Text alternative. Without one the chart is invisible to a screen reader.
 * @param {string} [props.ariaLabelledBy] - Id of an existing visible label, used instead of `ariaLabel`.
 * @param {string|number} [props.aspect] - CSS aspect ratio ; takes precedence over `height`.
 * @param {string} [props.className] - Additional classes for the frame.
 * @param {string} [props.curve='linear'] - Interpolation — `'linear'`, `'monotoneX'`, `'step'`…
 * @param {string} [props.emptyLabel] - Text shown when there is nothing to plot. Defaults to the one of `ChartFrame`.
 * @param {Object} [props.emptyProps] - Spread onto the default empty state : `icon`, `description`, `actions`… Left aside with `emptyState`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {boolean} [props.enableArea=false] - Fill the area below each line.
 * @param {boolean} [props.enablePoints=true] - Draw the data points.
 * @param {number|string} [props.height=400] - Frame height.
 * @param {boolean|string|Object} [props.legend='bottom'] - `false`, a position — `'bottom'`, `'top'`, `'right'`, `'left'` — or `{ position , values , valueFormatter , marker , orientation , size , className , items }`. Marked with a stroke rather than a dot : a curve is legended by a line.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the chart.
 * @param {Object} [props.margin] - Explicit margin overrides, merged over the computed one.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height. Pair it with `aspect` : a circular chart takes its radius from the smaller inner dimension, so a fixed `height` leaves two empty bands on a narrow screen.
 * @param {Object} [props.nivoProps] - Escape hatch — spread last onto the nivo component.
 * @param {string|string[]} [props.palette='nivo'] - Series palette.
 * @param {string} [props.renderer='svg'] - `'svg'` or `'canvas'` (past ~2k points).
 * @param {boolean} [props.stacked=false] - Stack the series on the y axis.
 * @param {Object} [props.theme] - Partial nivo theme, deeply merged over the DaisyUI one.
 * @param {Object|boolean} [props.xAxis] - Bottom axis — `{ legend , format , tickRotation , hide }`.
 * @param {string|Function} [props.xFormat] - d3-format string, or `( value ) => string`, for x values ; this chart's equivalent of `valueFormat`.
 * @param {string|Object} [props.xScale='point'] - `'point'`, `'time'`, `'linear'`, or a nivo scale config.
 * @param {Object|boolean} [props.yAxis] - Left axis — `{ legend , format , hide }`.
 * @param {Function} [props.tooltipFormat] - Formats the value in the TOOLTIP : `( value , datum ) => React.ReactNode`. Without it, the value follows the chart's own format, and the active locale when there is none.
 * @param {string|Function} [props.yFormat] - d3-format string, or `( value ) => string`, for y values ; this chart's equivalent of `valueFormat`. Without it the tooltip shows the value as a number of the active locale (`1 234 567,89`), never nivo's raw `1234567.89`.
 * @param {string|Object} [props.yScale='linear'] - `'linear'`, `'log'`, or a nivo scale config.
 *
 * @example
 * ```jsx
 * <LineChart
 *     data  = { [ { id : 'france' , data : [ { x : 'plane' , y : 431 } ] } ] }
 *     xAxis = {{ legend : 'transportation' }}
 *     yAxis = {{ legend : 'count' }}
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Amounts — the tooltip gives the exact figure, the axis a compact one
 * <LineChart
 *     data    = { revenue }
 *     yAxis   = {{ format : value => compact( value ) }}
 *     yFormat = { value => euros.format( value ) } // euros = new Intl.NumberFormat( lang , { style : 'currency' , currency : 'EUR' } )
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Time axis — ticks are formatted in the active locale
 * <LineChart data={ series } xScale="time" xAxis={{ legend : 'date' }} />
 * ```
 */
const LineChart =
({
    animate = true ,
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    className ,
    curve = 'linear' ,
    data ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    enableArea = false ,
    enablePoints = true ,
    height = 400 ,
    legend = 'bottom' ,
    loading ,
    margin ,
    maxHeight ,
    nivoProps ,
    palette = NIVO ,
    renderer = 'svg' ,
    stacked = false ,
    theme : themeOverrides ,
    xAxis ,
    xFormat ,
    xScale ,
    yAxis ,
    tooltipFormat ,
    yFormat ,
    yScale ,
    ...rest
}) =>
{
    const theme = useChartTheme( { overrides : themeOverrides } ) ;

    const colors = usePalette( { palette , count : data?.length ?? 0 } ) ;

    const reduceMotion = usePrefersReducedMotion() ;

    const resolvedXScale = useMemo( () => resolveXScale( xScale , data ) , [ xScale , data ] ) ;
    const resolvedYScale = useMemo( () => resolveYScale( yScale , stacked , enableArea ) , [ yScale , stacked , enableArea ] ) ;

    // The legend is drawn in HTML under the frame, so nothing is reserved for it
    // in the margin any more and the plot gets that room back.
    const { margin : resolvedMargin , axisBottom , axisLeft } = useChartLayout
    ({
        kind       : CARTESIAN ,
        margin ,
        xAxis ,
        xScaleType : resolvedXScale?.type ,
        yAxis ,
    }) ;

    const legendNames = useMemo( () => data?.map( serie => serie?.id ) , [ data ] ) ;

    // No `values` : a serie here is a curve, and the sum of its `y` over an x axis
    // is not a total of anything. A caller who has one passes `legend.values` as a
    // function.
    const legendProps = useChartLegend
    ({
        colors ,
        legend ,
        marker : LINE ,
        names  : legendNames ,
    }) ;

    const tooltip = useCallback
    (
        ( { point } ) => (
            <ChartTooltip
                // Same trap on x : `xFormatted` is `'' + x` without an `xFormat`, so a
                // time scale's Date reached `formatTooltipX` as a string and was never
                // formatted.
                title = { xFormat ? point?.data?.xFormatted : formatTooltipX( point?.data?.x ) }
                color = { point?.seriesColor ?? point?.color }
                label = { point?.seriesId }
                value = { tooltipValue( { datum : point , formatted : yFormat ? point?.data?.yFormatted : undefined , tooltipFormat , value : point?.data?.y } ) }
            />
        ) ,
        [ tooltipFormat , xFormat , yFormat ] ,
    ) ;

    const Component = renderer === 'canvas' ? ResponsiveLineCanvas : ResponsiveLine ;

    return (
        <ChartFrame
            ariaDescribedBy = { ariaDescribedBy }
            ariaLabel       = { ariaLabel }
            ariaLabelledBy  = { ariaLabelledBy }
            aspect          = { aspect }
            className       = { className }
            data            = { data }
            emptyLabel      = { emptyLabel }
            emptyProps      = { emptyProps }
            emptyState      = { emptyState }
            height          = { height }
            legend          = { legendProps }
            loading         = { loading }
            maxHeight       = { maxHeight }
        >
            <Component
                animate           = { animate && !reduceMotion }
                axisBottom        = { axisBottom }
                axisLeft          = { axisLeft }
                axisRight         = { null }
                axisTop           = { null }
                colors            = { colors }
                curve             = { curve }
                data              = { data }
                enableArea        = { enableArea }
                enablePoints      = { enablePoints }
                margin            = { resolvedMargin }
                pointBorderColor  = {{ from : 'series.color' }}
                pointBorderWidth  = { 2 }
                pointColor        = {{ theme : 'background' }}
                pointSize         = { 8 }
                theme             = { theme }
                tooltip           = { tooltip }
                useMesh           = { true }
                xFormat           = { xFormat }
                xScale            = { resolvedXScale }
                yFormat           = { yFormat }
                yScale            = { resolvedYScale }
                { ...rest }
                { ...nivoProps }
            />
        </ChartFrame>
    ) ;
} ;

LineChart.displayName = 'LineChart' ;

export default LineChart ;
