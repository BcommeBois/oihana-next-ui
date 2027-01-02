/**
 * Map class name generators.
 *
 * The engine draws the tiles ; everything the reader recognises as *this*
 * library — the marker, the frame it sits in — is ordinary DOM styled from the
 * theme tokens, which is the whole reason the markers are not a vector layer.
 *
 * @module themes/components/map
 *
 * @safelist
 * ## Marker colors
 * - bg-accent text-accent-content | bg-error text-error-content
 * - bg-info text-info-content | bg-neutral text-neutral-content
 * - bg-primary text-primary-content | bg-secondary text-secondary-content
 * - bg-success text-success-content | bg-warning text-warning-content
 *
 * ## Marker sizes
 * - size-5 | size-6 | size-8 | size-10 | size-12
 *
 * ## Cluster sizes
 * - size-9 | size-11 | size-14
 *
 * ## Control corners
 * - top-2 start-2 | top-2 end-2 | bottom-2 start-2 | bottom-8 end-2
 *
 * ## Source credit — same `!`, for the same reason
 * - [&_.maplibregl-ctrl-attrib]:bg-base-100/75! | [&_.maplibregl-ctrl-attrib]:text-base-content!
 * - [&_.maplibregl-ctrl-attrib_a]:text-base-content/80! | [&_.maplibregl-ctrl-attrib-button]:bg-white/70!
 *
 * ## Zoom, compass and full screen
 * - [[data-dark=true]_&_.maplibregl-ctrl-group]:bg-base-100! | [[data-dark=true]_&_.maplibregl-ctrl-group_button+button]:border-base-content/20!
 * - [[data-dark=true]_&_.maplibregl-ctrl-group_.maplibregl-ctrl-icon]:not-forced-colors:invert
 *
 * ## Texts and buttons of the engine, given in pixels : in `rem` they follow the size of the texts
 * - [&_.maplibregl-map]:text-[0.75rem]! | [&_.maplibregl-map]:leading-[1.25rem]!
 * - [&_.maplibregl-ctrl-scale]:text-[0.625rem]!
 * - [&_.maplibregl-ctrl-group_button]:size-[1.8125rem]!
 * - [&_button:not(.maplibregl-ctrl-globe,.maplibregl-ctrl-globe-enabled)>.maplibregl-ctrl-icon]:bg-size-[1.8125rem]!
 *
 * ## Popup — every one of these needs its `!`, see `getMapPopupClassNames`
 * - [&_.maplibregl-popup-content]:bg-base-100! | [&_.maplibregl-popup-content]:text-base-content!
 * - [&_.maplibregl-popup-content]:rounded-box! | [&_.maplibregl-popup-content]:p-0!
 * - [&_.maplibregl-popup-content]:shadow-lg!
 * - [&.maplibregl-popup-anchor-top_.maplibregl-popup-tip]:border-b-base-100!
 * - [&.maplibregl-popup-anchor-top-left_.maplibregl-popup-tip]:border-b-base-100!
 * - [&.maplibregl-popup-anchor-top-right_.maplibregl-popup-tip]:border-b-base-100!
 * - [&.maplibregl-popup-anchor-bottom_.maplibregl-popup-tip]:border-t-base-100!
 * - [&.maplibregl-popup-anchor-bottom-left_.maplibregl-popup-tip]:border-t-base-100!
 * - [&.maplibregl-popup-anchor-bottom-right_.maplibregl-popup-tip]:border-t-base-100!
 * - [&.maplibregl-popup-anchor-left_.maplibregl-popup-tip]:border-r-base-100!
 * - [&.maplibregl-popup-anchor-right_.maplibregl-popup-tip]:border-l-base-100!
 */

import cn from '../helpers/cn' ;

import {
    ACCENT ,
    ERROR ,
    INFO ,
    NEUTRAL ,
    PRIMARY ,
    SECONDARY ,
    SUCCESS ,
    WARNING ,
} from '../colors' ;

import { LG , MD , SM , XL , XS } from '../sizing/sizes' ;

/**
 * @typedef {'accent' | 'error' | 'info' | 'neutral' | 'primary' | 'secondary' | 'success' | 'warning'} MapMarkerColor
 * @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl'} MapMarkerSize
 */

export { ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING } from '../colors' ;

/**
 * Valid marker colors.
 * @type {MapMarkerColor[]}
 */
export const colors = [ ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING ] ;

/**
 * Valid marker sizes.
 * @type {MapMarkerSize[]}
 */
export const sizes = [ XS , SM , MD , LG , XL ] ;

/**
 * Marker color classes — the fill and the text that has to stay legible on it.
 * @type {Object.<MapMarkerColor, string>}
 */
