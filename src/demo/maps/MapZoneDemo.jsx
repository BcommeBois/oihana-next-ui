'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

// biome-ignore lint/suspicious/noShadowRestrictedNames: the component is named `Map`, and this file never uses the built-in.
import Map       from '@/components/maps/Map' ;
import MapMarker from '@/components/maps/MapMarker' ;
import MapDraw   from '@/components/maps/MapDraw' ;
import MapMeasure from '@/components/maps/MapMeasure' ;
import MapZone   from '@/components/maps/MapZone' ;

import CodeBlock from '@/components/typography/CodeBlock' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import RichText from '@/demo/RichText' ;

import MissingStyle from './MissingStyle' ;

import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism' ;

import { CENTRE , ZONES } from './places' ;

import config from '@/@configs' ;

import parseGeoShape , { toGeoShape } from '@/helpers/geo/parseGeoShape' ;
import fromSchema from '@/helpers/geo/fromSchema' ;
import measurePerimeter from '@/helpers/geo/measurePerimeter' ;
import measureShape from '@/helpers/geo/measureShape' ;
import formatArea from '@/helpers/numbers/formatArea' ;
import formatDistance from '@/helpers/numbers/formatDistance' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const ROUND_TRIP = ZONES[ 0 ].geo ;

const SEEDS = ZONES.map( ( zone ) => zone.geo ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.zones'] - Dot notation path to the demo locale.
 */
const MapZoneDemo = ( { path = 'demo.maps.zones' } ) =>
{
    const t = useI18n( path ) ;

    const { zones } = useI18n( 'demo.maps.places' ) ;

    const names = useI18n( 'components.map.draw' ) ;

    const { perimeter } = useI18n( 'components.map.measure' ) ;

    const { locale } = useNumberFormat() ;

    const mapStyle = config?.ui?.map?.style ;

    const [ filled , setFilled ] = useState( true ) ;
    const [ drawn  , setDrawn  ] = useState( SEEDS ) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.shapes.title }
                description = { t.shapes.text }
            >
                <div className="flex flex-wrap items-center gap-4">
                    <label className="label cursor-pointer gap-2 whitespace-nowrap">
                        <input
                            checked   = { filled }
                            className = "toggle toggle-primary"
                            onChange  = { ( event ) => setFilled( event.target.checked ) }
                            type      = "checkbox"
                        />
                        <span className="label-text">{ t.shapes.fill }</span>
                    </label>

                    {
                        ZONES.map( ( zone ) => (
                            <span className="flex items-center gap-2 text-sm" key={ zone.id }>
                                <span className="size-3 rounded-full bg-warning" style={ zone.color.startsWith( '#' ) ? { background : zone.color } : undefined } />
                                { zones[ zone.id ] }
                            </span>
                        ) )
                    }
                </div>

                <Map
                    ariaLabel = { t.shapes.label }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 560 }
                    zoom      = { 10 }
                    { ...fromSchema( CENTRE ) }
                >
                    { ZONES.map( ( zone ) => <MapZone color={ zone.color } fill={ filled } key={ zone.id } shape={ zone } /> ) }
                    <MapMarker { ...fromSchema( { latitude : 48.7489 , longitude : 2.3606 } ) } color="warning" size="sm" title="Rungis" />
                </Map>

                <Note>{ t.shapes.note }</Note>
            </Section>

            <Section
                title       = { t.draw.title }
                description = { t.draw.text }
            >
                <Map
                    ariaLabel = { t.draw.label }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 560 }
                    zoom      = { 10 }
                    { ...fromSchema( CENTRE ) }
                >
                    <MapDraw defaultValue={ SEEDS } onChange={ setDrawn } showArea undoable />
                </Map>

                <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold uppercase text-base-content/50">
                        { format( drawn.length === 1 ? t.draw.one : t.draw.many , drawn.length ) }
                    </p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        {
                            drawn.map( ( shape , rank ) => (
                                // biome-ignore lint/suspicious/noArrayIndexKey: a drawn shape has no key of its own.
                                <li key={ rank }>
                                    { shape.circle ? names.circle : shape.box ? names.rectangle : names.polygon } <strong className="tabular-nums">{ formatArea( measureShape( shape ) , locale ) }</strong>
                                    { ' · ' }{ format( perimeter , formatDistance( measurePerimeter( shape ) , locale ) ) }
                                </li>
                            ) )
                        }
                    </ul>
                    <CodeBlock className="text-xs!" language="json" style={ oneDark }>
                        { JSON.stringify( drawn , null , 2 ) }
                    </CodeBlock>
                </div>

                <Note>{ t.draw.note }</Note>
            </Section>

            <Section
                title       = { t.measure.title }
                description = { t.measure.text }
            >
                <Map
                    ariaLabel = { t.measure.label }
                    aspect    = "16/9"
                    mapStyle  = { mapStyle }
                    maxHeight = { 560 }
                    zoom      = { 10 }
                    { ...fromSchema( CENTRE ) }
                >
                    { ZONES.map( ( zone ) => <MapZone color={ zone.color } key={ zone.id } shape={ zone } /> ) }
                    <MapMeasure defaultActive />
                </Map>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span><RichText>{ t.measure.zones }</RichText></span>
                    {
                        ZONES.map( ( zone ) => (
                            <span className="flex items-center gap-2" key={ zone.id }>
                                <span className="size-3 rounded-full bg-warning" style={ zone.color.startsWith( '#' ) ? { background : zone.color } : undefined } />
                                { zones[ zone.id ] }
                                <strong className="tabular-nums">{ formatArea( measureShape( zone ) , locale ) }</strong>
                            </span>
                        ) )
                    }
                </div>

                <Note>{ t.measure.note }</Note>
            </Section>

            <Section
                title       = { t.trip.title }
                description = { t.trip.text }
            >
                <div className="grid gap-3 md:grid-cols-2">
                    <div className="flex flex-col gap-1">
                        <p className="text-xs font-semibold uppercase text-base-content/50">{ t.trip.before }</p>
                        <CodeBlock className="text-xs!" language="json" style={ oneDark }>
                            { JSON.stringify( ROUND_TRIP , null , 2 ) }
                        </CodeBlock>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-xs font-semibold uppercase text-base-content/50">{ t.trip.after }</p>
                        <CodeBlock className="text-xs!" language="json" style={ oneDark }>
                            { JSON.stringify( toGeoShape( parseGeoShape( ROUND_TRIP ) ) , null , 2 ) }
                        </CodeBlock>
                    </div>
                </div>

                <Note>{ t.trip.note }</Note>
            </Section>

        </div>
    ) ;
} ;

MapZoneDemo.displayName = 'MapZoneDemo' ;

export default MapZoneDemo ;
