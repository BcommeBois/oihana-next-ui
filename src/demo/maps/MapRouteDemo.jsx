'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;
// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map      from '@/components/maps/Map' ;
import MapRoute from '@/components/maps/MapRoute' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import MissingStyle from './MissingStyle' ;

import { CENTRE , NORTH_PATH , ROUTES } from './places' ;

import config from '@/@configs' ;

import fromSchema from '@/helpers/geo/fromSchema' ;

const [ NORTH , SOUTH ] = ROUTES ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.route'] - Dot notation path to the demo locale.
 */
const MapRouteDemo = ( { path = 'demo.maps.route' } ) =>
{
    const t = useI18n( path ) ;

    const { routes } = useI18n( 'demo.maps.places' ) ;

    const mapStyle = config?.ui?.map?.style ;

    const [ selected , setSelected ] = useState( null ) ;
    const [ named    , setNamed    ] = useState( true ) ;
    const [ withPath , setWithPath ] = useState( false ) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.order.title }
                description = { t.order.text }
            >
                <div className="flex flex-wrap items-center gap-3">
                    <label className="label cursor-pointer gap-2 whitespace-nowrap">
                        <input
                            checked   = { withPath }
                            className = "toggle toggle-primary"
                            onChange  = { ( event ) => setWithPath( event.target.checked ) }
                            type      = "checkbox"
                        />
                        <span className="label-text">{ t.order.path }</span>
                    </label>

                    <label className="label cursor-pointer gap-2 whitespace-nowrap">
                        <input
                            checked   = { named }
                            className = "toggle toggle-primary"
                            onChange  = { ( event ) => setNamed( event.target.checked ) }
                            type      = "checkbox"
                        />
                        <span className="label-text">{ t.order.names }</span>
                    </label>

                    <p className="text-sm text-base-content/60">
                        { selected ? format( t.order.selected , selected ) : t.order.hint }
                    </p>
                </div>

                <Map
                    ariaLabel = { routes[ NORTH.id ] }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 520 }
                    zoom      = { 11 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapRoute
                        color    = { NORTH.color }
                        geometry = { withPath ? NORTH_PATH : undefined }
                        labels   = { named }
                        onSelect = { ( item , _ , rank ) => setSelected( `${ rank }. ${ item.name }` ) }
                        stops    = { NORTH.stops }
                    />
                </Map>

                <Note>{ t.order.note }</Note>
            </Section>

            <Section
                title       = { t.colors.title }
                description = { t.colors.text }
            >
                <Map
                    ariaLabel = { t.colors.label }
                    aspect    = "16/9"
                    legend    = {{
                        items    : ROUTES.map( ( { color , id , stops } ) => ( { color , key : id , name : format( t.colors.stops , routes[ id ] , stops.length ) } ) ) ,
                        marker   : 'line' ,
                        position : 'right' ,
                    }}
                    mapStyle  = { mapStyle }
                    maxHeight = { 560 }
                    zoom      = { 10 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapRoute color={ NORTH.color } fit stops={ NORTH.stops } />
                    <MapRoute color={ SOUTH.color } fit={ false } stops={ SOUTH.stops } />
                </Map>

                <Note>{ t.colors.note }</Note>
            </Section>

            <Section
                title       = { t.plain.title }
                description = { t.plain.text }
            >
                <Map
                    ariaLabel = { t.plain.label }
                    height    = { 360 }
                    mapStyle  = { mapStyle }
                    zoom      = { 11 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapRoute color="secondary" showOrder={ false } stops={ SOUTH.stops } />
                </Map>

                <Button onClick={ () => setSelected( null ) } size="sm" style="outline">
                    { t.plain.reset }
                </Button>
            </Section>

        </div>
    ) ;
} ;

MapRouteDemo.displayName = 'MapRouteDemo' ;

export default MapRouteDemo ;
