'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button        from '@/components/Button' ;
import InputGeoPoint from '@/components/maps/InputGeoPoint' ;
import MapPicker     from '@/components/maps/MapPicker' ;

import InputAddressSearch from '@/components/inputs/InputAddressSearch' ;
import InputCoordinate     from '@/components/inputs/InputCoordinate' ;

import ban from '@/helpers/geo/adapters/ban' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Note    from '@/demo/charts/Note' ;
import Section from '@/demo/charts/Section' ;

import MissingStyle from './MissingStyle' ;

import { CENTRE , PARIS } from './places' ;

import config from '@/@configs' ;

import formatCoordinates from '@/helpers/geo/formatCoordinates' ;
import fromSchema        from '@/helpers/geo/fromSchema' ;

const NOTRE_DAME = fromSchema( PARIS ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.picker'] - Dot notation path to the demo locale.
 */
const MapPickerDemo = ( { path = 'demo.maps.picker' } ) =>
{
    const t = useI18n( path ) ;

    const mapStyle = config?.ui?.map?.style ;

    const [ point    , setPoint    ] = useState( { latitude : NOTRE_DAME.latitude , longitude : NOTRE_DAME.longitude } ) ;
    const [ blank    , setBlank    ] = useState( null ) ;
    const [ dragging , setDragging ] = useState( null ) ;
    const [ alone    , setAlone    ] = useState( { latitude : 48.8566 , longitude : 2.3522 } ) ;
    const [ searched , setSearched  ] = useState( null ) ;
    const [ address  , setAddress   ] = useState( null ) ;

    if ( !mapStyle )
    {
        return <MissingStyle /> ;
    }

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.both.title }
                description = { t.both.text }
            >
                <InputGeoPoint
                    mapStyle = { mapStyle }
                    onChange = { setPoint }
                    value    = { point }
                />

                <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-sm tabular-nums">
                        { formatCoordinates( point ) || '—' }
                    </p>
                    <Button onClick={ () => setPoint( { ...NOTRE_DAME } ) } size="sm" style="outline">
                        { t.both.back }
                    </Button>
                </div>

                <Note>{ t.both.note }</Note>
            </Section>

            <Section
                title       = { t.search.title }
                description = { t.search.text }
            >
                <InputGeoPoint
                    geocode         = { ban }
                    mapProps        = {{ ...CENTRE , zoom : 11 }}
                    mapStyle        = { mapStyle }
                    onChange        = { setSearched }
                    onSelectAddress = { setAddress }
                    searchProps     = {{ label : t.search.label , placeholder : t.search.placeholder }}
                    value           = { searched }
                />

                {
                    address && (
                        <Note values={ [ address.address?.streetAddress ?? '—' , address.address?.postalCode ?? '' , address.address?.addressLocality ?? '' ] }>{ t.search.note }</Note>
                    )
                }
            </Section>

            <Section
                title       = { t.alone.title }
                description = { t.alone.text }
            >
                <InputAddressSearch
                    geocode     = { ban }
                    label       = { t.search.label }
                    onSelect    = { setAddress }
                    placeholder = { t.alone.placeholder }
                />
                {
                    address && (
                        <p className="font-mono text-xs text-base-content/60">
                            { `${ address.name } → ${ formatCoordinates( fromSchema( address ) ) }` }
                        </p>
                    )
                }
            </Section>

            <Section
                title       = { t.half.title }
                description = { t.half.text }
            >
                <InputGeoPoint
                    mapProps = {{ ...CENTRE , zoom : 10 }}
                    mapStyle = { mapStyle }
                    onChange = { setBlank }
                    value    = { blank }
                />
            </Section>

            <Section
                title       = { t.map.title }
                description = { t.map.text }
            >
                <MapPicker
                    height    = { 320 }
                    mapStyle  = { mapStyle }
                    onChange  = { setPoint }
                    onDrag    = { setDragging }
                    value     = { point }
                />
                <p className="font-mono text-xs text-base-content/60">
                    { dragging ? format( t.map.drag , formatCoordinates( dragging ) ) : t.map.hint }
                </p>
            </Section>

            <Section
                title       = { t.field.title }
                description = { t.field.text }
            >
                <div className="grid gap-3 sm:grid-cols-2">
                    <InputCoordinate
                        axis     = "latitude"
                        helper   = { t.field.latitudeHelp }
                        label    = { t.field.latitude }
                        onChange = { ( latitude ) => setAlone( ( current ) => ({ ...current , latitude }) ) }
                        value    = { alone?.latitude ?? null }
                    />
                    <InputCoordinate
                        axis     = "longitude"
                        helper   = { t.field.longitudeHelp }
                        label    = { t.field.longitude }
                        onChange = { ( longitude ) => setAlone( ( current ) => ({ ...current , longitude }) ) }
                        value    = { alone?.longitude ?? null }
                    />
                </div>
            </Section>

        </div>
    ) ;
} ;

MapPickerDemo.displayName = 'MapPickerDemo' ;

export default MapPickerDemo ;
