'use client' ;

/**
 * SplitViewDemo — a list and its record, a map and its places, a text and its
 * preview.
 *
 * @module demo/panels/SplitViewDemo
 */

import { useRef , useState } from 'react' ;

import config from '@/@configs' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge         from '@/components/Badge' ;
import MapMarkerList from '@/components/maps/MapMarkerList' ;
import MapMarkers    from '@/components/maps/MapMarkers' ;
import MapView       from '@/components/maps/Map' ;
import Markdown      from '@/components/typography/Markdown' ;
import SplitView , { VERTICAL } from '@/components/panels/SplitView' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard from '@/demo/ExampleCard' ;

import { BY_TYPE , CENTRE , SITES } from '@/demo/maps/places' ;

import cn from '@/themes/helpers/cn' ;

const RECIPES =
[
    { id : 'soup'   , minutes : 40  , people : 4 } ,
    { id : 'quiche' , minutes : 60  , people : 6 } ,
    { id : 'salad'  , minutes : 30  , people : 4 } ,
    { id : 'tart'   , minutes : 55  , people : 6 } ,
    { id : 'bread'  , minutes : 180 , people : 8 } ,
] ;

const FRAME = 'rounded-box border border-base-300 bg-base-100' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.panels.view'] - Dot notation path to the demo locale.
 */
const SplitViewDemo = ( { path = 'demo.panels.view' } ) =>
{
    const { description , map = {} , recipes = {} , record = {} , text = {} } = useI18n( path ) ;

    const { sites = {} , types = {} } = useI18n( 'demo.maps.places' ) ;

    const mapRef = useRef( null ) ;

    const [ id    , setId    ] = useState( 'soup' ) ;
    const [ place , setPlace ] = useState( null ) ;
    const [ size  , setSize  ] = useState( 45 ) ;
    const [ typed , setTyped ] = useState( null ) ;

    const recipe = RECIPES.find( item => item.id === id ) ;

    const look = site => ( { ...BY_TYPE[ site[ '@type' ] ] , size : 'sm' , title : sites[ site._key ] } ) ;

    const content = typed ?? text.content ?? '' ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">

            <p className="text-sm text-base-content/70">{ description }</p>

            <ExampleCard text={ record.text } title={ record.title }>
                <SplitView
                    className    = { FRAME }
                    collapsible
                    defaultSize  = { 35 }
                    end          = { (
                        <article className="flex flex-col gap-3 p-5">
                            <h3 className="text-xl font-semibold">{ recipes[ id ]?.name }</h3>
                            <div className="flex flex-wrap gap-2">
                                <Badge>{ format( record.duration , recipe.minutes ) }</Badge>
                                <Badge>{ format( record.serves , recipe.people ) }</Badge>
                            </div>
                            <p>{ recipes[ id ]?.steps }</p>
                        </article>
                    ) }
                    minEnd       = { 240 }
                    minStart     = { 180 }
                    start        = { (
                        <ul aria-label={ record.label } className="flex flex-col p-2">
                            { RECIPES.map( item => (
                                <li key={ item.id }>
                                    <button
                                        aria-current = { item.id === id ? 'true' : undefined }
                                        className    = { cn
                                        (
                                            'min-h-11 w-full cursor-pointer rounded-field px-3 py-2 text-start hover:bg-base-content/5 focus-visible:outline-2 focus-visible:-outline-offset-2' ,
                                            item.id === id && 'bg-base-content/10 font-semibold' ,
                                        ) }
                                        onClick      = { () => setId( item.id ) }
                                        type         = "button"
                                    >
                                        { recipes[ item.id ]?.name }
                                    </button>
                                </li>
                            ) ) }
                        </ul>
                    ) }
                    storageKey   = "showcase.splitView"
                />
            </ExampleCard>

            <ExampleCard text={ map.text } title={ map.title }>
                <SplitView
                    className   = { FRAME }
                    defaultSize = { 65 }
                    end         = { (
                        <MapMarkerList
                            ariaLabel   = { map.list }
                            description = { site => types[ site[ '@type' ] ] }
                            items       = { SITES }
                            mapRef      = { mapRef }
                            markerProps = { look }
                            onSelect    = { setPlace }
                            selected    = { place }
                            zoom        = { 13 }
                        />
                    ) }
                    minEnd      = { 200 }
                    minStart    = { 280 }
                    start       = { (
                        <MapView ariaLabel={ map.label } height={ 380 } mapStyle={ config?.ui?.map?.style } ref={ mapRef } zoom={ 10 } { ...CENTRE }>
                            <MapMarkers items={ SITES } markerProps={ look } onSelect={ setPlace } />
                        </MapView>
                    ) }
                />
            </ExampleCard>

            <ExampleCard text={ text.text } title={ text.title }>
                <div><Badge>{ format( text.size , size ) }</Badge></div>
                <SplitView
                    className      = { cn( FRAME , 'md:h-112' ) }
                    defaultSize    = { 45 }
                    end            = { <Markdown className="p-4">{ content }</Markdown> }
                    onChange       = { setSize }
                    orientation    = { VERTICAL }
                    size           = { size }
                    start          = { (
                        <textarea
                            aria-label = { text.label }
                            className  = "block h-48 w-full resize-none p-4 font-mono text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 md:h-full"
                            onChange   = { event => setTyped( event.target.value ) }
                            value      = { content }
                        />
                    ) }
                />
            </ExampleCard>

        </Container>
    ) ;
} ;

SplitViewDemo.displayName = 'SplitViewDemo' ;

export default SplitViewDemo ;
