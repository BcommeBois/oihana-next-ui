'use client' ;

/**
 * Chord diagram — flows between entities.
 *
 * @module components/charts/ChordChart
 */

import { useCallback , useMemo } from 'react' ;

import { ResponsiveChord , ResponsiveChordCanvas } from '@nivo/chord' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import getLabelText     from '../../helpers/charts/getLabelText' ;
import isChordDataValid from '../../helpers/charts/isChordDataValid' ;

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
 * Totals what leaves one entity — its row of the matrix, diagonal excluded.
 *
 * `data[ i ][ i ]` is a flow from an entity to itself : zero in a well-formed
 * matrix, but counted it would inflate the figure with something that names
 * nothing. What the legend states is therefore what goes *out*.
 *
 * @param {Array<number[]>} [data] - The square matrix.
 * @param {number} row - The entity's index.
 * @returns {number} The outgoing total.
 */
const outgoingTotal = ( data , row ) => ( data?.[ row ] ?? [] ).reduce
(
    ( total , flow , column ) =>
        ( row === column || typeof flow !== 'number' || !Number.isFinite( flow ) ? total : total + flow ) ,
    0 ,
) ;

/**
 * Chord diagram.
 *
 * Shows flows *between* entities rather than values *of* entities — trade
 * between countries, transitions between states, traffic between pages.
 * Each entity is an arc on the circle, each flow a ribbon between two arcs.
 *
 * **`data` is a square matrix, not a list of objects** — the one chart in
 * the family with that shape. `data[i][j]` is the flow from `keys[i]` to
 * `keys[j]`, so the matrix must be exactly `keys.length × keys.length`.
 *
 * There are two tooltips because there are two things to hover : an arc
 * (one entity's total) and a ribbon (one flow, in both directions).
 *
 * **The labels take their color from CSS** in the SVG renderer. nivo animates the color it is given,
 * and cannot go from the `currentColor` of the first paint to the one of the theme.
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - Animate transitions ; forced off under `prefers-reduced-motion`.
 * @param {number} [props.arcBorderWidth=1] - Arc border width.
 * @param {number} [props.arcOpacity=1] - Arc opacity.
 * @param {string} [props.ariaDescribedBy] - Id of a longer description elsewhere on the page.
 * @param {string} [props.ariaLabel] - Text alternative. Without one the chart is invisible to a screen reader.
 * @param {string} [props.ariaLabelledBy] - Id of an existing visible label, used instead of `ariaLabel`.
 * @param {string|number} [props.aspect] - CSS aspect ratio ; takes precedence over `height`.
 * @param {string} [props.className] - Additional classes for the frame.
 * @param {number[][]} props.data - Square matrix of flows, `keys.length` on each side.
 * @param {string} [props.emptyLabel] - Text shown when there is nothing to plot. Defaults to the one of `ChartFrame`.
 * @param {Object} [props.emptyProps] - Spread onto the default empty state : `icon`, `description`, `actions`… Left aside with `emptyState`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {number|string} [props.height=460] - Frame height.
 * @param {number} [props.innerRadiusRatio=0.9] - Where the arcs start, as a share of the radius.
 * @param {string[]} props.keys - Entity names, in matrix order.
 * @param {number} [props.labelOffset=12] - Distance of the labels from the arcs.
 * @param {number} [props.labelRotation=-90] - Label rotation, in degrees.
 * @param {boolean|string|Object} [props.legend='bottom'] - `false`, a position — `'bottom'`, `'top'`, `'right'`, `'left'` — or `{ position , values , valueFormatter , marker , orientation , size , className , items }`.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the chart.
 * @param {Object} [props.margin] - Explicit margin overrides, merged over the computed one.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height. Pair it with `aspect` : a circular chart takes its radius from the smaller inner dimension, so a fixed `height` leaves two empty bands on a narrow screen.
 * @param {Object} [props.nivoProps] - Escape hatch — spread last onto the nivo component.
 * @param {number} [props.padAngle=0.02] - Gap between arcs, in radians.
 * @param {string|string[]} [props.palette='nivo'] - Entity palette.
 * @param {string} [props.renderer='svg'] - `'svg'` or `'canvas'`.
 * @param {number} [props.ribbonOpacity=0.5] - Ribbon opacity.
 * @param {Object} [props.theme] - Partial nivo theme, deeply merged over the DaisyUI one.
 * @param {Function} [props.tooltipFormat] - Formats the value in the TOOLTIP : `( value , datum ) => React.ReactNode`. Without it, the value follows `valueFormat`, and the active locale when there is none.
 * @param {string} [props.valueFormat] - d3-format string for values.
 *
 * @example
 * ```jsx
 * <ChordChart
 *     keys = { [ 'John' , 'Raoul' , 'Jane' ] }
 *     data = {[
 *         [ 0  , 15 , 8 ] ,
 *         [ 15 , 0  , 3 ] ,
 *         [ 8  , 3  , 0 ] ,
 *     ]}
 * />
 * ```
 */
