import '../../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import MapMarker  from '../../../src/components/maps/MapMarker' ;
import MapMarkers from '../../../src/components/maps/MapMarkers' ;
import MapRoute   from '../../../src/components/maps/MapRoute' ;

import holdLabel , { arrange , placeAgain , UNDER_NAMES } from '../../../src/components/maps/labelArranger' ;

const noop = () => null ;

const SITES =
[
    { id : 'x' , name : 'Nowhere' } ,
    { id : 'a' , latitude : 48.85 , longitude : 2.35 , name : 'Alpha' , position : 2 } ,
    { id : 'b' , latitude : 48.86 , longitude : 2.36 , name : 'Beta'  , position : 1 } ,
] ;

/** The props given to each marker, without the map they need. */
const markersOf = ( Component , props ) =>
{
    let found ;

    const Probe = () =>
    {
        const tree = Component( props ) ;
        found = ( Array.isArray( tree ) ? tree : tree.props.children.at( -1 ) ).map( marker => marker.props ) ;
        return null ;
    } ;

    renderToStaticMarkup( <Probe /> ) ;

    return found ;
} ;

const labelsOf = ( ...given ) => markersOf( ...given ).map( ( { label } ) => label ) ;

describe( 'the name beside a marker' , () =>
{
    const Pin = props => MapMarker( { latitude : 48.85 , longitude : 2.35 , ...props } ).props.children ;

    const pin = props => renderToStaticMarkup( <Pin { ...props } /> ) ;

    test( 'is seen by the eye, and the marker says it aloud' , () =>
    {
        const html = pin( { label : 'Alpha' , onClick : noop } ) ;

        expect( html ).toContain( '<button aria-label="Alpha"' ) ;
        expect( html ).toMatch( /<span aria-hidden="true" class="invisible [^"]*cursor-pointer[^"]*">Alpha<\/span>/ ) ;

        expect( pin( { label : 'Alpha' , title : 'Alpha, a warehouse' } ) ).toContain( 'aria-label="Alpha, a warehouse"' ) ;
        expect( pin( { label : 75000 , onClick : noop } ) ).toContain( '<button aria-label="75000"' ) ;
        expect( pin( { label : 'Alpha' } ) ).toContain( 'pointer-events-none' ) ;
        expect( pin( { title : 'Alpha' } ) ).not.toContain( 'invisible' ) ;
    } ) ;

    test( 'is asked for by the collection' , () =>
    {
        expect( labelsOf( MapMarkers , { items : SITES } ) ).toEqual( [ undefined , undefined ] ) ;
        expect( labelsOf( MapMarkers , { items : SITES , labels : true } ) ).toEqual( [ 'Alpha' , 'Beta' ] ) ;
        expect( labelsOf( MapMarkers , { items : SITES , labels : true , markerProps : ( { id } ) => ( { title : id.toUpperCase() } ) } ) ).toEqual( [ 'A' , 'B' ] ) ;
        expect( labelsOf( MapMarkers , { items : SITES , labels : ( { id } ) => `n° ${ id }` } ) ).toEqual( [ 'n° a' , 'n° b' ] ) ;
        expect( markersOf( MapMarkers , { items : SITES , labels : true } ).map( ( { labelOrder } ) => labelOrder ) ).toEqual( [ 0 , 1 ] ) ;
    } ) ;

    test( 'is said aloud by the name of the item, when it is drawn' , () =>
    {
        const drawn = { items : SITES , labels : ( { name } ) => <b>{ name }</b> } ;

        expect( markersOf( MapMarkers , drawn ).map( ( { title } ) => title ) ).toEqual( [ 'Alpha' , 'Beta' ] ) ;
        expect( markersOf( MapMarkers , { ...drawn , markerProps : () => ( { title : 'Site' } ) } )[ 0 ].title ).toBe( 'Site' ) ;
        expect( markersOf( MapMarkers , { items : SITES , labels : true , markerProps : () => ( { label : <i /> } ) } )[ 0 ].title ).toBe( 'Alpha' ) ;
        expect( markersOf( MapMarkers , { items : SITES , markerProps : () => ( { label : <i /> } ) } )[ 0 ].title ).toBe( 'Alpha' ) ;
        expect( markersOf( MapMarkers , { items : SITES , labels : () => null } )[ 0 ].title ).toBe( 'Alpha' ) ;
        expect( markersOf( MapMarkers , { items : SITES } )[ 0 ].title ).toBeUndefined() ;
        expect( markersOf( MapMarkers , { ...drawn , items : [ { ...SITES[ 1 ] , name : { en : 'Alpha' } } ] , labels : () => <i /> } )[ 0 ].title ).toBeUndefined() ;
    } ) ;

    test( 'covers the disc around a position, but no marker' , () =>
    {
        const asked = [] ;

        arrange( { getBoundingClientRect : () => ( {} ) , querySelectorAll : selector => asked.push( selector ) && [] } , new Map() ) ;

        expect( asked ).toEqual( [ `.maplibregl-marker:not(.${ UNDER_NAMES })` ] ) ;
    } ) ;

    test( 'follows the order of a route' , () =>
    {
        expect( labelsOf( MapRoute , { stops : SITES } ) ).toEqual( [ undefined , undefined ] ) ;
        expect( labelsOf( MapRoute , { labels : true , stops : SITES } ) ).toEqual( [ 'Beta' , 'Alpha' ] ) ;
        expect( labelsOf( MapRoute , { labels : ( { name } , _ , rank ) => `${ rank } ${ name }` , stops : SITES } ) ).toEqual( [ '1 Beta' , '2 Alpha' ] ) ;
    } ) ;
} ) ;

