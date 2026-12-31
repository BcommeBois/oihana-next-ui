'use client' ;

/**
 * Pie / donut chart.
 *
 * @module components/charts/PieChart
 */

import { useCallback , useMemo } from 'react' ;

import { ArcLabelComponent , ArcLinkLabelComponent } from '@nivo/arcs' ;

import { ResponsivePie , ResponsivePieCanvas } from '@nivo/pie' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import useChartLayout  from '../../hooks/useChartLayout' ;
import useChartLegend  from '../../hooks/useChartLegend' ;
import usePalette from '../../hooks/usePalette' ;
import usePieLabels    from '../../hooks/usePieLabels' ;
import useChartTheme   from '../../hooks/useChartTheme' ;

import { RADIAL } from '../../themes/charts/layout' ;
import { NIVO }   from '../../themes/charts/palettes' ;

import getLabelText   from '../../helpers/charts/getLabelText' ;
import inheritedColor from '../../helpers/charts/inheritedColor' ;

import { LABEL_OUTLINE_COLOR , LABEL_OUTLINE_WIDTH } from '../../themes/charts/theme' ;

import { tooltipValue } from '../../themes/charts/tooltip' ;

import ChartFrame   from './ChartFrame' ;
import ChartTooltip from './ChartTooltip' ;

/**
 * The halo of the arc labels, written as inherited SVG paint properties.
 *
 * It cannot come from the theme : nivo styles the labels inside the arcs and
 * the ones at the end of the leader lines from the same `labels.text` node,
 * and only the first kind wants it — the second sits out on the page
 * background in `base-content`, where a light halo circles light text in
 * white and erases it in dark mode.
 *
 * `stroke`, `stroke-width`, `stroke-linejoin` and `paint-order` all inherit,
 * so a wrapper `<g>` around the arc label alone reaches its `<text>` and
 * nothing else. `paint-order` puts the stroke behind the fill, which is what
 * makes it a halo rather than a smear over the glyphs — the same thing nivo
 * does by drawing a stroked copy underneath, done in one element. The width
 * doubles for the same reason nivo doubles it : a stroke is centered on the
 * outline, so half of it lands inside the glyph.
 *
 * @type {Object}
 */
const ARC_LABEL_HALO =
{
    paintOrder     : 'stroke fill' ,
    stroke         : LABEL_OUTLINE_COLOR ,
    strokeLinejoin : 'round' ,
    strokeWidth    : LABEL_OUTLINE_WIDTH * 2 ,
} ;

/**
 * nivo's own arc label, wrapped in the halo.
 *
 * Declared at module level so its identity is stable : passed as
 * `arcLabelsComponent`, a fresh function on every render would remount the
 * whole label layer and drop its transitions.
 *
 * @param {Object} props - The `arcLabelsComponent` props — `{ datum , label , style }`.
 * @returns {React.ReactNode} The label, haloed.
 */
const HaloedArcLabel = ( props ) => (
    <g style={ ARC_LABEL_HALO }>
        <ArcLabelComponent { ...props } />
    </g>
) ;

/**
 * nivo's own label at the end of a leader line, line included : without the room for its text, neither is drawn.
 *
 * At module level, as `HaloedArcLabel`.
 *
 * @param {Object} props - The `arcLinkLabelComponent` props — `{ datum , label , style }`.
 * @returns {React.ReactNode}
 */
const LinkedArcLabel = ( props ) => props.label === '' ? null : <ArcLinkLabelComponent { ...props } /> ;

/** The color of a line : the one of its arc. */
const LINE_COLOR = { from : 'color' } ;

/** The two parts of the default label : a name too long is shortened, the value after it is whole or left out. */
const nameOf  = ( datum ) => String( datum.id ) ;
const endOf = ( datum ) => ` (${ datum.formattedValue })` ;

/** Without the props that are `undefined` : they would erase the ones they are spread over. */
const defined = props => Object.fromEntries( Object.entries( props ?? {} ).filter( ( [ , value ] ) => value !== undefined ) ) ;

