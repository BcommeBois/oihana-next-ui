'use client' ;

/**
 * Radar chart.
 *
 * @module components/charts/RadarChart
 */

import { useCallback , useMemo } from 'react' ;

import { ResponsiveRadar } from '@nivo/radar' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import useChartLayout  from '../../hooks/useChartLayout' ;
import useChartLegend  from '../../hooks/useChartLegend' ;
import usePalette from '../../hooks/usePalette' ;
import useChartScale   from '../../hooks/useChartScale' ;
import useChartTheme   from '../../hooks/useChartTheme' ;

import { RADIAL } from '../../themes/charts/layout' ;
import { NIVO }   from '../../themes/charts/palettes' ;

import { tooltipValue } from '../../themes/charts/tooltip' ;

import ChartFrame   from './ChartFrame' ;
import ChartTooltip from './ChartTooltip' ;

/**
 * Derives the series keys from the first datum when `keys` is omitted :
 * every numeric field that is not the index.
 *
 * @param {Object[]} [data] - The chart data.
 * @param {string} [indexBy] - The index field.
 * @returns {string[]} The inferred keys.
 */
const inferKeys = ( data , indexBy ) =>
{
    const first = data?.[ 0 ] ;

    if ( !first )
    {
        return [] ;
    }

    return Object.keys( first ).filter( ( key ) => key !== indexBy && typeof first[ key ] === 'number' ) ;
} ;

/**
 * Radar chart.
 *
 * Plots several series over the same set of dimensions, each dimension its
 * own spoke — for comparing profiles rather than magnitudes, which is what
 * it is good at and a bar chart is not.
 *
 * **SVG only** : nivo ships no canvas renderer for this chart, hence no
 * `renderer` prop. It is not a chart that scales to the point of needing
 * one anyway — past a handful of series the polygons stop being readable.
 *
 * The dimension labels sit outside the polygon, so the margin reserves room
 * for them on all four sides.
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - Animate transitions ; forced off under `prefers-reduced-motion`.
 * @param {string} [props.ariaDescribedBy] - Id of a longer description elsewhere on the page.
 * @param {string} [props.ariaLabel] - Text alternative. Without one the chart is invisible to a screen reader.
 * @param {string} [props.ariaLabelledBy] - Id of an existing visible label, used instead of `ariaLabel`.
 * @param {string|number} [props.aspect] - CSS aspect ratio ; takes precedence over `height`.
 * @param {number} [props.borderWidth=2] - Outline width of each series polygon.
 * @param {string} [props.className] - Additional classes for the frame.
 * @param {string} [props.curve='linearClosed'] - Interpolation between spokes.
 * @param {Object[]} props.data - One object per dimension.
 * @param {number} [props.dotSize=8] - Size of the dots on each spoke.
 * @param {string} [props.emptyLabel] - Text shown when there is nothing to plot. Defaults to the one of `ChartFrame`.
 * @param {Object} [props.emptyProps] - Spread onto the default empty state : `icon`, `description`, `actions`… Left aside with `emptyState`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {boolean} [props.enableDots=true] - Draw the dots.
 * @param {number} [props.fillOpacity=0.25] - Opacity of the filled polygons.
 * @param {number} [props.gridLevels=5] - Number of concentric grid rings.
 * @param {string} [props.gridShape='circular'] - `'circular'` or `'linear'`.
 * @param {number|string} [props.height=400] - Frame height.
 * @param {string} [props.indexBy='id'] - Field holding the dimension name.
 * @param {string[]} [props.keys] - Series keys ; inferred from the first datum when omitted.
 * @param {boolean|string|Object} [props.legend='bottom'] - `false`, a position — `'bottom'`, `'top'`, `'right'`, `'left'` — or `{ position , values , valueFormatter , marker , orientation , size , className , items }`.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the chart.
 * @param {Object} [props.margin] - Explicit margin overrides, merged over the computed one.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height. Pair it with `aspect` : a circular chart takes its radius from the smaller inner dimension, so a fixed `height` leaves two empty bands on a narrow screen.
 * @param {Object} [props.nivoProps] - Escape hatch — spread last onto the nivo component.
 * @param {string|string[]} [props.palette='nivo'] - Series palette.
 * @param {Object} [props.theme] - Partial nivo theme, deeply merged over the DaisyUI one.
 * @param {Function} [props.tooltipFormat] - Formats the value in the TOOLTIP : `( value , datum ) => React.ReactNode`. Without it, the value follows `valueFormat`, and the active locale when there is none.
 * @param {string} [props.valueFormat] - d3-format string for values.
 *
 * @example
 * ```jsx
 * <RadarChart
 *     data    = { [ { taste : 'fruity' , chardonay : 93 , carmenere : 61 } ] }
 *     indexBy = "taste"
 * />
 * ```
 */