const markerColorMap =
{
    [ ACCENT    ] : 'bg-accent text-accent-content' ,
    [ ERROR     ] : 'bg-error text-error-content' ,
    [ INFO      ] : 'bg-info text-info-content' ,
    [ NEUTRAL   ] : 'bg-neutral text-neutral-content' ,
    [ PRIMARY   ] : 'bg-primary text-primary-content' ,
    [ SECONDARY ] : 'bg-secondary text-secondary-content' ,
    [ SUCCESS   ] : 'bg-success text-success-content' ,
    [ WARNING   ] : 'bg-warning text-warning-content' ,
} ;

/**
 * Marker sizes.
 * @type {Object.<MapMarkerSize, string>}
 */
const markerSizeMap =
{
    [ XS ] : 'size-5' ,
    [ SM ] : 'size-6' ,
    [ MD ] : 'size-8' ,
    [ LG ] : 'size-10' ,
    [ XL ] : 'size-12' ,
} ;

/**
 * The map box itself.
 *
 * `isolate` is not decoration : the engine stacks its own canvas and controls,
 * and without a stacking context of its own a marker's ring bleeds over a
 * sticky header two components away.
 *
 * The engine writes its credit in black on white : it takes the colours of the
 * theme, to be read over a dark map. The icon of its button stays black, so the
 * button stays light. On a dark theme the buttons of the zoom are dark : their
 * icons, dark images, are turned light with them.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getMapClassNames = ({ beforeClassName , className } = {}) => cn
(
    beforeClassName ,
    'relative isolate w-full overflow-hidden rounded-box' ,
    '[&_.maplibregl-map]:text-[0.75rem]!' ,
    '[&_.maplibregl-map]:leading-[1.25rem]!' ,
    '[&_.maplibregl-ctrl-scale]:text-[0.625rem]!' ,
    '[&_.maplibregl-ctrl-group_button]:size-[1.8125rem]!' ,
    '[&_button:not(.maplibregl-ctrl-globe,.maplibregl-ctrl-globe-enabled)>.maplibregl-ctrl-icon]:bg-size-[1.8125rem]!' ,
    '[&_.maplibregl-ctrl-attrib]:bg-base-100/75!' ,
    '[&_.maplibregl-ctrl-attrib]:text-base-content!' ,
    '[&_.maplibregl-ctrl-attrib_a]:text-base-content/80!' ,
    '[&_.maplibregl-ctrl-attrib-button]:bg-white/70!' ,
    '[[data-dark=true]_&_.maplibregl-ctrl-group]:bg-base-100!' ,
    '[[data-dark=true]_&_.maplibregl-ctrl-group_button+button]:border-base-content/20!' ,
    '[[data-dark=true]_&_.maplibregl-ctrl-group_.maplibregl-ctrl-icon]:not-forced-colors:invert' ,
    className ,
) ;

/**
 * @typedef {'bottom' | 'left' | 'right' | 'top'} MapLegendPosition
 */

/** Valid legend positions. @type {MapLegendPosition[]} */
export const legendPositions = [ 'bottom' , 'left' , 'right' , 'top' ] ;

/** Beside the map from the `sm` breakpoint up : on a phone, a name would take its width. */
const BESIDE =
{
    frame       : 'flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-4' ,
    legend      : 'max-sm:justify-center sm:max-w-2/5' ,
    map         : 'min-w-0 sm:flex-1' ,
    rest        : 'min-h-0 flex-1 sm:h-full' ,
    orientation : { xs : 'horizontal' , sm : 'vertical' } ,
} ;

/** The same once the room is known, with larger texts. */
const BESIDE_WIDE =
{
    frame       : 'flex w-full flex-row items-center gap-4' ,
    legend      : 'max-w-2/5' ,
    map         : 'min-w-0 flex-1' ,
    rest        : 'h-full min-h-0' ,
    orientation : 'vertical' ,
} ;

/** Above or under the map. */
const STACKED =
{
    frame  : 'flex w-full flex-col gap-3' ,
    legend : 'justify-center' ,
    rest   : 'min-h-0 flex-1' ,
} ;

/**
 * How a map is laid out with its legend.
 *
 * `leading` puts the legend first : a screen reader follows the page, not what
 * is painted. `rest` is for a map whose height is a share of its parent.
 *
 * @type {Object.<MapLegendPosition, { frame : string , leading : boolean , legend : string , map : string , orientation : Object , rest : string }>}
 */
export const mapLegendLayouts =
{
    bottom : STACKED ,
    left   : { ...BESIDE , leading : true } ,
    right  : BESIDE ,
    top    : { ...STACKED , leading : true } ,
} ;

