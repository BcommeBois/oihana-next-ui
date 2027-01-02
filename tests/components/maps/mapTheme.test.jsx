import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { TerraDraw , TerraDrawPolygonMode , TerraDrawSelectMode } from 'terra-draw' ;
import { TerraDrawMapLibreGLAdapter } from 'terra-draw-maplibre-gl-adapter' ;

import DisplayContext from '../../../src/contexts/display/context' ;
import ThemesContext  from '../../../src/contexts/themes/context' ;

import MapView , { resolveMapStyle } from '../../../src/components/maps/Map' ;
import { MapGL }    from '../../../src/components/maps/engine' ;
import keepLayers   from '../../../src/components/maps/keepLayers' ;

import { findElement , runHook } from '../../support/hook' ;

const PAIR = { dark : '/dark.json' , light : '/light.json' } ;

describe( 'the style of a map' , () =>
{
    test( 'is the one of the theme, or the only one there is' , () =>
    {
        expect( resolveMapStyle( PAIR ) ).toBe( '/light.json' ) ;
        expect( resolveMapStyle( PAIR , true ) ).toBe( '/dark.json' ) ;
        expect( resolveMapStyle( { light : '/light.json' } , true ) ).toBe( '/light.json' ) ;
        expect( resolveMapStyle( { dark : '/dark.json' } ) ).toBe( '/dark.json' ) ;
        expect( resolveMapStyle( '/one.json' , true ) ).toBe( '/one.json' ) ;
        expect( resolveMapStyle( undefined , true ) ).toBeUndefined() ;
    } ) ;

    test( 'a style written as an object is left as it is' , () =>
    {
        const style = { layers : [] , sources : {} , version : 8 } ;

        expect( resolveMapStyle( style , true ) ).toBe( style ) ;
    } ) ;

    const drawn = ( mapStyle , contexts ) =>
    {
        const styles = [] ;

        runHook( () =>
        {
            const tree = MapView( { latitude : 48 , longitude : 2 , mapStyle } ) ;
            styles.push( findElement( tree , node => node.type === MapGL )?.props.mapStyle ?? null ) ;
            return tree ;
        }
        , contexts ) ;

        return styles ;
    } ;

    const dark = new Map( [ [ ThemesContext , { isDark : true } ] ] ) ;

    test( 'a pair waits for the theme of the page, a single style does not' , () =>
    {
        expect( drawn( PAIR , dark ) ).toEqual( [ null , '/dark.json' ] ) ;
        expect( drawn( '/one.json' , dark )[ 0 ] ).toBe( '/one.json' ) ;
        expect( drawn( PAIR ).at( -1 ) ).toBe( '/light.json' ) ;
    } ) ;

    test( 'the engine is told of a reader who asked for less motion, and a page may say otherwise' , () =>
    {
        const told = ( isCalm , mapProps ) =>
        {
            const { current } = runHook( () => MapView( { latitude : 48 , longitude : 2 , mapProps , mapStyle : '/one.json' } ) , new Map( [ [ DisplayContext , { isCalm } ] ] ) ) ;

            return findElement( current , node => node.type === MapGL ).props.reduceMotion ;
        } ;

        expect( [ told( false ) , told( true ) , told( true , { reduceMotion : false } ) ] ).toEqual( [ false , true , false ] ) ;
    } ) ;
} ) ;

