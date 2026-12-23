'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Alert     from '@/components/Alert' ;
import Button    from '@/components/Button' ;
// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map       from '@/components/maps/Map' ;
import MapControl from '@/components/maps/MapControl' ;
import MapMarker  from '@/components/maps/MapMarker' ;

import { MdCenterFocusStrong , MdLayers } from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Section from '@/demo/charts/Section' ;

import MissingStyle from './MissingStyle' ;

import { CENTRE } from './places' ;

import config from '@/@configs' ;

import formatCoordinates from '@/helpers/geo/formatCoordinates' ;
import fromSchema        from '@/helpers/geo/fromSchema' ;

import useGeolocation from '@/hooks/useGeolocation' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.geolocate'] - Dot notation path to the demo locale.
 */
const MapGeolocateDemo = ( { path = 'demo.maps.geolocate' } ) =>
{
    const t = useI18n( path ) ;

    const mapStyle = config?.ui?.map?.style ;

    const { error , permissionState , position , request , stop , watching } = useGeolocation({ watch : true }) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.button.title }
                description = { t.button.text }
            >
                <Map
                    ariaLabel = { t.button.label }
                    controls  = {{ geolocate : true }}
                    height    = { 360 }
                    mapStyle  = { mapStyle }
                    zoom      = { 11 }
                    { ...fromSchema( CENTRE ) }
                />
            </Section>

            <Section
                title       = { t.track.title }
                description = { t.track.text }
            >
                <Map
                    ariaLabel = { t.track.label }
                    controls  = {{ geolocate : { position : 'bottom-left' , track : true } }}
                    height    = { 360 }
                    mapStyle  = { mapStyle }
                    zoom      = { 11 }
                    { ...fromSchema( CENTRE ) }
                />
            </Section>

            <Section
                title       = { t.control.title }
                description = { t.control.text }
            >
                <Map
                    ariaLabel = { t.control.label }
                    height    = { 320 }
                    mapStyle  = { mapStyle }
                    zoom      = { 11 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapControl position="top-left">
                        <Button color="primary" icon={ MdLayers } shape="square" size="sm" title={ t.control.layers } />
                        <Button icon={ MdCenterFocusStrong } shape="square" size="sm" title={ t.control.frame } />
                    </MapControl>
                </Map>
            </Section>

            <Section
                title       = { t.hook.title }
                description = { t.hook.text }
            >
                <div className="flex flex-col gap-4 rounded-box bg-base-100 p-4">

                    <div className="flex flex-wrap items-center gap-3">
                        <Button color="primary" onClick={ request }>
                            { watching ? t.hook.again : t.hook.start }
                        </Button>

                        { watching && <Button onClick={ stop } style="outline">{ t.hook.stop }</Button> }

                        <span className="font-mono text-xs text-base-content/60">
                            { `${ format( t.hook.permission , permissionState ) }${ watching ? ` · ${ t.hook.watching }` : '' }` }
                        </span>
                    </div>

                    {
                        position && (
                            <div className="flex flex-col gap-1">
                                <p className="font-mono text-lg tabular-nums">
                                    { formatCoordinates( position ) }
                                </p>
                                <p className="text-xs text-base-content/50">
                                    { format( t.hook.accuracy , Math.round( position.accuracy ) ) }
                                    { position.altitude !== null && ` · ${ format( t.hook.altitude , Math.round( position.altitude ) ) }` }
                                </p>
                            </div>
                        )
                    }

                    {
                        error && (
                            <Alert level="warning" showCloseButton={ false }>
                                { t.errors[ error.kind ] ?? error.message }
                            </Alert>
                        )
                    }
                </div>
            </Section>

            {
                position && (
                    <Section
                        title       = { t.point.title }
                        description = { t.point.text }
                    >
                        <Map
                            { ...position }
                            ariaLabel = { t.point.label }
                            height    = { 320 }
                            mapStyle  = { mapStyle }
                            zoom      = { 15 }
                        >
                            <MapMarker { ...position } color="success" title={ t.point.here } />
                        </Map>
                    </Section>
                )
            }

        </div>
    ) ;
} ;

MapGeolocateDemo.displayName = 'MapGeolocateDemo' ;

export default MapGeolocateDemo ;
