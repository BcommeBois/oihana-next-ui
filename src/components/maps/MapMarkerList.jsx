'use client' ;

/**
 * The points of a map, as a list.
 *
 * @module components/maps/MapMarkerList
 */

import { useEffect , useRef , useState } from 'react' ;

import { MdPlace } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import iconInkOn  from '../../helpers/colors/iconInkOn' ;
import readableOn from '../../helpers/colors/readableOn' ;
import placeItems from '../../helpers/geo/placeItems' ;
import nextIndex  from '../../helpers/keyboard/nextIndex' ;

import cn from '../../themes/helpers/cn' ;

import { getMapMarkerClassNames } from '../../themes/components/map' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import IconDrawing from '../icons/IconDrawing' ;

import { useMapInstance } from './context' ;

const CHOOSE = [ 'Enter' , ' ' ] ;

/**
 * Draws the places of a `MapMarkers` one under the other.
 *
 * **It is what a map cannot say.** The markers of a map come in no order, a
 * bubble hides the ones it groups, and those out of the frame are not there at
 * all. The list holds every point, in the order of `items`.
 *
 * **It takes the props of `MapMarkers`** : the same `items`, the same
 * `markerProps` — a row shows the colour, the icon and the title of its marker —
 * and the same `onSelect`. What cannot be placed is left out of both.
 *
 * **It is one stop of the keyboard**, however long it is : the arrows, `PageUp`,
 * `PageDown`, `Home` and `End` walk it, `Enter` chooses.
 *
 * **It moves the map when it is given one.** Beside the map, pass `mapRef`, the
 * `ref` of the `Map` ; inside it, in a `MapControl`, there is nothing to pass.
 * With neither a map nor `onSelect` there is nothing to choose, and it is a
 * plain list to read.
 *
 * @param {Object} props
 * @param {string} [props.ariaLabel] - The name of the list. Defaults to the i18n `label` key read at `path`.
 * @param {string} [props.className] - Additional classes on the list : a `max-h-*` makes it scroll.
 * @param {Function} [props.description] - `( item , point ) => ReactNode`, a second line under the title.
 * @param {string} [props.emptyLabel] - What is said when no item can be placed. Defaults to the i18n `empty` key.
 * @param {Array} props.items - Places, `GeoCoordinates`, or anything `fromSchema` reads.
 * @param {React.RefObject} [props.mapRef] - The `ref` of the `Map` to move to the point chosen.
 * @param {Function} [props.markerProps] - `( item , point ) => Object` : `background`, `children`, `color`, `Icon`, `iconSrc` and `title` are read. The title falls back to the `name` of the item.
 * @param {Function} [props.onSelect] - `( item , point ) => void`, called when a row is chosen.
 * @param {string} [props.path='components.map.list'] - i18n path of the texts.
 * @param {'geo'|'flat'} [props.prefer] - Forwarded to `fromSchema`.
 * @param {*} [props.selected] - The item on show : itself, or its `_key` or `id`. Its row is marked, and scrolled to.
 * @param {boolean} [props.visible=true] - `false` hides it from sight until the keyboard enters it ; a screen reader always finds it.
 * @param {number} [props.zoom] - The least zoom to show a chosen point at. Without it the map only slides.
 *
 * @example
 * ```jsx
 * const mapRef = useRef( null ) ;
 *
 * <Map { ...centre } mapStyle={ style } ref={ mapRef }>
 *     <MapMarkers cluster items={ sites } markerProps={ look } onSelect={ setSite } />
 * </Map>
 *
 * <MapMarkerList className="max-h-96" items={ sites } mapRef={ mapRef } markerProps={ look } onSelect={ setSite } selected={ site } zoom={ 14 } />
 * ```
 */
