'use client' ;

/**
 * Measuring a distance or an area on the map.
 *
 * @module components/maps/MapMeasure
 */

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdDeleteOutline , MdStraighten } from 'react-icons/md' ;

import useI18n         from '../../contexts/locale/useI18n' ;
import NO_LOCALE       from '../../contexts/locale/noLocale' ;
import isCrossed       from '../../helpers/geo/isCrossed' ;
import measureArea     from '../../helpers/geo/measureArea' ;
import measureDistance from '../../helpers/geo/measureDistance' ;
import measurePerimeter from '../../helpers/geo/measurePerimeter' ;
import formatArea      from '../../helpers/numbers/formatArea' ;
import formatDistance  from '../../helpers/numbers/formatDistance' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import Button           from '../Button' ;
import SegmentedControl from '../SegmentedControl' ;

import MapControl from './MapControl' ;
import MapGeoJSON from './MapGeoJSON' ;
import MapMarker  from './MapMarker' ;
import MapUndo    from './MapUndo' ;

import { useMapInstance } from './context' ;

export const AREA     = 'area' ;
export const DISTANCE = 'distance' ;

const MODES = [ DISTANCE , AREA ] ;

/** Nearer than this to a point, in pixels, a click is on that point : a double click adds one. */
const REACH = 12 ;

const FALLBACK =
{
    area      : 'Area' ,
    clear     : 'Remove the points' ,
    crossed   : 'The sides cross: move a point' ,
    crow      : 'As the crow flies' ,
    distance  : 'Distance' ,
    measure   : 'Measure' ,
    more      : { area : 'Three points at least' , distance : 'Click a second point' } ,
    perimeter : 'Perimeter {0}' ,
    point     : 'Point {0}' ,
    redo      : 'Redo' ,
    start     : 'Click the map to add a point' ,
    stop      : 'Stop measuring' ,
    undo      : 'Undo' ,
} ;

const positionOf = ( { lngLat } ) => ( { latitude : lngLat.lat , longitude : lngLat.lng } ) ;

const toLine = ( points , closed ) =>
{
    const positions = points.map( ( { latitude , longitude } ) => [ longitude , latitude ] ) ;

    if ( positions.length < 2 )
    {
        return null ;
    }

    return {
        geometry   : closed ? { coordinates : [ [ ...positions , positions[ 0 ] ] ] , type : 'Polygon' } : { coordinates : positions , type : 'LineString' } ,
        properties : {} ,
        type       : 'Feature' ,
    } ;
} ;

/**
 * A ruler for the map : each click adds a point, and the measure follows.
 *
 * **There is nothing to finish.** No double click, no closing gesture : the measure is
 * right after each point, and an area closes itself from the third one. A point is
 * dragged to move it, and every step is taken back or put back : ⌘Z and ⇧⌘Z on a Mac,
 * Ctrl+Z and Ctrl+Y elsewhere, once the map was clicked.
 *
 * **A distance is measured as the crow flies**, and the panel says so : the road
 * belongs to a routing service.
 *
 * While it measures, a double click no longer zooms. A marker that has its own
 * `onClick` keeps it, and adds no point. Use one tool at a time : `MapDraw` listens to
 * the clicks of the map too.
 *
 * @param {Object} props
 * @param {import('../../themes/components/map').MapMarkerColor} [props.color='primary'] - Colour of the points and of the line.
 * @param {boolean} [props.defaultActive=false] - Measuring from the start.
 * @param {Array<{ latitude : number , longitude : number }>} [props.defaultValue] - The points to start from, with `defaultActive`.
 * @param {string[]} [props.modes=['distance','area']] - What can be measured. With one, there is no choice to show.
 * @param {Function} [props.onChange] - `( { area , distance , mode , perimeter , points } ) => void`, in metres and square metres, when a point is added, moved or removed, and when the mode changes. `distance` follows the points without closing the outline, `perimeter` closes it and is `null` under three points, `area` is `null` when the sides cross.
 * @param {string} [props.path='components.map.measure'] - i18n path the texts are read from ; in English otherwise.
 * @param {import('../../themes/components/map').MapControlPosition} [props.position='top-left'] - Which corner.
 *
 * @example
 * ```jsx
 * <Map { ...centre } mapStyle={ style }>
 *     <MapMeasure />
 * </Map>
 * ```
 */