/**
 * The layout of a position for the room of the page.
 *
 * @param {MapLegendPosition} [position='bottom']
 * @param {boolean} [beside] - Whether a legend fits beside the map. Without it, the breakpoint tells.
 * @returns {{ frame : string , leading : boolean , legend : string , map : string , orientation : Object , rest : string }}
 */
export const getMapLegendLayout = ( position , beside ) =>
{
    const layout = mapLegendLayouts[ position ] ?? mapLegendLayouts.bottom ;

    if ( beside === undefined || !layout.orientation )
    {
        return layout ;
    }

    return { ...( beside ? BESIDE_WIDE : STACKED ) , leading : layout.leading } ;
} ;

/**
 * A DOM marker : a round token that reads on any tile background.
 *
 * The ring is what separates it from the map underneath — a flat colour on
 * aerial imagery or on a dense city block disappears, and a border in the
 * base color follows the theme where a white one only works in light mode.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @param {MapMarkerColor|null} [props.color='primary'] - Marker color. `null` emits none, for a fill set inline.
 * @param {boolean} [props.interactive] - Add the cursor and hover affordances of a clickable marker.
 * @param {MapMarkerSize} [props.size='md'] - Marker size.
 * @returns {string}
 *
 * @example
 * ```js
 * getMapMarkerClassNames({ color : 'error' , size : 'lg' , interactive : true }) ;
 * ```
 */
export const getMapMarkerClassNames = ({ beforeClassName , className , color = PRIMARY , interactive , size = MD } = {}) => cn
(
    beforeClassName ,
    'flex items-center justify-center rounded-full ring-2 ring-base-100 shadow-md' ,
    color && ( markerColorMap[ color ] ?? markerColorMap[ PRIMARY ] ) ,
    markerSizeMap[ size ] ?? markerSizeMap[ MD ] ,
    interactive && 'cursor-pointer transition-transform hover:scale-110 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content' ,
    className ,
) ;

/**
 * The name beside a marker, on a plate of its own to be read over any map.
 *
 * It is out of the flow, so the marker stays on its point. `data-side` is written
 * by the arranger of the map : without it, the name has no place yet and is not
 * seen.
 *
 * @param {Object} [props={}]
 * @param {string} [props.className] - ClassName to append.
 * @param {boolean} [props.interactive] - The name takes the click of its marker.
 * @returns {string}
 */
export const getMapMarkerLabelClassNames = ({ className , interactive } = {}) => cn
(
    'invisible absolute top-1/2 mx-1.5 w-max max-w-40 -translate-y-1/2 truncate' ,
    'rounded-field bg-base-100/90 px-1.5 py-0.5 text-xs font-medium text-base-content shadow-sm' ,
    'data-[side=left]:visible data-[side=left]:right-full' ,
    'data-[side=right]:visible data-[side=right]:left-full' ,
    interactive ? 'cursor-pointer' : 'pointer-events-none' ,
    className ,
) ;

/**
 * How big a cluster bubble is, by how much it stands for.
 *
 * Three steps rather than a computed diameter : a size built from a count never
 * appears in the source, and Tailwind only ships what it can read. Three is also
 * as much as the eye reads reliably — a bubble whose radius tracked the count
 * exactly would say « slightly more » where the reader only needs « more ».
 *
 * @type {Array<{ upTo : number , className : string }>}
 */
const clusterSizeSteps =
[
    { upTo : 10       , className : 'size-9'  } ,
    { upTo : 100      , className : 'size-11' } ,
    { upTo : Infinity , className : 'size-14' } ,
] ;

/**
 * How many steps a cluster is graded on — the size, and the palette that
 * follows it. One figure so the two cannot drift apart.
 *
 * @type {number}
 */
export const CLUSTER_STEPS = clusterSizeSteps.length ;

/**
 * Which step a count falls in, lowest first.
 *
 * @param {number} [count=0]
 * @returns {number} An index in `[ 0 , CLUSTER_STEPS - 1 ]`.
 */
export const getMapClusterStep = ( count = 0 ) => clusterSizeSteps.findIndex( ( step ) => count < step.upTo ) ;

/**
 * A cluster bubble : the same token as a marker, one step larger, with its count.
 *
 * **`color : null` leaves the bubble uncoloured**, on purpose. A palette ramp
 * hands back hex values, not tokens, so the fill and the text that has to read
 * on it are set inline — and a token class left here would win over them, a
 * Tailwind utility beating an inline style at nothing.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @param {MapMarkerColor|null} [props.color='primary'] - Bubble color. `null` emits none.
 * @param {number} [props.count=0] - How many points it stands for.
 * @returns {string}
 */
