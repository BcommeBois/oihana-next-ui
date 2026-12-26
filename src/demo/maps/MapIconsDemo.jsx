'use client' ;

import { useRef , useState } from 'react' ;

// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map           from '@/components/maps/Map' ;
import MapMarkerList from '@/components/maps/MapMarkerList' ;
import MapMarkers    from '@/components/maps/MapMarkers' ;

import useI18n from '@/contexts/locale/useI18n' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

import Section from '@/demo/charts/Section' ;

import { ICONS } from '@/demo/icons/icons' ;

import { CENTRE , SITES } from './places' ;

/** What an application would read in its data. */
const TERMS =
{
    CustomerSite : { background : '#0D9488' , iconSrc : ICONS.store } ,
    Office       : { background : '#FACC15' , iconSrc : ICONS.building } ,
    Warehouse    : { background : '#7C3AED' , iconSrc : ICONS.house } ,
} ;

/**
 * Markers whose icon is given by its address.
 *
 * @param {Object} props
 * @param {string} props.mapStyle - The style of the map.
 * @param {string} [props.path='demo.maps.icons'] - Dot notation path to the demo locale.
 */
const MapIconsDemo = ( { mapStyle , path = 'demo.maps.icons' } ) =>
{
    const t = useI18n( path ) ;

    const { sites } = useI18n( 'demo.maps.places' ) ;

    const mapRef = useRef( null ) ;

    const [ site , setSite ] = useState( null ) ;

    const look = item => ( { ...TERMS[ item[ '@type' ] ] , title : sites[ item._key ] } ) ;

    return (
        <Section description={ t.text } title={ t.title }>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 lg:flex-1">
                    <Map ariaLabel={ t.map } height={ 320 } mapStyle={ mapStyle } ref={ mapRef } zoom={ 10 } { ...fromSchema( CENTRE ) }>
                        <MapMarkers items={ SITES } markerProps={ look } onSelect={ setSite } />
                    </Map>
                </div>
                <div className="lg:w-72">
                    <MapMarkerList
                        ariaLabel   = { t.list }
                        className   = "rounded-box border border-base-300 bg-base-100"
                        items       = { SITES }
                        mapRef      = { mapRef }
                        markerProps = { look }
                        onSelect    = { setSite }
                        selected    = { site }
                        zoom        = { 12 }
                    />
                </div>
            </div>
        </Section>
    ) ;
} ;

MapIconsDemo.displayName = 'MapIconsDemo' ;

export default MapIconsDemo ;