const MapMeasure =
({
    color = 'primary' ,
    defaultActive = false ,
    defaultValue ,
    modes = MODES ,
    onChange ,
    path = 'components.map.measure' ,
    position = 'top-left' ,
}) =>
{
    const map = useMapInstance() ;

    const labels = { ...FALLBACK , ...useI18n( path , NO_LOCALE , false ) } ;

    const { locale } = useNumberFormat() ;

    const [ active , setActive ] = useState( defaultActive ) ;
    const [ mode   , setMode   ] = useState( modes[ 0 ] ) ;
    const [ steps  , setSteps  ] = useState( () => ( { future : [] , past : [] , points : defaultValue ?? [] } ) ) ;

    // The points while one of them is being dragged : a single step once it is let go.
    const [ dragged , setDragged ] = useState( null ) ;

    const points = dragged ?? steps.points ;

    const isArea = mode === AREA ;
    const closed = isArea && points.length > 2 ;

    const tell = ( nextPoints , nextMode = mode ) => onChange?.(
    {
        area      : isCrossed( nextPoints ) ? null : measureArea( nextPoints ) ,
        distance  : measureDistance( nextPoints ) ,
        mode      : nextMode ,
        perimeter : measurePerimeter( nextPoints ) ,
        points    : nextPoints ,
    } ) ;

    const go = next =>
    {
        setDragged( null ) ;
        setSteps( next ) ;
        tell( next.points ) ;
    } ;

    const change = next => go( { future : [] , past : [ ...steps.past , steps.points ] , points : next } ) ;

    const undo = () => go( { future : [ steps.points , ...steps.future ] , past : steps.past.slice( 0 , -1 ) , points : steps.past.at( -1 ) } ) ;
    const redo = () => go( { future : steps.future.slice( 1 ) , past : [ ...steps.past , steps.points ] , points : steps.future[ 0 ] } ) ;

    const moved = ( rank , event ) => points.map( ( point , index ) => ( index === rank ? positionOf( event ) : point ) ) ;

    const toggle = () =>
    {
        setActive( !active ) ;

        if ( active && points.length )
        {
            go( { future : [] , past : [] , points : [] } ) ;
        }
    } ;

    // Read at the time of the click : the map is not listened to again at each point.
    const clicked = useRef( null ) ;

    clicked.current = event =>
    {
        const taken = points.some( ( { latitude , longitude } ) =>
        {
            const { x , y } = map.project( [ longitude , latitude ] ) ;

            return Math.hypot( x - event.point.x , y - event.point.y ) < REACH ;
        } ) ;

        if ( !taken )
        {
            change( [ ...points , positionOf( event ) ] ) ;
        }
    } ;

    useEffect( () =>
    {
        if ( !map || !active )
        {
            return undefined ;
        }

        const canvas = map.getCanvas() ;
        const cursor = canvas.style.cursor ;
        const zooms  = map.doubleClickZoom.isEnabled() ;

        const onClick = event => clicked.current( event ) ;

        canvas.style.cursor = 'crosshair' ;
        map.doubleClickZoom.disable() ;
        map.on( 'click' , onClick ) ;

        return () =>
        {
            canvas.style.cursor = cursor ;
            map.off( 'click' , onClick ) ;

            if ( zooms )
            {
                map.doubleClickZoom.enable() ;
            }
        } ;
    }
    , [ active , map ] ) ;

    const crossed = closed && isCrossed( points ) ;
    const enough  = isArea ? closed : points.length > 1 ;

    const measure = isArea ? formatArea( measureArea( points ) , locale ) : formatDistance( measureDistance( points ) , locale ) ;

    const hint = !points.length
        ? labels.start
        : !enough
            ? labels.more?.[ mode ]
            : crossed
                ? labels.crossed
                : isArea ? format( labels.perimeter , formatDistance( measurePerimeter( points ) , locale ) ) : labels.crow ;

    return (
        <>
            <MapControl position={ position }>

                <Button
                    aria-expanded = { active }
                    className     = "shadow-md"
                    color         = { active ? 'primary' : undefined }
                    icon          = { MdStraighten }
                    onClick       = { toggle }
                    shape         = "square"
                    size          = "sm"
                    title         = { active ? labels.stop : labels.measure }
                />

                { active && (
                    <div className="flex w-52 flex-col gap-2 rounded-box bg-base-100 p-3 text-base-content shadow-md">

                        { modes.length > 1 && (
                            <SegmentedControl
                                ariaLabel = { labels.measure }
                                items     = { modes.map( key => ( { key , label : labels[ key ] } ) ) }
                                onChange  = { next => { setMode( next ) ; tell( points , next ) ; } }
                                size      = "xs"
                                value     = { mode }
                            />
                        ) }

                        <div aria-live="polite">
                            { enough && !crossed && <p className="text-xl font-semibold tabular-nums">{ measure }</p> }
                            { hint && <p className="text-xs text-base-content/70">{ hint }</p> }
                        </div>

                        <div className="flex gap-1">
                            <MapUndo
                                canRedo = { steps.future.length > 0 }
                                canUndo = { steps.past.length > 0 }
                                labels  = { labels }
                                onRedo  = { redo }
                                onUndo  = { undo }
                                style   = "ghost"
                            />
                            <Button disabled={ !points.length } icon={ MdDeleteOutline } onClick={ () => change( [] ) } shape="square" size="sm" style="ghost" title={ labels.clear } />
                        </div>
                    </div>
                ) }
            </MapControl>

            { active && <MapGeoJSON color={ color } dashed={ !closed } data={ toLine( points , closed ) } /> }

            { active && points.map( ( point , rank ) => (
                <MapMarker
                    className = "cursor-grab text-xs font-semibold tabular-nums"
                    color     = { color }
                    draggable
                    // biome-ignore lint/suspicious/noArrayIndexKey: a point is its rank, and only the last one goes.
                    key       = { rank }
                    latitude  = { point.latitude }
                    longitude = { point.longitude }
                    onDrag    = { event => setDragged( moved( rank , event ) ) }
                    onDragEnd = { event => change( moved( rank , event ) ) }
                    size      = "sm"
                    title     = { format( labels.point , rank + 1 ) }
                >
                    { rank + 1 }
                </MapMarker>
            ) ) }
        </>
    ) ;
} ;

MapMeasure.displayName = 'MapMeasure' ;

export default MapMeasure ;
