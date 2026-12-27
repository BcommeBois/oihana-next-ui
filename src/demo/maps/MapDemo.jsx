'use client' ;

// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map       from '@/components/maps/Map' ;
import MapMarker from '@/components/maps/MapMarker' ;

import { OSM_ATTRIBUTION } from '@/components/maps/MapFrame' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import MissingStyle from './MissingStyle' ;

import { ILE_DE_FRANCE , PARIS } from './places' ;

import config from '@/@configs' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

/**
 * An engine that cannot start, as on a device without WebGL2 : its map throws
 * when it is built, the way the real one throws `GPUInitializationError`.
 */
const FAILING_ENGINE =
{
    Map : class
    {
        constructor()
        {
            throw new Error( 'WebGL2 is not available' ) ;
        }
    } ,
    setWorkerUrl : () => {} ,
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.view'] - Dot notation path to the demo locale.
 */
const MapDemo = ( { path = 'demo.maps.view' } ) =>
{
    const t = useI18n( path ) ;

    const mapStyle = config?.ui?.map?.style ;
    const paris    = fromSchema( PARIS ) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.place.title }
                description = { t.place.text }
            >
                <Map
                    { ...paris }
                    ariaLabel = { PARIS.name }
                    mapStyle  = { mapStyle }
                    zoom      = { 14 }
                >
                    <MapMarker { ...paris } title={ PARIS.name } />
                </Map>
            </Section>

            <Section
                title       = { t.theme.title }
                description = { t.theme.text }
            >
                <div className="grid gap-4 lg:grid-cols-2">
                    <Map
                        { ...paris }
                        ariaLabel = { t.theme.follows }
                        height    = { 320 }
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel = { t.theme.same }
                        height    = { 320 }
                        mapStyle  = { mapStyle.light ?? mapStyle }
                    />
                </div>
                <Note>{ t.theme.note }</Note>
            </Section>

            <Section
                title       = { t.controls.title }
                description = { t.controls.text }
            >
                <div className="grid gap-4 lg:grid-cols-3">
                    <Map
                        { ...paris }
                        ariaLabel = { t.controls.none }
                        controls  = { false }
                        height    = { 240 }
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel = { t.controls.usual }
                        height    = { 240 }
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel = { t.controls.more }
                        controls  = {{ fullscreen : true , scale : true }}
                        height    = { 240 }
                        mapStyle  = { mapStyle }
                    />
                </div>
                <Note>{ t.controls.note }</Note>
            </Section>

            <Section
                title       = { t.frame.title }
                description = { t.frame.text }
            >
                <div className="grid gap-4 lg:grid-cols-3">
                    <Map
                        { ...paris }
                        ariaLabel = { t.frame.loading }
                        height    = { 240 }
                        loading
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        ariaLabel = { t.frame.empty }
                        height    = { 240 }
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel   = { t.frame.fixed }
                        height      = { 240 }
                        interactive = { false }
                        mapStyle    = { mapStyle }
                    />
                </div>
                <Note>{ t.frame.note }</Note>
            </Section>

            <Section
                title       = { t.failed.title }
                description = { t.failed.text }
            >
                <div className="grid gap-4 lg:grid-cols-2">
                    <Map
                        { ...paris }
                        ariaLabel = { t.failed.usual }
                        height    = { 240 }
                        mapProps  = {{ mapLib : FAILING_ENGINE }}
                        mapStyle  = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel   = { t.failed.titled }
                        failedLabel = { t.failed.label }
                        height      = { 240 }
                        mapProps    = {{ mapLib : FAILING_ENGINE }}
                        mapStyle    = { mapStyle }
                    />
                </div>
                <Note>{ t.failed.note }</Note>
            </Section>

            <Section
                title       = { t.credit.title }
                description = { t.credit.text }
            >
                <div className="grid gap-4 lg:grid-cols-3">
                    <Map
                        { ...paris }
                        ariaLabel   = { t.credit.compact }
                        attribution = "compact"
                        height      = { 240 }
                        mapStyle    = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel   = { t.credit.own }
                        attribution = { OSM_ATTRIBUTION }
                        height      = { 240 }
                        mapStyle    = { mapStyle }
                    />
                    <Map
                        { ...paris }
                        ariaLabel   = { t.credit.none }
                        attribution = { false }
                        height      = { 240 }
                        mapStyle    = { mapStyle }
                    />
                </div>
                <Note>{ t.credit.note }</Note>
            </Section>

            <Section
                title       = { t.bounds.title }
                description = { t.bounds.text }
            >
                <Map
                    ariaLabel = { t.bounds.label }
                    bounds    = { ILE_DE_FRANCE }
                    height    = { 320 }
                    mapStyle  = { mapStyle }
                />
            </Section>

        </div>
    ) ;
} ;

MapDemo.displayName = 'MapDemo' ;

export default MapDemo ;
