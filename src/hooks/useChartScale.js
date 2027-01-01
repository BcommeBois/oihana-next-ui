'use client' ;

/**
 * How much a chart grows with the texts of the page.
 *
 * @module hooks/useChartScale
 */

import useDisplay from '../contexts/display/useDisplay' ;

/**
 * Past it a chart stops : its texts share a width that does not grow, and would end up over each other.
 * @type {number}
 */
export const MAX_CHART_SCALE = 1.5 ;

/**
 * The ratio a chart multiplies its texts, its margins and its height in pixels by.
 *
 * The texts of a chart are drawn in pixels, out of reach of the size the reader
 * chose for the page. This is that size, `1` at 100 %, held at {@link MAX_CHART_SCALE}.
 *
 * @returns {number} From the smallest size offered up to 1.5 — `1` without a `display` provider.
 *
 * @example
 * ```jsx
 * const scale = useChartScale() ;
 *
 * <ResponsiveBar labelSkipHeight={ 14 * scale } ... />
 * ```
 */
const useChartScale = () => Math.min( useDisplay().scale , MAX_CHART_SCALE ) ;

export default useChartScale ;
