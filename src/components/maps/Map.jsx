'use client' ;

/**
 * Map component built on MapLibre GL.
 *
 * @module components/maps/Map
 */

import { use , useCallback , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import ThemesContext from '../../contexts/themes/context' ;

import useIsHydrated from '../../hooks/useIsHydrated' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import { withoutPointFields } from '../../helpers/geo/pointFields' ;

import MapInstanceContext from './context' ;

import { MAPLIBRE_WORKER_URL , MapGL } from './engine' ;

import MapControls from './MapControls' ;
import MapFrame    from './MapFrame' ;

const DEFAULT_ZOOM = 13 ;

const DEFAULT_FAILED_LABEL = 'Map unavailable on this device' ;

/** Collapses the engine's credit into a single button that expands on click. */
export const COMPACT = 'compact' ;

/**
 * Decides who prints the source credit — the engine, this component, or nobody.
 *
 * MapLibre's own control is the one that gets it right : it reads the
 * attribution from the style's sources *and* from the TileJSON those sources
 * point to, which is where a provider usually declares it. OpenFreeMap does
 * exactly that, and its style file alone shows nothing — which is why the frame
 * must not print a credit of its own unless it is asked to, or the same data
 * ends up credited twice.
 *
 * `false` silences both. It is allowed because a page may carry the credit
 * elsewhere ; ODbL still requires it somewhere.
 *
 * @param {*} attribution
 * @returns {{ control : *, label : * }}
 */
export const resolveAttribution = ( attribution ) =>
{
    if ( attribution == null )
    {
        return { control : undefined , label : null } ;
    }

    if ( attribution === false )
    {
        return { control : false , label : null } ;
    }

    if ( attribution === true )
    {
        return { control : { compact : false } , label : null } ;
    }

    if ( attribution === COMPACT )
    {
        return { control : { compact : true } , label : null } ;
    }

    return { control : false , label : attribution } ;
} ;

/** Whether a `mapStyle` is a pair, one style for each theme, rather than a style. */
const isPair = ( mapStyle ) => Boolean( mapStyle && typeof mapStyle === 'object' && ( mapStyle.light || mapStyle.dark ) ) ;

/**
 * Reads the `mapStyle` prop : a style, or `{ light , dark }`, one for each theme.
 * The one that is missing is replaced by the other.
 *
 * @param {string|Object} mapStyle
 * @param {boolean} [isDark=false]
 * @returns {string|Object|undefined}
 */
export const resolveMapStyle = ( mapStyle , isDark = false ) =>
{
    if ( !isPair( mapStyle ) )
    {
        return mapStyle ;
    }

    const { dark , light } = mapStyle ;

    return isDark ? dark ?? light : light ?? dark ;
} ;

/**
 * Converts a named box into the engine's corner pair.
 *
 * Four named edges rather than two arrays : `[[ 2.2 , 48.8 ] , [ 2.4 , 48.9 ]]`
 * is four numbers in an order nothing on the page states, and getting it wrong
 * draws a valid map of the wrong place.
 *
 * @param {{ north : number , south : number , east : number , west : number }} bounds
 * @returns {number[][]|null}
 */
const toCorners = ( bounds ) =>
{
    if ( !bounds )
    {
        return null ;
    }

    const { east , north , south , west } = bounds ;

    return [ east , north , south , west ].every( Number.isFinite )
        ? [ [ west , south ] , [ east , north ] ]
        : null ;
} ;

/**
 * A map.
 *
 * **Position is flat — `latitude` and `longitude`** — which is what
 * `fromSchema` returns and what the engine's own components take, so a point
 * spreads straight in : `<Map { ...fromSchema( place ) } />`. Nothing between
 * the payload and the screen has to name an axis twice, and nothing anywhere
 * near this component handles a bare coordinate array, which is where the
 * classic latitude/longitude swap comes from.
 *
 * **The viewport is uncontrolled.** The centre and zoom given here are the
 * ones the map opens on ; changing them afterwards does not move it. That is
 * the right contract for showing a place, and the wrong one for editing it —
 * so a picker moves the map through the ref instead (`ref.current.flyTo( … )`),
 * and a controlled viewport arrives with the lot that needs one.
 *
 * **Anything not exposed goes through `mapProps`**, spread last onto the
 * engine's `Map` — the same escape hatch the charts keep with `nivoProps`.
 *
 * **It follows the theme when it has two styles**, `mapStyle={{ light , dark }}`. The
 * style changes in place : the centre, the zoom and what is drawn on the map stay. With
 * one style, or outside a `ThemesProvider`, nothing changes.
 *
 * **A map that cannot start says so.** Without WebGL2 the engine throws
 * instead of drawing. The engine's wrapper catches that, so nothing crashes —
 * but the frame would stay blank, with nothing telling the reader why. `Map`
 * shows its empty state instead, titled `failedLabel`. Errors the running map
 * raises later (a tile that fails, a style that cannot be read) are not that :
 * they go to `onError`, and to the console when there is none.
 *
 * **The engine's worker is served by Next, with nothing to set up.** An
 * application that serves it from somewhere else gives `workerUrl` : a wrong one
 * leaves a map that mounts, draws its controls and never requests a tile, with
 * nothing on the page saying why.
 *
 * @param {Object} props
 * @param {string} [props.ariaLabel] - Text alternative for the frame.
 * @param {string|number} [props.aspect] - CSS aspect ratio. Takes precedence over `height`.
 * @param {React.ReactNode|boolean|'compact'} [props.attribution] - Source credit. Omitted, the engine prints its own ; `'compact'` collapses it to a button, `true` forces it open, `false` removes it, and a node replaces it.
 * @param {{ north : number , south : number , east : number , west : number }} [props.bounds] - Opening box. Takes precedence over the centre.
 * @param {React.ReactNode} [props.children] - Markers, popups, layers.
 * @param {string} [props.className] - Additional classes on the frame.
 * @param {boolean|Object} [props.controls=true] - `true` for zoom and compass, `false` for none, or `{ fullscreen , geolocate , navigation , scale }`.
 * @param {boolean} [props.empty] - Force the empty state.
 * @param {string} [props.emptyLabel] - Title of the empty state. Defaults to the i18n `empty` or `noStyle` key read at `path`.
 * @param {string} [props.failedLabel] - Title of the empty state shown when the engine cannot start. Defaults to the i18n `failed` key read at `path`.
 * @param {React.ReactNode} [props.emptyState] - Replaces the empty state entirely.
 * @param {number|string} [props.height=400] - Height in px or any CSS length.
 * @param {boolean} [props.interactive=true] - Allow pan, zoom and rotation.
 * @param {number} [props.latitude] - Opening latitude.
 * @param {Array|Object} [props.legend] - What the colours mean : the entries of `MapLegend`, drawn under the map, or `{ items , position , … }` to put them `'top'`, `'left'` or `'right'`.
 * @param {number} [props.longitude] - Opening longitude.
 * @param {boolean} [props.loading=false] - Show a skeleton instead of the map.
 * @param {Object} [props.mapProps] - Spread last onto the engine's `Map`.
 * @param {Function} [props.onError] - Called with the engine's event for every error, the failure to start included (its `target` is then `null`).
 * @param {Function} [props.onLoad] - Called once the map has loaded, with the engine's event.
 * @param {string} [props.path='components.map'] - i18n path these titles are read from ; in English otherwise.
 * @param {string|{ light : string , dark : string }} props.mapStyle - Style URL, or one for each theme. Required — a map without one has nothing to draw.
 * @param {number|string} [props.maxHeight] - Ceiling on the frame's height.
 * @param {Object} [props.ref] - Ref on the map instance (`flyTo`, `fitBounds`, …), not on the frame.
 * @param {string} [props.workerUrl] - Where the engine's worker is served from. Defaults to the file Next emits, `basePath` included.
 * @param {number} [props.zoom=13] - Opening zoom.
 *
 * @example
 * ```jsx
 * <Map { ...fromSchema( place ) } mapStyle={ style } ariaLabel="Where the warehouse is">
 *     <MapMarker { ...fromSchema( place ) } title={ place.name } />
 * </Map>
 * ```
 *
 * @example
 * ```jsx
 * // A style for each theme.
 * <Map { ...point } mapStyle={{ light : 'https://…/liberty' , dark : 'https://…/dark' }} />
 * ```
 *
 * @example
 * ```jsx
 * // A quiet map : no controls, no interaction — a picture that happens to be a map.
 * <Map { ...point } mapStyle={ style } controls={ false } interactive={ false } height={ 220 } />
 * ```
 */
// biome-ignore lint/suspicious/noShadowRestrictedNames: every map library names this component `Map`, and the module never uses the built-in.
const Map =
({
    ariaDescribedBy ,
    ariaLabel ,
    ariaLabelledBy ,
    aspect ,
    attribution ,
    bounds ,
    children ,
    className ,
    controls = true ,
    empty ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    failedLabel ,
    height ,
    interactive = true ,
    latitude ,
    legend ,
    longitude ,
    loading = false ,
    mapProps ,
    mapStyle ,
    maxHeight ,
    onError ,
    onLoad ,
    path = 'components.map' ,
    ref ,
    workerUrl = MAPLIBRE_WORKER_URL ,
    zoom = DEFAULT_ZOOM ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ instance , setInstance ] = useState( null ) ;
    const [ failed   , setFailed   ] = useState( false ) ;

    // A point is meant to be spread in whole, so everything it carries besides
    // its coordinates arrives here and must not reach the DOM.
    const domProps = withoutPointFields( rest ) ;

    // Not `useThemes`, which asks for its provider : a map draws without one.
    const isDark   = use( ThemesContext )?.isDark ?? false ;
    const hydrated = useIsHydrated() ;

    // The engine reads it when a map starts : one already open keeps its pace.
    const reduceMotion = usePrefersReducedMotion() ;

    // The first render of a hydration says light, whatever the page shows : a map started
    // then would load the light style for nothing, and show it.
    const waiting = isPair( mapStyle ) && !hydrated ;

    const style   = resolveMapStyle( mapStyle , isDark ) ;
    const corners = toCorners( bounds ) ;
    const credit  = resolveAttribution( attribution ) ;

    // The instance is published on load rather than on mount : `getBounds` and
    // the rest answer earlier, but a child that moves the map before the style
    // has arrived moves nothing.
    const handleLoad = useCallback( ( event ) =>
    {
        setInstance( event.target ) ;
        onLoad?.( event ) ;
    }
    , [ onLoad ] ) ;

    // The engine's wrapper reports a failure to start with no map behind it :
    // that is the one error the frame answers itself. The handler is set after
    // `mapProps`, so an `onError` given there is called from here, not dropped.
    const userError = onError ?? mapProps?.onError ;

    const handleError = useCallback( ( event ) =>
    {
        if ( !event?.target )
        {
            setFailed( true ) ;
        }

        if ( userError )
        {
            userError( event ) ;
        }
        else if ( event?.target )
        {
            console.error( event.error ) ;
        }
    }
    , [ userError ] ) ;
    const located = Number.isFinite( latitude ) && Number.isFinite( longitude ) ;

    // Two ways of having nothing to draw, and they send whoever reads the frame
    // looking in two different places — a missing style is a configuration
    // problem, a missing point is a data one.
    const missingStyle = !style ;
    const isEmpty      = failed || ( empty ?? ( missingStyle || ( !located && !corners ) ) ) ;

    let frameLabel = emptyLabel ?? ( missingStyle ? labels.noStyle ?? 'No map style' : labels.empty ?? 'No location' ) ;

    if ( failed )
    {
        frameLabel = failedLabel ?? labels.failed ?? DEFAULT_FAILED_LABEL ;
    }

    const initialViewState = corners
        ? { bounds : corners }
        : { latitude , longitude , zoom } ;

    return (
        <MapFrame
            ariaDescribedBy = { ariaDescribedBy }
            ariaLabel       = { ariaLabel }
            ariaLabelledBy  = { ariaLabelledBy }
            aspect          = { aspect }
            attribution     = { credit.label }
            className       = { className }
            empty           = { isEmpty }
            emptyLabel      = { frameLabel }
            emptyProps      = { emptyProps }
            emptyState      = { emptyState }
            height          = { height }
            legend          = { legend }
            loading         = { loading }
            maxHeight       = { maxHeight }
            { ...domProps }
        >
            {
                !isEmpty && !loading && !waiting && (
                    <MapGL
                        // Left out rather than `undefined` : the engine reads that as « no credit ».
                        { ...( credit.control === undefined ? null : { attributionControl : credit.control } ) }
                        initialViewState = { initialViewState }
                        interactive      = { interactive }
                        mapStyle         = { style }
                        onLoad           = { handleLoad }
                        reduceMotion     = { reduceMotion }
                        ref              = { ref }
                        workerUrl        = { workerUrl }
                        { ...mapProps }
                        onError          = { handleError }
                    >
                        <MapInstanceContext value={ instance }>
                            <MapControls controls={ controls } />
                            { children }
                        </MapInstanceContext>
                    </MapGL>
                )
            }
        </MapFrame>
    ) ;
} ;

Map.displayName = 'Map' ;

export default Map ;