/**
 * Pie chart, drawn as a donut by default.
 *
 * `innerRadius` drives the hole : `0.5` gives a donut, `0` a full pie. The
 * donut is the default because the middle of a pie carries no information
 * and the slices are compared by angle either way.
 *
 * Arc link labels (the leader lines pointing outside the circle) are on by
 * default. The circle makes room for them, each one where it stands, and the
 * ones still too long are shortened : the name first, and the value after it is
 * whole or left out. An arc without the room for a few letters has no line either.
 * Turning them off gives the room back.
 *
 * **Only the labels inside the arcs carry a halo.** The theme cannot say that
 * — nivo styles both kinds of label from a single `labels.text` node — so it
 * is said on the arc label itself, see `ARC_LABEL_HALO`. The leader labels are
 * left alone, being ordinary text on the page background, exactly like an axis
 * tick. `arcLabelOutline={ false }` removes the halo.
 *
 * The canvas renderer draws its labels itself and takes no component, so it
 * has no halo. It is the renderer for thousands of arcs, which carry no
 * readable label anyway.
 *
 * **The leader labels take their color from CSS** in the SVG renderer. nivo animates the color it is
 * given, and cannot go from the `currentColor` of the first paint to the one of the theme.
 *
 * @param {Object} props
 * @param {boolean} [props.animate=true] - Animate transitions ; forced off under `prefers-reduced-motion`.
 * @param {boolean} [props.arcLabelOutline=true] - Halo behind the labels inside the arcs. Ignored by the canvas renderer — see above.
 * @param {boolean} [props.arcLabels=true] - Draw the value inside each arc, in the arc's own color darkened.
 * @param {Function|string} [props.arcLinkLabel] - Label accessor for the leader lines ; defaults to `id (value)`.
 * @param {boolean} [props.arcLinkLabels=true] - Draw the leader lines outside the circle.
 * @param {string} [props.ariaDescribedBy] - Id of a longer description elsewhere on the page.
 * @param {string} [props.ariaLabel] - Text alternative. Without one the chart is invisible to a screen reader.
 * @param {string} [props.ariaLabelledBy] - Id of an existing visible label, used instead of `ariaLabel`.
 * @param {string|number} [props.aspect] - CSS aspect ratio ; takes precedence over `height`.
 * @param {number} [props.borderWidth=1] - Arc border width — what separates arcs from the background.
 * @param {string} [props.className] - Additional classes for the frame.
 * @param {number} [props.cornerRadius=3] - Rounding of the arc corners.
 * @param {string} [props.emptyLabel] - Text shown when there is nothing to plot. Defaults to the one of `ChartFrame`.
 * @param {Object} [props.emptyProps] - Spread onto the default empty state : `icon`, `description`, `actions`… Left aside with `emptyState`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {number|string} [props.height=400] - Frame height.
 * @param {number} [props.innerRadius=0.5] - Hole size, `0` to `1`. `0` gives a full pie.
 * @param {boolean|string|Object} [props.legend='bottom'] - `false`, a position — `'bottom'`, `'top'`, `'right'`, `'left'` — or `{ position , values , valueFormatter , marker , orientation , size , className , items }`.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the chart.
 * @param {Object} [props.margin] - Explicit margin overrides, merged over the computed one. With `left` or `right`, the circle no longer makes room for the labels : the ones too long are shortened.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height. Pair it with `aspect` : a circular chart takes its radius from the smaller inner dimension, so a fixed `height` leaves two empty bands on a narrow screen.
 * @param {Object} [props.nivoProps] - Escape hatch — spread last onto the nivo component.
 * @param {number} [props.padAngle=0.7] - Gap between arcs, in degrees.
 * @param {string|string[]} [props.palette='nivo'] - Series palette.
 * @param {string} [props.renderer='svg'] - `'svg'` or `'canvas'` (past ~2k arcs).
 * @param {Object} [props.theme] - Partial nivo theme, deeply merged over the DaisyUI one.
 * @param {Function} [props.tooltipFormat] - Formats the value in the TOOLTIP : `( value , datum ) => React.ReactNode`. Without it, the value follows `valueFormat`, and the active locale when there is none.
 * @param {string} [props.valueFormat] - d3-format string for values.
 *
 * @example
 * ```jsx
 * <PieChart
 *     data = { [ { id : 'python' , value : 339 } , { id : 'css' , value : 53 } ] }
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Full pie, no leader lines, legend on the right
 * <PieChart data={ data } innerRadius={ 0 } arcLinkLabels={ false } legend="right" />
 * ```
 */
