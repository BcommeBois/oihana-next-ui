'use client' ;

import { useMemo , useRef , useState } from 'react' ;

import Toggle        from '@/components/checkboxes/Toggle' ;
// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map           from '@/components/maps/Map' ;
import MapMarkerList from '@/components/maps/MapMarkerList' ;
import MapMarkers    from '@/components/maps/MapMarkers' ;
import MapPopup      from '@/components/maps/MapPopup' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

import Section from '@/demo/charts/Section' ;

import { BY_TYPE , CENTRE , makeCrowd } from './places' ;

const TYPE_NAMES = { CustomerSite : 'Client' , Office : 'Bureau' , Warehouse : 'Entrepôt' } ;

const look = site => ( { ...BY_TYPE[ site[ '@type' ] ] , size : 'sm' , title : site.name } ) ;

const typeOf = site => TYPE_NAMES[ site[ '@type' ] ] ;

/**
 * The list of the markers, beside the map it moves.
 *
 * @param {Object} props
 * @param {string} props.mapStyle - The style of the map.
 */
const MapMarkerListDemo = ( { mapStyle } ) =>
{
    const sites = useMemo( () => makeCrowd( 60 ) , [] ) ;

    const mapRef = useRef( null ) ;

    const [ site    , setSite    ] = useState( null ) ;
    const [ visible , setVisible ] = useState( true ) ;

    return (
        <Section
            title       = "Les points en liste"
            description = "« MapMarkerList » reçoit les mêmes lieux que « MapMarkers » et les montre tous, même ceux qu'une bulle regroupe ou qui sont hors du cadre. Une ligne choisie amène la carte sur son point."
        >
            <Toggle checked={ visible } color="primary" inline label="Liste visible" onChange={ event => setVisible( event.target.checked ) } />

            <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 lg:flex-1">
                    <Map
                        ariaLabel = "60 sites autour de Paris"
                        height    = { 420 }
                        mapStyle  = { mapStyle }
                        ref       = { mapRef }
                        zoom      = { 9.5 }
                        { ...fromSchema( CENTRE ) }
                    >
                        <MapMarkers
                            cluster
                            clusterLabel = { count => `${ count } sites, zoomer` }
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
                        ariaLabel   = "Les 60 sites"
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

            <p className="text-sm text-base-content/60">
                { `Au clavier, la liste est un seul arrêt de la touche Tab : les flèches, Page suivante, Début et Fin la parcourent, Entrée choisit. Sans « Liste visible », elle n'apparaît qu'au moment où le clavier y entre ; un lecteur d'écran la trouve toujours.` }
            </p>
        </Section>
    ) ;
} ;

MapMarkerListDemo.displayName = 'MapMarkerListDemo' ;

export default MapMarkerListDemo ;
