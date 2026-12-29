'use client' ;

import { useMemo , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map        from '@/components/maps/Map' ;
import MapMarker  from '@/components/maps/MapMarker' ;
import MapMarkers from '@/components/maps/MapMarkers' ;
import MapPopup   from '@/components/maps/MapPopup' ;
import MapSearch  from '@/components/maps/MapSearch' ;

import Button from '@/components/Button' ;
import Card   from '@/components/Card' ;

import ban from '@/helpers/geo/adapters/ban' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import MapIconsDemo      from './MapIconsDemo' ;
import MapMarkerListDemo from './MapMarkerListDemo' ;
import MissingStyle      from './MissingStyle' ;

import { BY_TYPE , CENTRE , SITES , makeCrowd } from './places' ;

import config from '@/@configs' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.markers'] - Dot notation path to the demo locale.
 */
const MapMarkersDemo = ( { path = 'demo.maps.markers' } ) =>
{
    const t = useI18n( path ) ;

    const { sites , types } = useI18n( 'demo.maps.places' ) ;

    const mapStyle = config?.ui?.map?.style ;

    const [ chosen    , setChosen    ] = useState( null ) ;
    const [ named     , setNamed     ] = useState( true ) ;
    const [ clustered , setClustered ] = useState( true ) ;
    const [ palette   , setPalette   ] = useState( '' ) ;
    const [ selected  , setSelected  ] = useState( null ) ;
    const [ opened    , setOpened    ] = useState( null ) ;
    const [ found     , setFound     ] = useState( null ) ;

    const crowd = useMemo( () => makeCrowd( 240 ) , [] ) ;
    const few   = useMemo( () => [ ...SITES , ...makeCrowd( 34 ) ] , [] ) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.types.title }
                description = { t.types.text }
            >
                <Map
                    ariaLabel = { t.types.label }
                    aspect    = "16/9"
                    legend    = { Object.entries( BY_TYPE ).map( ( [ type , look ] ) => ( { ...look , key : type , name : types[ type ] } ) ) }
                    mapStyle  = { mapStyle }
                    maxHeight = { 520 }
                    zoom      = { 10.5 }
                    { ...fromSchema( CENTRE ) }
                >
                    {
                        SITES.map( ( site ) => (
                            <MapMarker
                                { ...fromSchema( site ) }
                                key   = { site._key }
                                title = { sites[ site._key ] }
                                { ...BY_TYPE[ site[ '@type' ] ] }
                            />
                        ))
                    }
                </Map>
            </Section>

            <Section
                title       = { t.names.title }
                description = { t.names.text }
            >
                <div className="flex flex-wrap items-center gap-4">
                    <label className="label cursor-pointer gap-2 whitespace-nowrap">
                        <input
                            checked   = { named }
                            className = "toggle toggle-primary"
                            onChange  = { ( event ) => setNamed( event.target.checked ) }
                            type      = "checkbox"
                        />
                        <span className="label-text">{ t.names.show }</span>
                    </label>

                    <p className="text-sm text-base-content/70">
                        { chosen ? format( t.names.chosen , chosen ) : t.names.hint }
                    </p>
                </div>

                <Map
                    ariaLabel = { t.names.label }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 520 }
                    zoom      = { 10.5 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapMarkers
                        items       = { few }
                        labels      = { named }
                        markerProps = { ( site ) => ({ ...BY_TYPE[ site[ '@type' ] ] , size : 'sm' , title : sites[ site._key ] ?? site.name }) }
                        onSelect    = { ( site ) => setChosen( sites[ site._key ] ?? site.name ) }
                    />
                </Map>

                <Note>{ t.names.note }</Note>
            </Section>

            <Section
                title       = { t.sizes.title }
                description = { t.sizes.text }
            >
                <Map
                    ariaLabel = { t.sizes.label }
                    height    = { 280 }
                    mapStyle  = { mapStyle }
                    zoom      = { 12 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapMarker latitude={ 48.8700 } longitude={ 2.3300 } size="xs" color="neutral"   title="xs" />
                    <MapMarker latitude={ 48.8700 } longitude={ 2.3450 } size="sm" color="info"      title="sm" />
                    <MapMarker latitude={ 48.8700 } longitude={ 2.3600 } size="md" color="primary"   title="md" />
                    <MapMarker latitude={ 48.8700 } longitude={ 2.3750 } size="lg" color="secondary" title="lg" />
                    <MapMarker latitude={ 48.8700 } longitude={ 2.3900 } size="xl" color="success"   title="xl" />
                </Map>
            </Section>

            <Section
                title       = { t.crowd.title }
                description = { t.crowd.text }
            >
                <div className="flex flex-wrap items-center gap-4">
                    <label className="label cursor-pointer gap-2">
                        <input
                            checked   = { clustered }
                            className = "toggle toggle-primary"
                            onChange  = { ( event ) => setClustered( event.target.checked ) }
                            type      = "checkbox"
                        />
                        <span className="label-text">{ t.crowd.group }</span>
                    </label>

                    <label className="label cursor-pointer gap-2 whitespace-nowrap">
                        <span className="label-text">{ t.crowd.palette }</span>
                        <select
                            className = "select select-sm select-bordered"
                            onChange  = { ( event ) => setPalette( event.target.value ) }
                            value     = { palette }
                        >
                            <option value="">{ t.crowd.none }</option>
                            <option value="brand">brand</option>
                            <option value="theme">theme</option>
                            <option value="nivo">nivo</option>
                        </select>
                    </label>

                    <p className="text-sm text-base-content/60">
                        {
                            selected
                                ? format( t.crowd.selected , selected )
                                : t.crowd.hint
                        }
                    </p>
                </div>

                <Map
                    ariaLabel = { t.crowd.label }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 560 }
                    zoom      = { 9.5 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapMarkers
                        cluster        = { clustered }
                        clusterLabel   = { ( count ) => format( t.crowd.cluster , count ) }
                        clusterPalette = { palette || undefined }
                        items          = { crowd }
                        labels         = { clustered }
                        markerProps    = { ( site ) => ({ ...BY_TYPE[ site[ '@type' ] ] , size : 'sm' , title : site.name }) }
                        onSelect       = { ( site ) => setSelected( site.name ) }
                    />
                </Map>

                <Note>{ t.crowd.note }</Note>
                <Note>{ t.crowd.paletteNote }</Note>
            </Section>

            <MapMarkerListDemo mapStyle={ mapStyle } />

            <MapIconsDemo mapStyle={ mapStyle } />

            <Section
                title       = { t.plain.title }
                description = { t.plain.text }
            >
                <Map
                    ariaLabel = { t.plain.label }
                    height    = { 320 }
                    mapStyle  = { mapStyle }
                    zoom      = { 10.5 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapMarkers
                        items       = { SITES }
                        markerProps = { ( site ) => ({ ...BY_TYPE[ site[ '@type' ] ] , title : sites[ site._key ] }) }
                    />
                </Map>
            </Section>

            <Section
                title       = { t.popup.title }
                description = { t.popup.text }
            >
                <Map
                    ariaLabel = { t.popup.label }
                    height    = { 420 }
                    mapStyle  = { mapStyle }
                    zoom      = { 10.5 }
                    { ...fromSchema( CENTRE ) }
                >
                    {
                        SITES.map( ( site ) => (
                            <MapMarker
                                { ...fromSchema( site ) }
                                key     = { site._key }
                                onClick = { () => setOpened( site ) }
                                title   = { sites[ site._key ] }
                                { ...BY_TYPE[ site[ '@type' ] ] }
                            />
                        ))
                    }

                    {
                        opened && (
                            <MapPopup
                                { ...fromSchema( opened ) }
                                onClose = { () => setOpened( null ) }
                            >
                                <Card
                                    actions   = {
                                        <Button color="primary" size="sm" onClick={ () => setSelected( sites[ opened._key ] ) }>
                                            { t.popup.open }
                                        </Button>
                                    }
                                    className = "w-64 shadow-none"
                                    size      = "sm"
                                    title     = { sites[ opened._key ] }
                                    titleAs   = "h3"
                                >
                                    <p className="text-sm text-base-content/60">{ types[ opened[ '@type' ] ] }</p>
                                </Card>
                            </MapPopup>
                        )
                    }
                </Map>

                <Note>{ t.popup.note }</Note>
            </Section>

            <Section
                title       = { t.search.title }
                description = { t.search.text }
            >
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-semibold uppercase text-base-content/50">{ t.search.inline }</p>
                        <Map
                            ariaLabel = { t.search.inlineLabel }
                            height    = { 420 }
                            mapStyle  = { mapStyle }
                            zoom      = { 10 }
                            { ...fromSchema( CENTRE ) }
                        >
                            <MapSearch geocode={ ban } onSelect={ setFound } />
                        </Map>
                    </div>

                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-semibold uppercase text-base-content/50">{ t.search.modal }</p>
                        <Map
                            ariaLabel = { t.search.modalLabel }
                            height    = { 240 }
                            mapStyle  = { mapStyle }
                            zoom      = { 10 }
                            { ...fromSchema( CENTRE ) }
                        >
                            <MapSearch geocode={ ban } onSelect={ setFound } title={ t.search.button } variant="modal" />
                        </Map>
                    </div>
                </div>

                <Note values={ [ found?.name ] }>{ found ? t.search.found : t.search.note }</Note>
            </Section>

        </div>
    ) ;
} ;

MapMarkersDemo.displayName = 'MapMarkersDemo' ;

export default MapMarkersDemo ;
