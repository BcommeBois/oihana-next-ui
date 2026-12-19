/**
 * How far past the target the scale of a gauge runs, by default : the marker
 * keeps a sliver of band to sit on when the value lands exactly on its target.
 *
 * @type {number}
 */
export const TARGET_GAUGE_HEADROOM = 1.1 ;

/**
 * The geometry of a gauge that measures a value against a target — the
 * bands, the scale and the two rates —, worked out once for every size it is
 * drawn at : a card and a tile showing the same reading cannot drift.
 *
 * Drawn with `components/metrics/CategoryBar` : `items` = `bands`, `max`,
 * `marker` on the target, `measure` on the value.
 *
 * ### The bands are milestones, not thresholds
 *
 *     expected : 0 → what was expected by now (when it is known)
 *     target   : that edge → the target
 *     beyond   : the target → the end of the scale
 *
 * Read in one glance : the measure passes the first band → **ahead of the
 * curve** ; it reaches the marker → **the target is met** ; it enters the
 * last band → **beyond**. Colours cut at 80 % or 100 % would be an opinion ;
 * these edges are the target's own.
 *
 * 🚨 **A negative value gets NO bar** (`drawsGauge : false`) : a bar floored at
 * zero would read as « nothing done » where the truth is « below zero ». The
 * caller writes the sentence.
 *
 * @module helpers/charts/targetGaugeBands
 *
 * @param {Object}  options
 * @param {?number} options.target     - The target.
 * @param {?number} [options.value]    - The value measured ; not a finite number, nothing is measured.
 * @param {?number} [options.expected] - What was expected by now ; kept within 0 and the target.
 * @param {number}  [options.headroom=1.1] - How far past the target the scale runs.
 * @param {Object}  [options.labels]   - `{ expected , toTarget , beyond }` : the band names, already translated.
 *
 * @returns {?{
 *   bands        : Array<{ key : string , name : string , value : number }> ,
 *   max          : number ,
 *   hasValue     : boolean ,
 *   isNegative   : boolean ,
 *   drawsGauge   : boolean ,
 *   expectedEdge : ?number ,
 *   rate         : ?number ,
 *   ahead        : ?number ,
 * }} `null` when there is no target to draw against — which is NOT a target
 *    of zero, and the caller says so in words. `rate` : the value against the
 *    target ; `ahead` : against what was expected by now.
 *
 * @example
 * ```js
 * import targetGaugeBands from 'oihana-next-ui/helpers/charts/targetGaugeBands' ;
 *
 * const gauge = targetGaugeBands( { target : 1200 , value : 480 , expected : 600 } ) ;
 * // { rate : 0.4 , ahead : 0.8 , drawsGauge : true , max : 1320 , bands : [ … ] , … }
 *
 * <CategoryBar items={ gauge.bands } marker={ { value : 1200 } } max={ gauge.max } measure={ gauge.drawsGauge ? { value : 480 } : undefined } />
 * ```
 */
const targetGaugeBands = ( { target , value , expected , headroom = TARGET_GAUGE_HEADROOM , labels = {} } = {} ) =>
{
    if ( !Number.isFinite( target ) || target <= 0 )
    {
        return null ;
    }

    const hasValue   = Number.isFinite( value ) ;
    const isNegative = hasValue && value < 0 ;
    const drawsGauge = hasValue && !isNegative ;

    const expectedEdge = Number.isFinite( expected ) ? Math.max( 0 , Math.min( expected , target ) ) : null ;

    // The scale holds the target AND whatever went past it : otherwise the
    // measure clamps to the edge and stops pointing at anything.
    const max = Math.max( target * ( Number.isFinite( headroom ) && headroom > 1 ? headroom : 1 ) , drawsGauge ? value : 0 ) ;

    const bands = expectedEdge === null
        ? [ { key : 'target' , name : labels.toTarget ?? 'To the target' , value : target } ]
        : [
            { key : 'expected' , name : labels.expected ?? 'Expected to date' , value : expectedEdge } ,
            { key : 'target'   , name : labels.toTarget ?? 'To the target'    , value : target - expectedEdge } ,
        ] ;

    bands.push( { key : 'beyond' , name : labels.beyond ?? 'Beyond the target' , value : Math.max( 0 , max - target ) } ) ;

    return {
        bands ,
        max ,
        hasValue ,
        isNegative ,
        drawsGauge ,
        expectedEdge ,
        rate  : hasValue ? value / target : null ,
        ahead : hasValue && Number.isFinite( expectedEdge ) && expectedEdge > 0 ? value / expectedEdge : null ,
    } ;
} ;

export default targetGaugeBands ;