describe( 'holdLabel' , () =>
{
    const names = [ 'cancelAnimationFrame' , 'MutationObserver' , 'requestAnimationFrame' ] ;

    const kept = names.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

    let frames   = [] ;
    let watching = 0 ;

    beforeAll( () =>
    {
        globalThis.requestAnimationFrame = run => frames.push( run ) ;
        globalThis.cancelAnimationFrame  = () => { frames = [] ; } ;
        globalThis.MutationObserver      = class
        {
            observe()    { watching++ ; }
            disconnect() { watching-- ; }
        } ;
    } ) ;

    afterAll( () =>
    {
        for ( const [ name , descriptor ] of kept )
        {
            delete globalThis[ name ] ;
            if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
        }
    } ) ;

    const flush = () => { for ( const run of frames.splice( 0 ) ) { run() ; } } ;

    test( 'places the names of a map together, and lets the map go with the last one' , () =>
    {
        const box = left => ( { bottom : 20 , left , right : left + 20 , top : 0 } ) ;

        const pins = [ 100 , 100 , 100 ].map( left => ( { getBoundingClientRect : () => box( left ) } ) ) ;

        const container = { getBoundingClientRect : () => ( { left : 0 , right : 500 } ) , querySelectorAll : () => pins } ;

        const listeners = new Map() ;

        let pitch = 0 ;

        const map =
        {
            getCanvasContainer : () => container ,
            getPitch           : () => pitch ,
            off                : ( name ) => listeners.delete( name ) ,
            on                 : ( name , run ) => listeners.set( name , run ) ,
        } ;

        const name = pin => ( { closest : () => pin , dataset : {} , offsetHeight : 16 , offsetWidth : 60 } ) ;

        const [ last , first , second ] = pins.map( name ) ;

        const release = [ holdLabel( map , last , 2 ) , holdLabel( map , first , 0 ) , holdLabel( map , second , 1 ) ] ;

        expect( frames ).toHaveLength( 1 ) ;
        flush() ;
        expect( [ first , second , last ].map( ( { dataset } ) => dataset.side ) ).toEqual( [ 'right' , 'left' , 'none' ] ) ;

        release[ 1 ]() ;
        flush() ;
        expect( [ second , last ].map( ( { dataset } ) => dataset.side ) ).toEqual( [ 'right' , 'left' ] ) ;
        expect( listeners.size ).toBe( 5 ) ;

        // A tilted map does not move as a whole.
        listeners.get( 'move' )() ;
        expect( frames ).toHaveLength( 0 ) ;
        pitch = 60 ;
        listeners.get( 'move' )() ;
        expect( frames ).toHaveLength( 1 ) ;
        flush() ;

        // A marker without a name that has moved.
        placeAgain( map ) ;
        expect( frames ).toHaveLength( 1 ) ;
        flush() ;

        release[ 0 ]() ;
        release[ 2 ]() ;
        expect( frames ).toEqual( [] ) ;
        expect( [ listeners.size , watching ] ).toEqual( [ 0 , 0 ] ) ;
    } ) ;
} ) ;