const RadarChart =
({
    animate = true ,
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    borderWidth = 2 ,
    className ,
    curve = 'linearClosed' ,
    data ,
    dotSize = 8 ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    enableDots = true ,
    fillOpacity = 0.25 ,
    gridLevels = 5 ,
    gridShape = 'circular' ,
    height = 400 ,
    indexBy = 'id' ,
    keys ,
    legend = 'bottom' ,
    loading ,
    margin ,
    maxHeight ,
    nivoProps ,
    palette = NIVO ,
    theme : themeOverrides ,
    tooltipFormat ,
    valueFormat ,
    ...rest
}) =>
{
    const textScale = useChartScale() ;

    const theme = useChartTheme( { overrides : themeOverrides } ) ;

    const resolvedKeys = useMemo
    (
        () => ( keys?.length ? keys : inferKeys( data , indexBy ) ) ,
        [ keys , data , indexBy ] ,
    ) ;

    const colors = usePalette( { palette , count : resolvedKeys.length } ) ;

    const reduceMotion = usePrefersReducedMotion() ;

    // The legend is drawn in HTML under the frame, so nothing is reserved for it
    // in the margin any more and the plot gets that room back.
    const { margin : resolvedMargin } = useChartLayout
    ({
        kind          : RADIAL ,
        margin ,
        outsideLabels : true ,
    }) ;

    // No `values` : a key carries one figure per axis, and the axes measure
    // different things. Adding a wine's `fruity` to its `bitter` yields a
    // number, not a total. `legend.values` as a function covers the caller who
    // has a real one.
    const legendProps = useChartLegend
    ({
        colors ,
        legend ,
        names : resolvedKeys ,
    }) ;


    // Radar hovers a whole spoke rather than a single point, so every series
    // shows up at once — hence the multi-row tooltip.
    const sliceTooltip = useCallback
    (
        ( { index , data : slice } ) => (
            <ChartTooltip
                title = { index }
                items = { slice?.map( ( datum ) =>
                ({
                    color : datum?.color ,
                    label : datum?.id ,
                    value : tooltipValue( { datum , formatted : valueFormat ? datum?.formattedValue : undefined , tooltipFormat , value : datum?.value } ) ,
                }) ) }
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
            emptyLabel      = { emptyLabel }
            emptyProps      = { emptyProps }
            emptyState      = { emptyState }
            height          = { height }
            legend          = { legendProps }
            loading         = { loading }
            maxHeight       = { maxHeight }
        >
            <ResponsiveRadar
                animate        = { animate && !reduceMotion }
                borderColor    = {{ from : 'color' }}
                borderWidth    = { borderWidth }
                colors         = { colors }
                curve          = { curve }
                data           = { data }
                dotBorderColor = {{ theme : 'background' }}
                dotBorderWidth = { 2 }
                dotColor       = {{ from : 'color' }}
                dotSize        = { dotSize }
                enableDots     = { enableDots }
                fillOpacity    = { fillOpacity }
                gridLabelOffset = { 16 * textScale }
                gridLevels     = { gridLevels }
                gridShape      = { gridShape }
                indexBy        = { indexBy }
                keys           = { resolvedKeys }
                margin         = { resolvedMargin }
                sliceTooltip   = { sliceTooltip }
                theme          = { theme }
                valueFormat    = { valueFormat }
                { ...rest }
                { ...nivoProps }
            />
        </ChartFrame>
    ) ;
} ;

RadarChart.displayName = 'RadarChart' ;

export default RadarChart ;