export const getMapClusterClassNames = ({ beforeClassName , className , color = PRIMARY , count = 0 } = {}) => cn
(
    beforeClassName ,
    'flex items-center justify-center rounded-full ring-2 ring-base-100 shadow-md' ,
    'cursor-pointer font-semibold tabular-nums transition-transform hover:scale-110 motion-reduce:transition-none' ,
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content' ,
    color && ( markerColorMap[ color ] ?? markerColorMap[ PRIMARY ] ) ,
    clusterSizeSteps[ getMapClusterStep( count ) ].className ,
    className ,
) ;

/**
 * @typedef {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} MapControlPosition
 */

/** Valid control corners. @type {MapControlPosition[]} */
export const positions = [ 'top-left' , 'top-right' , 'bottom-left' , 'bottom-right' ] ;

/**
 * Where a control sits.
 *
 * `bottom-right` is pushed further up than its siblings on purpose : the source
 * credit lives in that corner, and a button landing on it would cover a licence
 * condition.
 *
 * @type {Object.<MapControlPosition, string>}
 */
const positionMap =
{
    'top-left'     : 'top-2 start-2' ,
    'top-right'    : 'top-2 end-2' ,
    'bottom-left'  : 'bottom-2 start-2' ,
    'bottom-right' : 'bottom-8 end-2' ,
} ;

/**
 * A box holding our own controls, in one corner of the map.
 *
 * It wraps its children exactly, so the map stays draggable everywhere the box
 * does not actually cover — no invisible panel eating gestures in a corner.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @param {MapControlPosition} [props.position='top-left'] - Which corner.
 * @returns {string}
 */
export const getMapControlClassNames = ({ beforeClassName , className , position = 'top-left' } = {}) => cn
(
    beforeClassName ,
    'absolute z-10 flex w-fit flex-col gap-2' ,
    positionMap[ position ] ?? positionMap[ 'top-left' ] ,
    className ,
) ;

/**
 * The translucent disc that says how sure the fix is.
 *
 * Its size is set in pixels by whoever draws it — the radius is in real metres
 * and has to be recomputed at every zoom — so nothing here touches dimensions.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getMapAccuracyCircleClassNames = ({ beforeClassName , className } = {}) => cn
(
    beforeClassName ,
    'pointer-events-none rounded-full bg-info/15 ring-1 ring-info/40' ,
    className ,
) ;

/**
 * Dressing the engine's popup in the theme.
 *
 * ### 🚨 Why every class here carries a `!`
 *
 * The rule this project relies on everywhere else — *a Tailwind utility beats
 * DaisyUI* — comes from DaisyUI nesting its rules inside `@layer utilities`,
 * where unlayered content wins. **MapLibre's stylesheet is not layered at all**,
 * and unlayered normal declarations beat *every* layer, whatever the
 * specificity. So `background : #fff` on `.maplibregl-popup-content` would win
 * against any ordinary utility, and the popup would stay white on a dark theme.
 *
 * The important modifier is what crosses that line. It is not tidiness here,
 * it is the only thing that works.
 *
 * ### The tip is eight classes, not one
 *
 * MapLibre colours the little triangle by setting **one** border side per
 * anchor — `border-bottom-color` when the popup hangs below the point,
 * `border-top-color` when it sits above, and so on for the eight anchors. Each
 * has to be answered on its own side ; setting all four would draw a square.
 *
 * @param {Object} [props={}]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getMapPopupClassNames = ({ beforeClassName , className } = {}) => cn
(
    beforeClassName ,

    '[&_.maplibregl-popup-content]:bg-base-100!' ,
    '[&_.maplibregl-popup-content]:text-base-content!' ,
    '[&_.maplibregl-popup-content]:rounded-box!' ,
    '[&_.maplibregl-popup-content]:p-0!' ,
    '[&_.maplibregl-popup-content]:shadow-lg!' ,

    '[&.maplibregl-popup-anchor-top_.maplibregl-popup-tip]:border-b-base-100!' ,
    '[&.maplibregl-popup-anchor-top-left_.maplibregl-popup-tip]:border-b-base-100!' ,
    '[&.maplibregl-popup-anchor-top-right_.maplibregl-popup-tip]:border-b-base-100!' ,
    '[&.maplibregl-popup-anchor-bottom_.maplibregl-popup-tip]:border-t-base-100!' ,
    '[&.maplibregl-popup-anchor-bottom-left_.maplibregl-popup-tip]:border-t-base-100!' ,
    '[&.maplibregl-popup-anchor-bottom-right_.maplibregl-popup-tip]:border-t-base-100!' ,
    '[&.maplibregl-popup-anchor-left_.maplibregl-popup-tip]:border-r-base-100!' ,
    '[&.maplibregl-popup-anchor-right_.maplibregl-popup-tip]:border-l-base-100!' ,

    className ,
) ;

export default getMapClassNames ;
