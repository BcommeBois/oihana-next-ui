'use client' ;

/**
 * What the colours of a map mean.
 *
 * @module components/maps/MapLegend
 */

import iconInkOn  from '../../helpers/colors/iconInkOn' ;
import readableOn from '../../helpers/colors/readableOn' ;

import { colors as tokens , getMapMarkerClassNames } from '../../themes/components/map' ;
import { LINE , getMetricLegendMarker }            from '../../themes/components/metricLegend' ;

import IconDrawing from '../icons/IconDrawing' ;

import MetricLegend from '../metrics/MetricLegend' ;

/**
 * An entry with an icon is marked by the pin it explains, and a route by a line
 * as thick as the one of the map.
 *
 * @param {Object} item
 * @param {string} [shape] - The shape of the whole legend.
 * @returns {Object} The entry, as `MetricLegend` reads it.
 */
const withMark = ( { Icon , iconSrc , ...item } , shape ) =>
{
    const { color , marker = shape } = item ;

    if ( !Icon && !iconSrc )
    {
        return marker === LINE ? { mark : <span { ...getMetricLegendMarker( { className : 'h-1 w-4' , color , marker } ) } /> , ...item } : item ;
    }

    const painted = !!color && !tokens.includes( color ) ;

    const mark = (
        <span
            className = { getMapMarkerClassNames( { className : 'shrink-0' , color : painted ? null : color , size : 'xs' } ) }
            style     = { painted ? { background : color , color : readableOn( color ) } : undefined }
        >
            {
                iconSrc
                    ? <IconDrawing className="size-3/5" src={ iconSrc } style={ painted ? { color : iconInkOn( color ) } : undefined } />
                    : <Icon className="size-2/3" />
            }
        </span>
    ) ;

    return { ...item , mark } ;
} ;

/**
 * The legend of a map : a mark and a name for each colour drawn on it.
 *
 * `Map` draws it from its `legend` prop, outside its frame. On its own, it goes
 * anywhere in the page, or in a `MapControl`.
 *
 * **The names are given, never guessed.** A map knows that a marker is red ; only
 * the page knows that red is a warehouse.
 *
 * Every other prop is one of `MetricLegend`.
 *
 * @param {Object} props
 * @param {string} [props.marker='dot'] - The shape of the entries that say none.
 * @param {Array<{ color : string , Icon : React.ElementType , iconSrc : string , key : string , marker : string , name : React.ReactNode , tooltip : string , value : number|string }>} [props.items] - The entries. With an `Icon` or an `iconSrc`, the mark is the marker itself ; otherwise `marker` says `'dot'`, `'line'` for a route or `'square'` for an area.
 *
 * @example
 * ```jsx
 * <MapLegend
 *     items =
 *     {[
 *         { name : 'Warehouse' , color : 'error'   , Icon : MdWarehouse } ,
 *         { name : 'North'     , color : '#b45309' , marker : 'line' } ,
 *         { name : 'Area A'    , color : '#7c3aed' , marker : 'square' } ,
 *     ]}
 * />
 * ```
 */
const MapLegend = ( { items = [] , marker , ...rest } ) => <MetricLegend items={ items.map( item => withMark( item , marker ) ) } marker={ marker } { ...rest } /> ;

MapLegend.displayName = 'MapLegend' ;

export default MapLegend ;
