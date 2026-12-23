'use client' ;

import { useMemo , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Toggle        from '@/components/checkboxes/Toggle' ;
// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map           from '@/components/maps/Map' ;
import MapMarkerList from '@/components/maps/MapMarkerList' ;
import MapMarkers    from '@/components/maps/MapMarkers' ;
import MapPopup      from '@/components/maps/MapPopup' ;

import useI18n from '@/contexts/locale/useI18n' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import { BY_TYPE , CENTRE , makeCrowd } from './places' ;

const look = site => ( { ...BY_TYPE[ site[ '@type' ] ] , size : 'sm' , title : site.name } ) ;

/**
 * The list of the markers, beside the map it moves.
 *
 * @param {Object} props
 * @param {string} props.mapStyle - The style of the map.
 * @param {string} [props.path='demo.maps.markerList'] - Dot notation path to the demo locale.
 */
const MapMarkerListDemo = ( { mapStyle , path = 'demo.maps.markerList' } ) =>
{
    const t = useI18n( path ) ;

    const { types } = useI18n( 'demo.maps.places' ) ;

    const typeOf = site => types[ site[ '@type' ] ] ;

    const sites = useMemo( () => makeCrowd( 60 ) , [] ) ;

    const mapRef = useRef( null ) ;

    const [ site    , setSite    ] = useState( null ) ;
    const [ visible , setVisible ] = useState( true ) ;

    return (
        <Section
            title       = { t.title }
            description = { t.text }
        >
            <Toggle checked={ visible } color="primary" inline label={ t.visible } onChange={ event => setVisible( event.target.checked ) } />

            <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 lg:flex-1">
                    <Map
                        ariaLabel = { t.map }
                        height    = { 420 }
                        mapStyle  = { mapStyle }
                        ref       = { mapRef }
                        zoom      = { 9.5 }
                        { ...fromSchema( CENTRE ) }
                    >
                        <MapMarkers
                            cluster
                            clusterLabel = { count => format( t.cluster , count ) }
                            items        = { sites }
                            markerProps  = { look }
                            onSelect     = { setSite }
                        />
                        { site && (
                            <MapPopup { ...fromSchema( site ) } key={ site._key } onClose={ () => setSite( null ) }>
                                <div className="p-4 pe-10 text-sm">
                                    <p className="font-semibold">{ site.name }</p>
                                    <p className="text-base-content/70">{ typeOf( site ) }</p>
                                </div>
                            </MapPopup>
                        ) }
                    </Map>
                </div>

                <div className="lg:w-72">
                    <MapMarkerList
                        ariaLabel   = { t.list }
                        className   = "max-h-[420px] rounded-box border border-base-300 bg-base-100"
                        description = { typeOf }
                        items       = { sites }
                        mapRef      = { mapRef }
                        markerProps = { look }
                        onSelect    = { setSite }
                        selected    = { site }
                        visible     = { visible }
                        zoom        = { 13 }
                    />
                </div>
            </div>

            <Note>{ t.note }</Note>
        </Section>
    ) ;
} ;

MapMarkerListDemo.displayName = 'MapMarkerListDemo' ;

export default MapMarkerListDemo ;
