/**
 * The style nivo gives to the labels around a chart.
 *
 * A theme given through `nivoProps` replaces the one of the chart : it is read as nivo does, `labels.text`
 * over `text`, over its own defaults.
 *
 * @module helpers/charts/getLabelText
 */

/** The defaults of nivo, without its gray : the color of the chart follows the theme of the page. */
const DEFAULTS = { fontFamily : 'sans-serif' , fontSize : 11 } ;

/**
 * @param {Object} theme - The theme of the chart.
 * @param {Object} [given] - The one of `nivoProps`.
 *
 * @returns {{ fill : string , fontFamily : string , fontSize : number|string , fontWeight : number|string }}
 *
 * @example
 * ```js
 * const { fill , fontSize } = getLabelText( theme , nivoProps?.theme ) ;
 * ```
 */
const getLabelText = ( theme , given ) => given
    ? { ...DEFAULTS , fill : theme.labels.text.fill , ...given.text , ...given.labels?.text }
    : theme.labels.text ;

export default getLabelText ;
