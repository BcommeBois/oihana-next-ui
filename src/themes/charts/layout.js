/**
 * Chart layout — margin and axes resolved together.
 *
 * The two are dependent : each axis derives its title offset from the
 * resolved margin. That dependency is why they always appeared together in
 * every chart, and why they belong in one place.
 *
 * Grouping them also keeps the three margin strategies from leaking into
 * the components : a chart declares *what kind of thing it is* and gets the
 * right one, instead of importing the matching builder itself.
 *
 * **The legend used to be resolved here too**, and it no longer is : it is
 * drawn in HTML by `ChartFrame` from what `useChartLegend` builds, so it is
 * neither placed from the margin nor taken out of it.
 *
 * @module themes/charts/layout
 */

import { getChartAxis }                       from './axes' ;
import { getChartMargin , getGridMargin , getRadialMargin } from './margins' ;

/**
 * Axes along the bottom and left — bar, line, marimekko.
 * @type {string}
 */
export const CARTESIAN = 'cartesian' ;

/**
 * Drawn in a circle, no axes — pie, radial bar, radar, chord, polar bar, waffle.
 * @type {string}
 */
export const RADIAL = 'radial' ;

/**
 * Labels above and to the left — calendar, time range, heatmap.
 * @type {string}
 */
export const GRID = 'grid' ;

/**
 * The supported chart kinds.
 * @type {string[]}
 */
export const chartKinds = [ CARTESIAN , RADIAL , GRID ] ;

/** Multiplies every length of an object, and leaves the rest. */
const scaleLengths = ( lengths , textScale ) => textScale === 1 ? lengths : Object.fromEntries
(
    Object.entries( lengths ).map( ( [ key , value ] ) => [ key , typeof value === 'number' ? value * textScale : value ] ) ,
) ;

/** The same for an axis, where a number is not always a length : a rotation, a count of ticks. */
const scaleAxis = ( axis , textScale ) =>
{
    if ( !axis || textScale === 1 )
    {
        return axis ;
    }

    const { legendOffset , tickPadding , tickSize } = axis ;

    return { ...axis , ...scaleLengths( { legendOffset , tickPadding , tickSize } , textScale ) } ;
} ;

/**
 * Resolves a chart's margin and axes in one pass.
 *
 * **Axes are shown by default.** An omitted `xAxis` yields a plain axis with
 * ticks rather than no axis at all — matching nivo's own default, and what
 * a caller writing `<BarChart data indexBy />` expects. Hide one explicitly
 * with `xAxis={ false }` or `xAxis={{ hide : true }}`.
 *
 * @param {Object} [props]
 * @param {string} [props.kind='cartesian'] - `'cartesian'`, `'radial'` or `'grid'`.
 * @param {Object} [props.margin] - Explicit margin overrides, merged last.
 * @param {boolean} [props.outsideLabels=false] - Radial only — labels drawn outside the plotted shape.
 * @param {number} [props.textScale=1] - What the margin and the distances of an axis are multiplied by, to hold bigger texts. The explicit ones too.
 * @param {boolean} [props.weekdayLabels=false] - Grid only — spelled-out weekday names down the left.
 * @param {Object|boolean} [props.xAxis] - The x axis config.
 * @param {string} [props.xAxisPosition='bottom'] - `'bottom'` or `'top'` ; a heatmap labels its columns on top.
 * @param {string} [props.xScaleType] - Scale type ; `'time'` selects the localized tick formatter.
 * @param {Object|boolean} [props.yAxis] - The y axis config.
 *
 * @returns {{margin:Object,axisBottom:Object|null,axisTop:Object|null,axisLeft:Object|null}} The resolved layout.
 *
 * @example
 * ```js
 * getChartLayout( { kind : 'cartesian' , xAxis : { legend : 'country' } } ) ;
 * ```
 */
export const getChartLayout = ( {
    kind = CARTESIAN ,
    margin ,
    outsideLabels = false ,
    textScale = 1 ,
    weekdayLabels = false ,
    xAxis ,
    xAxisPosition = 'bottom' ,
    xScaleType ,
    yAxis ,
} = {} ) =>
{
    let resolvedMargin ;

    if ( kind === RADIAL )
    {
        resolvedMargin = getRadialMargin( { outsideLabels , margin } ) ;
    }
    else if ( kind === GRID )
    {
        resolvedMargin = getGridMargin( { weekdayLabels , xAxis , yAxis , margin } ) ;
    }
    else
    {
        resolvedMargin = getChartMargin( { xAxis , yAxis , margin } ) ;
    }

    const scaledMargin = scaleLengths( resolvedMargin , textScale ) ;

    // Nothing to draw an axis on.
    if ( kind === RADIAL )
    {
        return { margin : scaledMargin , axisBottom : null , axisTop : null , axisLeft : null } ;
    }

    const axisX = scaleAxis( getChartAxis
    ({
        axis     : xAxis ?? {} ,
        margin   : resolvedMargin ,
        position : xAxisPosition ,
        scale    : xScaleType ,
    }) , textScale ) ;

    const axisLeft = scaleAxis( getChartAxis( { axis : yAxis ?? {} , margin : resolvedMargin , position : 'left' } ) , textScale ) ;

    return {
        margin     : scaledMargin ,
        axisBottom : xAxisPosition === 'bottom' ? axisX : null ,
        axisTop    : xAxisPosition === 'top'    ? axisX : null ,
        axisLeft ,
    } ;
} ;

export default getChartLayout ;
