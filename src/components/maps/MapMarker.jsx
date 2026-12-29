'use client' ;

/**
 * A marker drawn in the DOM, styled from the theme.
 *
 * @module components/maps/MapMarker
 */

import { useEffect } from 'react' ;

import { MdPlace } from 'react-icons/md' ;

import useNativeClick from '../../hooks/useNativeClick' ;

import iconInkOn  from '../../helpers/colors/iconInkOn' ;
import readableOn from '../../helpers/colors/readableOn' ;

import { withoutPointFields } from '../../helpers/geo/pointFields' ;

import cn from '../../themes/helpers/cn' ;

import { getMapMarkerClassNames } from '../../themes/components/map' ;

import IconDrawing from '../icons/IconDrawing' ;

import { useMapInstance } from './context' ;

import { Marker } from './engine' ;

import { placeAgain } from './labelArranger' ;

import MapMarkerLabel from './MapMarkerLabel' ;

/**
 * A marker at a point.
 *
 * **It is DOM, not a vector layer.** A layer would hold tens of thousands of
 * points, but its look would be written in the engine's style spec — out of
 * reach of Tailwind and of the theme tokens, and impossible to keep in step
 * with the rest of the library. In the DOM a marker is an ordinary element :
 * it takes `color` and `size` like a `Badge`, follows the theme into dark
 * mode, and can be replaced outright by `children`. The trade is the count —
 * a few hundred, not a few thousand.
 *
 * The props are `latitude` and `longitude`, flat, which is exactly what
 * `fromSchema` returns : `<MapMarker { ...fromSchema( place ) } />`.
 *
 * **A clickable marker is a real button.** Not a div with a handler : it has
 * to be reachable by keyboard and announced as actionable, and `title` is what
 * names it — a marker whose only label is its colour says nothing to a screen
 * reader.
 *
 * **🚨 Its click is handled on the button and goes no further.** A marker is a
 * DOM element *inside* the map's own container, so a click on it reaches the
 * map too — and the map reads that as « the user clicked elsewhere », closing
 * the very popup the marker just opened. React's `onClick` cannot prevent it :
 * delegated to the root, it runs after every native listener on the way up. So
 * the handler is native, on the element, where stopping actually stops.
 *
 * **A `background` overrides `color`**, for a colour that comes from the data
 * rather than from the theme — a route or a category carrying its own hex. The
 * text is then computed against it by contrast, a hex having no `-content` pair
 * to lean on, exactly as a cluster bubble does.
 *
 * **An `iconSrc` replaces `Icon`**, for a drawing that comes from the data too.
 * It is painted in the colour of the marker's text, or on a `background` in the
 * one `iconInkOn` gives, made for a drawing.
 *
 * **A `label` is written beside the marker**, for a name that is read without
 * pointing at anything. The names of a map never overlap : one that has no room
 * is not shown, and comes back when the map zooms. It takes the click of the
 * marker, and names it when there is no `title` ; a name that is an element says
 * nothing aloud, give it a `title`.
 *
 * @param {Object} props
 * @param {string} [props.background] - Fill as a colour value. Wins over `color`.
 * @param {React.ReactNode} [props.children] - Replaces the default pin entirely. Position and events still apply.
 * @param {string} [props.className] - Additional classes on the pin.
 * @param {import('../../themes/components/map').MapMarkerColor} [props.color='primary'] - Pin color.
 * @param {React.ElementType} [props.Icon=MdPlace] - Icon drawn inside the pin.
 * @param {string} [props.iconClassName] - Additional classes on the icon.
 * @param {string} [props.iconSrc] - The address of a drawing (SVG, PNG or WebP), shown instead of `Icon`. See `IconDrawing`.
 * @param {React.ReactNode} [props.label] - A name written beside the marker.
 * @param {number} [props.labelOrder=0] - The lowest is shown first, when two names want the same place.
 * @param {number} props.latitude - Latitude in WGS 84.
 * @param {number} props.longitude - Longitude in WGS 84.
 * @param {Function} [props.onClick] - Makes the marker a button.
 * @param {boolean} [props.showIcon=true] - Show/hide the icon inside the pin.
 * @param {import('../../themes/components/map').MapMarkerSize} [props.size='md'] - Pin size.
 * @param {string} [props.title] - Accessible name, and the pointer tooltip.
 *
 * @example
 * ```jsx
 * <MapMarker { ...fromSchema( place ) } color="error" title={ place.name } />
 * ```
 */
const MapMarker =
({
    background ,
    children ,
    className ,
    color ,
    Icon = MdPlace ,
    iconClassName ,
    iconSrc ,
    label ,
    labelOrder ,
    latitude ,
    longitude ,
    onClick ,
    showIcon = true ,
    size ,
    title : givenTitle ,
    ...rest
}) =>
{
    const map = useMapInstance() ;

    const clickRef = useNativeClick( onClick ) ;

    // The names around it make room, whether it has one or not.
    // biome-ignore lint/correctness/useExhaustiveDependencies: these say that it has moved.
    useEffect( () => { placeAgain( map ) ; } , [ latitude , longitude , map ] ) ;

    if ( !Number.isFinite( latitude ) || !Number.isFinite( longitude ) )
    {
        return null ;
    }

    // Same as `Map` : a spread point brings its elevation, its accuracy and its
    // source along, and none of them is a marker option.
    const domProps = withoutPointFields( rest ) ;

    const title = givenTitle ?? ( [ 'number' , 'string' ].includes( typeof label ) ? String( label ) : undefined ) ;

    const painted = !!background ;

    const pinClassName = getMapMarkerClassNames({ className , color : painted ? null : color , interactive : !!onClick , size }) ;

    const pinStyle = painted ? { background , color : readableOn( background ) } : undefined ;

    const icon = iconSrc
        ? <IconDrawing className={ cn( 'size-3/5' , iconClassName ) } src={ iconSrc } style={ painted ? { color : iconInkOn( background ) } : undefined } />
        : Icon && <Icon aria-hidden="true" className={ cn( 'size-2/3' , iconClassName ) } /> ;

    const inner = children ?? ( showIcon && icon ) ;

    const pin = onClick
        ? (
            <button
                aria-label = { title }
                className  = { pinClassName }
                ref        = { clickRef }
                style      = { pinStyle }
                title      = { title }
                type       = "button"
            >
                { inner }
            </button>
        )
        : title
            ? (
                <div aria-label={ title } className={ pinClassName } role="img" style={ pinStyle } title={ title }>
                    { inner }
                </div>
            )
            : (
                <div className={ pinClassName } style={ pinStyle }>
                    { inner }
                </div>
            ) ;

    return (
        <Marker
            latitude  = { latitude }
            longitude = { longitude }
            { ...domProps }
        >
            { label
                ? (
                    <>
                        { pin }
                        <MapMarkerLabel clickRef={ onClick ? clickRef : undefined } latitude={ latitude } longitude={ longitude } order={ labelOrder }>
                            { label }
                        </MapMarkerLabel>
                    </>
                )
                : pin
            }
        </Marker>
    ) ;
} ;

MapMarker.displayName = 'MapMarker' ;

export default MapMarker ;