const PieChart =
({
    animate = true ,
    arcLabelOutline = true ,
    arcLabels = true ,
    arcLinkLabel ,
    arcLinkLabels = true ,
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    borderWidth = 1 ,
    className ,
    cornerRadius = 3 ,
    data ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    height = 400 ,
    innerRadius = 0.5 ,
    legend = 'bottom' ,
    loading ,
    margin ,
    maxHeight ,
    nivoProps ,
    padAngle = 0.7 ,
    palette = NIVO ,
    renderer = 'svg' ,
    theme : themeOverrides ,
    tooltipFormat ,
    valueFormat ,
    ...rest
}) =>
{
    // The theme halo would reach the leader labels too — the arc labels get
    // theirs from `HaloedArcLabel` instead.
    const theme = useChartTheme( { labelOutlineWidth : 0 , overrides : themeOverrides } ) ;

    const colors = usePalette( { palette , count : data?.length ?? 0 } ) ;

    const reduceMotion = usePrefersReducedMotion() ;

    // The legend is drawn in HTML under the frame, so nothing is reserved for it
    // in the margin any more and the plot gets that room back.
    const { margin : resolvedMargin } = useChartLayout
    ({
        kind          : RADIAL ,
        margin ,
        outsideLabels : arcLinkLabels ,
    }) ;

    // One datum per arc, so a legend value is that datum's own — the one chart
    // family where it needs no summing and means exactly what it says.
    const legendNames = useMemo
    (
        () => data?.map( datum => datum?.label ?? datum?.id ) ,
        [ data ] ,
    ) ;

    const legendValues = useMemo( () => data?.map( datum => datum?.value ) , [ data ] ) ;

    const legendProps = useChartLegend
    ({
        colors ,
        legend ,
        names  : legendNames ,
        values : legendValues ,
    }) ;


    const tooltip = useCallback
    (
        ( { datum } ) => (
            <ChartTooltip
                color = { datum?.color }
                label = { datum?.label ?? datum?.id }
                value = { tooltipValue( { datum : datum , formatted : valueFormat ? datum?.formattedValue : undefined , tooltipFormat , value : datum?.value } ) }
            />
        ) ,
        [ tooltipFormat , valueFormat ] ,
    ) ;

    const canvas = renderer === 'canvas' ;

    const pie =
    {
        activeOuterRadiusOffset     : 8 ,
        arcLinkLabelsDiagonalLength : 10 ,
        arcLinkLabelsSkipAngle      : 10 ,
        arcLinkLabelsStraightLength : 12 ,
        arcLinkLabelsTextOffset     : 6 ,
        padAngle ,
        valueFormat ,
        ...defined( rest ) ,
        ...defined( nivoProps ) ,
    } ;

    const { enableArcLinkLabels = arcLinkLabels } = pie ;

    // As nivo reads it : a side that is not given is 0.
    const givenMargin = useMemo( () => ( pie.margin ? { bottom : 0 , left : 0 , right : 0 , top : 0 , ...pie.margin } : null ) , [ pie.margin ] ) ;

    const text = getLabelText( theme , pie.theme ) ;

    const named = !arcLinkLabel ;

    const { holder , label , margin : fitted , onLegend } = usePieLabels
    ( {
        colors    : pie.colors ?? colors ,
        data      : pie.data ?? data ,
        disabled  : !enableArcLinkLabels || 'arcLinkLabel' in pie ,
        keep      : !!givenMargin || margin?.left !== undefined || margin?.right !== undefined ,
        label     : named ? nameOf : arcLinkLabel ,
        margin    : givenMargin ?? resolvedMargin ,
        pie       : { innerRadius , ...pie } ,
        tail      : named ? endOf : undefined ,
        textStyle : text ,
    } ) ;

    // The canvas takes no component : the line of a label left out is there, and not seen.
    const lineColor = useMemo( () =>
    {
        const given = pie.arcLinkLabelsColor ?? LINE_COLOR ;
        const color = canvas ? inheritedColor( given , pie.theme ?? theme ) : null ;

        return color ? datum => label( datum ) === '' ? 'transparent' : color( datum ) : given ;
    }
    , [ canvas , label , pie.arcLinkLabelsColor , pie.theme , theme ] ) ;

    const Component = canvas ? ResponsivePieCanvas : ResponsivePie ;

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
            <div className="size-full" ref={ holder } style={ { color : text.fill } }>
                <Component
                    animate                 = { animate && !reduceMotion }
                    arcLabelsComponent      = { arcLabelOutline ? HaloedArcLabel : undefined }
                    arcLabelsSkipAngle      = { 10 }
                    arcLabelsTextColor      = {{ from : 'color' , modifiers : [ [ 'darker' , 2 ] ] }}
                    arcLinkLabel            = { label }
                    arcLinkLabelComponent   = { LinkedArcLabel }
                    arcLinkLabelsTextColor  = { canvas ? { theme : 'labels.text.fill' } : 'currentColor' }
                    arcLinkLabelsThickness  = { 2 }
                    borderColor             = {{ from : 'color' , modifiers : [ [ 'darker' , 0.8 ] ] }}
                    borderWidth             = { borderWidth }
                    colors                  = { colors }
                    cornerRadius            = { cornerRadius }
                    data                    = { data }
                    enableArcLabels         = { arcLabels }
                    enableArcLinkLabels     = { arcLinkLabels }
                    innerRadius             = { innerRadius }
                    margin                  = { fitted }
                    theme                   = { theme }
                    tooltip                 = { tooltip }
                    { ...pie }
                    arcLinkLabelsColor      = { lineColor }
                    forwardLegendData       = { onLegend }
                />
            </div>
        </ChartFrame>
    ) ;
} ;

PieChart.displayName = 'PieChart' ;

export default PieChart ;
