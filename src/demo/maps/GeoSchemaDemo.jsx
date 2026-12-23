'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import CodeBlock from '@/components/typography/CodeBlock' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Section  from '@/demo/charts/Section' ;
import RichText from '@/demo/RichText' ;

import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism' ;

import formatCoordinates from '@/helpers/geo/formatCoordinates' ;
import fromSchema        from '@/helpers/geo/fromSchema' ;
import parseGeoShape     from '@/helpers/geo/parseGeoShape' ;
import toGeoJSON         from '@/helpers/geo/toGeoJSON' ;

/**
 * The adapter, read as text.
 *
 * A latitude and a longitude the wrong way round still draw : the point lands
 * somewhere plausible and the mistake surfaces days later. Printing the figures
 * beside the payload they came from is the only way to catch that before a map
 * hides it.
 */

const NOTRE_DAME =
{
    '@type' : 'Place' ,
    name    : 'Notre-Dame de Paris' ,
    geo     : { '@type' : 'GeoCoordinates' , latitude : 48.852968 , longitude : 2.349902 } ,
} ;

const RUNGIS =
{
    '@type'   : 'Warehouse' ,
    latitude  : 48.748900 ,
    longitude : 2.360600 ,
} ;

const BORDEAUX =
{
    '@type'   : 'GeoCoordinates' ,
    latitude  : '44.837789' ,
    longitude : '-0.579180' ,
    elevation : 20 ,
} ;

const OUT_OF_RANGE =
{
    '@type'   : 'Place' ,
    latitude  : 148.5 ,
    longitude : 2.35 ,
} ;

const DISAGREEING =
{
    '@type'   : 'Place' ,
    geo       : { latitude : 48.852968 , longitude : 2.349902 } ,
    latitude  : 44.837789 ,
    longitude : -0.579180 ,
} ;

const POLYGON = { '@type' : 'GeoShape' , polygon : '48.845 2.32 48.865 2.32 48.865 2.37 48.845 2.37' } ;
const CIRCLE  = { '@type' : 'GeoShape' , circle  : '48.8566 2.3522 1500' } ;
const BOX     = { '@type' : 'GeoShape' , box     : '48.80 2.25 48.90 2.42' } ;

/**
 * A payload and what the adapter makes of it, side by side.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The result.
 * @param {string} props.label - What the row demonstrates.
 * @param {*} props.source - The payload.
 */
const Row = ( { children , label , source } ) => (
    <div className="grid gap-3 rounded-box bg-base-100 p-4 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1">
            <p className="text-xs font-semibold uppercase text-base-content/50">{ label }</p>
            <CodeBlock className="text-xs!" language="json" style={ oneDark }>
                { JSON.stringify( source , null , 2 ) }
            </CodeBlock>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-1">
            { children }
        </div>
    </div>
) ;

/**
 * The adapter's output, or the fact that there is none.
 *
 * @param {Object} props
 * @param {Object|null} props.point - What `fromSchema` returned.
 * @param {Object} props.texts - The words around the figures.
 */
const Point = ( { point , texts } ) => point
    ? (
        <>
            <p className="font-mono text-lg tabular-nums">
                { formatCoordinates( point ) }
            </p>
            <p className="font-mono text-xs text-base-content/60">
                { formatCoordinates( point , { format : 'dms' , digits : 1 } ) }
            </p>
            <p className="text-xs text-base-content/50">
                { format( texts.coordinates , point.latitude , point.longitude ) }
                { point.elevation !== null && ` · ${ format( texts.altitude , point.elevation ) }` }
            </p>
        </>
    )
    : <p className="font-mono text-sm text-warning">null</p> ;

/**
 * A geometry, dumped.
 *
 * @param {Object} props
 * @param {Object|null} props.feature - What `parseGeoShape` returned.
 */
const Geometry = ( { feature } ) => feature
    ? (
        <CodeBlock className="text-xs!" language="json" style={ oneDark }>
            { JSON.stringify( feature , null , 2 ) }
        </CodeBlock>
    )
    : <p className="font-mono text-sm text-warning">null</p> ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.maps.schema'] - Dot notation path to the demo locale.
 */
const GeoSchemaDemo = ( { path = 'demo.maps.schema' } ) =>
{
    const t = useI18n( path ) ;

    const rungis      = { ...RUNGIS       , name : t.names.rungis  } ;
    const outside     = { ...OUT_OF_RANGE , name : t.names.outside } ;
    const disagreeing = { ...DISAGREEING  , name : t.names.both    } ;

    const collection = toGeoJSON
    (
        [ NOTRE_DAME , rungis , outside ] ,
        { properties : ( place ) => ({ name : place.name }) } ,
    ) ;

    return (
        <div className="flex flex-col gap-8">

            <Section
                title       = { t.point.title }
                description = { t.point.text }
            >
                <div className="flex flex-col gap-3">
                    <Row label={ t.point.geo } source={ NOTRE_DAME }>
                        <Point point={ fromSchema( NOTRE_DAME ) } texts={ t.point } />
                    </Row>
                    <Row label={ t.point.flat } source={ rungis }>
                        <Point point={ fromSchema( rungis ) } texts={ t.point } />
                    </Row>
                    <Row label={ t.point.strings } source={ BORDEAUX }>
                        <Point point={ fromSchema( BORDEAUX ) } texts={ t.point } />
                    </Row>
                    <Row label={ t.point.outside } source={ outside }>
                        <Point point={ fromSchema( outside ) } texts={ t.point } />
                        <p className="text-xs text-base-content/50">
                            <RichText>{ t.point.note }</RichText>
                        </p>
                    </Row>
                </div>
            </Section>

            <Section
                title       = { t.prefer.title }
                description = { t.prefer.text }
            >
                <Row label={ t.prefer.label } source={ disagreeing }>
                    <div className="flex flex-col gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase text-base-content/50">
                                <RichText>{ t.prefer.usual }</RichText>
                            </p>
                            <Point point={ fromSchema( disagreeing ) } texts={ t.point } />
                        </div>
                        <div>
                            <p className="text-xs font-semibold uppercase text-base-content/50">
                                <RichText>{ t.prefer.forced }</RichText>
                            </p>
                            <Point point={ fromSchema( disagreeing , { prefer : 'flat' } ) } texts={ t.point } />
                        </div>
                    </div>
                </Row>
            </Section>

            <Section
                title       = { t.shapes.title }
                description = { t.shapes.text }
            >
                <div className="flex flex-col gap-3">
                    <Row label={ t.shapes.polygon } source={ POLYGON }>
                        <Geometry feature={ parseGeoShape( POLYGON ) } />
                    </Row>
                    <Row label={ t.shapes.circle } source={ CIRCLE }>
                        <Geometry feature={ parseGeoShape( CIRCLE ) } />
                    </Row>
                    <Row label={ t.shapes.box } source={ BOX }>
                        <Geometry feature={ parseGeoShape( BOX ) } />
                    </Row>
                </div>
            </Section>

            <Section
                title       = { t.collection.title }
                description = { t.collection.text }
            >
                <CodeBlock className="text-xs!" language="json" showLineNumbers style={ oneDark }>
                    { JSON.stringify( collection , null , 2 ) }
                </CodeBlock>
            </Section>

        </div>
    ) ;
} ;

GeoSchemaDemo.displayName = 'GeoSchemaDemo' ;

export default GeoSchemaDemo ;