const ChordChart =
({
    animate = true ,
    arcBorderWidth = 1 ,
    arcOpacity = 1 ,
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    className ,
    data ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    height = 460 ,
    innerRadiusRatio = 0.9 ,
    keys ,
    labelOffset = 12 ,
    labelRotation = -90 ,
    legend = 'bottom' ,
    loading ,
    margin ,
    maxHeight ,
    nivoProps ,
    padAngle = 0.02 ,
    palette = NIVO ,
    renderer = 'svg' ,
    ribbonOpacity = 0.5 ,
    theme : themeOverrides ,
    tooltipFormat ,
    valueFormat ,
    ...rest
}) =>
{
    // Every label of a chord sits OUTSIDE the ring, on the page background, and
    // is written in `base-content` — so it wants the tick treatment, not the
    // data-label one. The halo the theme puts on `labels.text` is light
    // whatever the theme : in dark mode it would circle light text in white
    // and thicken it into a blot. This chart has no label on a mark to lose.
    const textScale = useChartScale() ;

    const theme = useChartTheme( { labelOutlineWidth : 0 , overrides : themeOverrides } ) ;

    const colors = usePalette( { palette , count : keys?.length ?? 0 } ) ;

    const reduceMotion = usePrefersReducedMotion() ;

    // A matrix that does not match `keys` throws while rendering rather than
    // drawing nothing, so it is caught here and shown as the empty state.
    const invalid = !isChordDataValid( data , keys ) ;

    if ( invalid && process.env.NODE_ENV === 'development' )
    {
        console.warn(
            '[ChordChart] `data` must be a square matrix of exactly `keys.length` rows and columns — ' +
            'showing the empty state instead.' ,
        ) ;
    }

    // The legend is drawn in HTML under the frame, so nothing is reserved for it
    // in the margin any more and the plot gets that room back.
    const { margin : resolvedMargin } = useChartLayout
    ({
        kind          : RADIAL ,
        margin ,
        outsideLabels : true ,
    }) ;

    const legendValues = useMemo
    (
        () => keys?.map( ( _ , row ) => outgoingTotal( data , row ) ) ,
        [ keys , data ] ,
    ) ;

    const legendProps = useChartLegend
    ({
        colors ,
        legend ,
        names  : keys ,
        values : legendValues ,
    }) ;


    const arcTooltip = useCallback
    (
        ( { arc } ) => (
            <ChartTooltip
                color = { arc?.color }
                label = { arc?.label ?? arc?.id }
                value = { tooltipValue( { datum : arc , formatted : valueFormat ? arc?.formattedValue : undefined , tooltipFormat , value : arc?.value } ) }
            />
        ) ,
        [ tooltipFormat , valueFormat ] ,
    ) ;

    // A ribbon carries a flow each way, so both ends are listed.
    const ribbonTooltip = useCallback
    (
        ( { ribbon } ) => (
            <ChartTooltip
                items =
                {[
                    {
                        color : ribbon?.source?.color ,
                        label : `${ ribbon?.source?.id } → ${ ribbon?.target?.id }` ,
                        value : tooltipValue( { datum : ribbon?.source , formatted : valueFormat ? ribbon?.source?.formattedValue : undefined , tooltipFormat , value : ribbon?.source?.value } ) ,
                    } ,
                    {
                        color : ribbon?.target?.color ,
                        label : `${ ribbon?.target?.id } → ${ ribbon?.source?.id }` ,
                        value : tooltipValue( { datum : ribbon?.target , formatted : valueFormat ? ribbon?.target?.formattedValue : undefined , tooltipFormat , value : ribbon?.target?.value } ) ,
                    } ,
                ]}
            />
        ) ,
        [ tooltipFormat , valueFormat ] ,
    ) ;

    const canvas = renderer === 'canvas' ;

    const Component = canvas ? ResponsiveChordCanvas : ResponsiveChord ;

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
            <div className="size-full" style={ { color : getLabelText( theme , nivoProps?.theme ).fill } }>
                <Component
                    animate           = { animate && !reduceMotion }
                    arcBorderColor    = {{ from : 'color' , modifiers : [ [ 'darker' , 0.8 ] ] }}
                    arcBorderWidth    = { arcBorderWidth }
                    arcOpacity        = { arcOpacity }
                    arcTooltip        = { arcTooltip }
                    colors            = { colors }
                    data              = { data }
                    innerRadiusRatio  = { innerRadiusRatio }
                    keys              = { keys }
                    labelOffset       = { labelOffset * textScale }
                    labelRotation     = { labelRotation }
                    labelTextColor    = { canvas ? { theme : 'labels.text.fill' } : 'currentColor' }
                    margin            = { resolvedMargin }
                    padAngle          = { padAngle }
                    ribbonBorderColor = {{ from : 'color' , modifiers : [ [ 'darker' , 0.8 ] ] }}
                    ribbonBorderWidth = { 1 }
                    ribbonOpacity     = { ribbonOpacity }
                    ribbonTooltip     = { ribbonTooltip }
                    theme             = { theme }
                    valueFormat       = { valueFormat }
                    { ...rest }
                    { ...nivoProps }
                />
            </div>
        </ChartFrame>
    ) ;
} ;

ChordChart.displayName = 'ChordChart' ;

export default ChordChart ;