/** What the engine keeps of a style : its sources, its layers, and who listens. */
const fakeMap = () =>
{
    const element   = { addEventListener : () => {} , getBoundingClientRect : () => ( { left : 0 , top : 0 } ) , removeEventListener : () => {} , style : { removeProperty : () => {} } } ;
    const gesture   = { disable : () => {} , enable : () => {} , isEnabled : () => true } ;
    const listeners = new Map() ;

    let layers  = [ { id : 'water' , source : 'tiles' } ] ;
    let sources = { tiles : { type : 'vector' } } ;

    return {
        addLayer        : layer => { layers.push( layer ) ; } ,
        addSource       : ( id , source ) => { sources[ id ] = { ...source } ; } ,
        changeStyle     : () =>
        {
            layers  = [ { id : 'night' , source : 'tiles' } ] ;
            sources = { tiles : { type : 'vector' } } ;
            listeners.get( 'style.load' )?.() ;
        } ,
        doubleClickZoom : gesture ,
        dragPan         : gesture ,
        dragRotate      : gesture ,
        getCanvas       : () => element ,
        getContainer    : () => element ,
        getLayer        : id => layers.find( layer => layer.id === id ) ,
        getSource       : id => sources[ id ] && { setData : data => { sources[ id ].data = data ; } } ,
        getStyle        : () => structuredClone( { layers , sources } ) ,
        off             : name => listeners.delete( name ) ,
        on              : ( name , run ) => listeners.set( name , run ) ,
        project         : ( { lat , lng } ) => ( { x : lng , y : lat } ) ,
        removeLayer     : () => {} ,
        removeSource    : () => {} ,
        unproject       : ( { x , y } ) => ( { lat : y , lng : x } ) ,
        version         : '6.13.0' ,
    } ;
} ;

describe( 'keepLayers' , () =>
{
    const { cancelAnimationFrame : cancel , requestAnimationFrame : request } = globalThis ;

    afterEach( () => Object.assign( globalThis , { cancelAnimationFrame : cancel , requestAnimationFrame : request } ) ) ;

    const SQUARE = { geometry : { coordinates : [ [ [ 0 , 0 ] , [ 0 , 1 ] , [ 1 , 1 ] , [ 1 , 0 ] , [ 0 , 0 ] ] ] , type : 'Polygon' } , properties : { mode : 'polygon' } , type : 'Feature' } ;

    test( 'the shapes of Terra Draw are still there after a change of style' , () =>
    {
        const frames = [] ;

        globalThis.requestAnimationFrame = run => frames.push( run ) ;
        globalThis.cancelAnimationFrame  = id => { frames[ id - 1 ] = null ; } ;

        const paint = () => frames.splice( 0 ).forEach( run => { run?.() ; } ) ;

        const map  = fakeMap() ;
        const draw = new TerraDraw( { adapter : new TerraDrawMapLibreGLAdapter( { map } ) , modes : [ new TerraDrawPolygonMode() , new TerraDrawSelectMode() ] } ) ;

        const shapes = () => map.getStyle().sources[ 'td-polygon' ]?.data.features.length ;
        const names  = () => map.getStyle().layers.map( ( { id } ) => id ).filter( id => id.startsWith( 'td-' ) ) ;

        draw.start() ;
        draw.setMode( 'select' ) ;

        const release = keepLayers( map , { prefix : 'td-' , redraw : () => draw.updateModeOptions( 'polygon' , { styles : {} } ) } ) ;

        const before = names() ;

        draw.addFeatures( [ structuredClone( SQUARE ) ] ) ;
        paint() ;

        expect( shapes() ).toBe( 1 ) ;

        map.changeStyle() ;

        expect( names() ).toEqual( before ) ;

        paint() ;

        expect( shapes() ).toBe( 1 ) ;
        expect( draw.getSnapshot() ).toHaveLength( 1 ) ;

        release() ;
        map.changeStyle() ;

        expect( names() ).toEqual( [] ) ;
    } ) ;

    test( 'touches nothing when the layers never left' , () =>
    {
        const map = fakeMap() ;

        let redrawn = 0 ;

        map.addSource( 'td-point' , { type : 'geojson' } ) ;
        map.addLayer( { id : 'td-point' , source : 'td-point' } ) ;

        let run = null ;

        keepLayers( { ...map , on : ( _ , listener ) => { run = listener ; } } , { prefix : 'td-' , redraw : () => { redrawn++ ; } } ) ;
        run() ;

        expect( redrawn ).toBe( 0 ) ;
        expect( map.getStyle().layers ).toHaveLength( 2 ) ;
    } ) ;
} ) ;