const MapMarkerList =
({
    ariaLabel ,
    className ,
    description ,
    emptyLabel ,
    items ,
    mapRef ,
    markerProps ,
    onSelect ,
    path = 'components.map.list' ,
    prefer ,
    selected ,
    visible = true ,
    zoom ,

    ...rest
}) =>
{
    const labels   = useI18n( path , NO_LOCALE , false ) ?? {} ;
    const instance = useMapInstance() ;
    const listRef  = useRef( null ) ;

    const places = placeItems( items , { prefer } ) ;

    const known         = selected !== undefined && selected !== null ;
    const selectedIndex = known ? places.findIndex( ( { id , item } ) => item === selected || id === selected ) : -1 ;

    // The row the keyboard is on, until another place is selected from elsewhere.
    const [ last , setLast ] = useState( { index : 0 , selectedIndex : -1 } ) ;

    const stop = Math.min( last.selectedIndex === selectedIndex ? last.index : Math.max( selectedIndex , 0 ) , places.length - 1 ) ;

    useEffect( () =>
    {
        const list = listRef.current ;
        const row  = list?.children[ selectedIndex ] ;

        // Not `scrollIntoView` : it would scroll the page as well.
        if ( row )
        {
            const top    = row.offsetTop ;
            const bottom = top + row.offsetHeight ;

            if ( top < list.scrollTop )
            {
                list.scrollTop = top ;
            }
            else if ( bottom > list.scrollTop + list.clientHeight )
            {
                list.scrollTop = bottom - list.clientHeight ;
            }
        }
    }
    , [ selectedIndex ] ) ;

    const hidden = visible ? undefined : 'sr-only focus-within:not-sr-only' ;

    if ( places.length === 0 )
    {
        return (
            <p className={ cn( 'p-3 text-sm text-muted' , hidden ) }>
                { emptyLabel ?? labels.empty ?? 'No place to show' }
            </p>
        ) ;
    }

    const active = !!( onSelect || mapRef || instance ) ;

    const choose = index =>
    {
        const { item , point } = places[ index ] ;

        const map = mapRef?.current ?? instance ;

        setLast( { index , selectedIndex } ) ;

        map?.easeTo
        ({
            center : [ point.longitude , point.latitude ] ,
            ...( zoom === undefined ? null : { zoom : Math.max( map.getZoom() , zoom ) } ) ,
        }) ;

        onSelect?.( item , point ) ;
    } ;

    const onKeyDown = ( event , index ) =>
    {
        if ( event.altKey || event.ctrlKey || event.metaKey )
        {
            return ;
        }

        if ( CHOOSE.includes( event.key ) )
        {
            event.preventDefault() ;
            choose( index ) ;
            return ;
        }

        const next = nextIndex( index , event.key , places.length ) ;

        if ( next !== null )
        {
            event.preventDefault() ;
            setLast( { index : next , selectedIndex } ) ;
            listRef.current?.children[ next ]?.focus() ;
        }
    } ;

    return (
        <div className={ hidden }>
            <ul
                aria-label = { ariaLabel ?? labels.label ?? 'Places on the map' }
                className  = { cn( 'relative flex flex-col gap-0.5 overflow-y-auto p-1' , className ) }
                ref        = { listRef }
                role       = { active ? 'listbox' : undefined }
                { ...rest }
            >
                { places.map( ( { id , item , point } , index ) =>
                {
                    const { background , children , color , Icon = MdPlace , iconSrc , title } = markerProps?.( item , point ) ?? {} ;

                    const chosen = index === selectedIndex ;

                    const icon = iconSrc
                        ? <IconDrawing className="size-3/5" src={ iconSrc } style={ background ? { color : iconInkOn( background ) } : undefined } />
                        : Icon && <Icon className="size-2/3" /> ;

                    const rowProps = active &&
                    {
                        'aria-selected' : chosen ,
                        onClick         : () => choose( index ) ,
                        onKeyDown       : event => onKeyDown( event , index ) ,
                        role            : 'option' ,
                        tabIndex        : index === stop ? 0 : -1 ,
                    } ;

                    return (
                        <li
                            className = { cn
                            (
                                'flex items-center gap-3 rounded-field px-2 py-1.5 text-start' ,
                                active && 'cursor-pointer hover:bg-base-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-base-content' ,
                                chosen && 'bg-base-200 font-semibold' ,
                            ) }
                            key = { id }
                            { ...rowProps }
                        >
                            <span
                                aria-hidden = "true"
                                className   = { getMapMarkerClassNames( { className : 'shrink-0 text-xs font-semibold' , color : background ? null : color , size : 'sm' } ) }
                                style       = { background ? { background , color : readableOn( background ) } : undefined }
                            >
                                { children ?? icon }
                            </span>
                            <span className="flex min-w-0 flex-col">
                                <span className={ cn( 'text-sm' , TRUNCATE_NAME ) }>
                                    { title ?? item.name ?? format( labels.unnamed ?? 'Place {0}' , index + 1 ) }
                                </span>
                                { description && (
                                    <span className="text-xs font-normal text-muted">{ description( item , point ) }</span>
                                ) }
                            </span>
                        </li>
                    ) ;
                } ) }
            </ul>
        </div>
    ) ;
} ;

MapMarkerList.displayName = 'MapMarkerList' ;

export default MapMarkerList ;
