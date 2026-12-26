import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import Button             from '../../../src/components/Button' ;
import SegmentedControl   from '../../../src/components/SegmentedControl' ;
import MapInstanceContext from '../../../src/components/maps/context' ;
import MapGeoJSON         from '../../../src/components/maps/MapGeoJSON' ;
import MapMarker          from '../../../src/components/maps/MapMarker' ;
import MapMeasure         from '../../../src/components/maps/MapMeasure' ;
import MapUndo            from '../../../src/components/maps/MapUndo' ;

import { findElement , runHook } from '../../support/hook' ;

/** A map where one degree is a hundred pixels. */
const makeMap = () =>
{
    const canvas = { style : { cursor : 'grab' } } ;

    let zooms = true ;
    let clicks = [] ;

    return {
        canvas ,
        click ( longitude , latitude )
        {
            for ( const run of clicks )
            {
                run( { lngLat : { lat : latitude , lng : longitude } , point : { x : longitude * 100 , y : latitude * 100 } } ) ;
            }
        } ,
        doubleClickZoom : { disable : () => { zooms = false ; } , enable : () => { zooms = true ; } , isEnabled : () => zooms } ,
        getCanvas       : () => canvas ,
        off             : ( _ , run ) => { clicks = clicks.filter( known => known !== run ) ; } ,
        on              : ( _ , run ) => { clicks = [ ...clicks , run ] ; } ,
        project         : ( [ longitude , latitude ] ) => ( { x : longitude * 100 , y : latitude * 100 } ) ,
    } ;
} ;

const mount = props =>
{
    const map  = makeMap() ;
    const told = [] ;
    const view = runHook( () => MapMeasure( { onChange : next => told.push( next ) , ...props } ) , new Map( [ [ MapInstanceContext , map ] ] ) ) ;

    const find   = match => findElement( view.current , match ) ;
    const button = title => find( node => node.type === Button && node.props.title === title ) ;

    return {
        button ,
        choice : () => find( node => node.type === SegmentedControl ) ,
        line   : () => find( node => node.type === MapGeoJSON )?.props ,
        live   : () => [ find( node => node.props[ 'aria-live' ] ) ].flatMap( node => node?.props.children ).filter( Boolean ).map( node => node.props.children ) ,
        map ,
        marker : rank => find( node => node.type === MapMarker && node.props.children === rank ) ,
        press  : title => button( title ).props.onClick() ,
        steps  : () => find( node => node.type === MapUndo )?.props ,
        told ,
        unmount : view.unmount ,
    } ;
} ;

describe( 'MapMeasure' , () =>
{
    test( 'listens to the map while it is open only, and leaves it as it was' , () =>
    {
        const ruler = mount() ;

        ruler.map.click( 1 , 1 ) ;
        expect( ruler.told ).toEqual( [] ) ;

        ruler.press( 'Measure' ) ;
        expect( ruler.map.canvas.style.cursor ).toBe( 'crosshair' ) ;
        expect( ruler.map.doubleClickZoom.isEnabled() ).toBe( false ) ;
        expect( ruler.live() ).toEqual( [ 'Click the map to add a point' ] ) ;

        ruler.map.click( 1 , 1 ) ;
        ruler.press( 'Stop measuring' ) ;
        expect( ruler.told.at( -1 ).points ).toEqual( [] ) ;
        expect( ruler.map.canvas.style.cursor ).toBe( 'grab' ) ;
        expect( ruler.map.doubleClickZoom.isEnabled() ).toBe( true ) ;
    } ) ;

    test( 'adds a point at each click, and measures' , () =>
    {
        const ruler = mount( { defaultActive : true } ) ;

        ruler.map.click( 0 , 0 ) ;
        expect( ruler.live() ).toEqual( [ 'Click a second point' ] ) ;

        ruler.map.click( 1 , 0 ) ;
        expect( ruler.live() ).toEqual( [ '111 km' , 'As the crow flies' ] ) ;
        expect( ruler.line() ).toMatchObject( { dashed : true , data : { geometry : { type : 'LineString' } } } ) ;

        // A click on a point already there, as the second one of a double click.
        ruler.map.click( 1.05 , 0 ) ;
        expect( ruler.told ).toHaveLength( 2 ) ;
        expect( ruler.told[ 1 ].distance ).toBeCloseTo( 111_319 , 0 ) ;
    } ) ;

    test( 'moves, takes back and clears the points' , () =>
    {
        const ruler = mount( { defaultActive : true , defaultValue : [ { latitude : 0 , longitude : 0 } , { latitude : 0 , longitude : 1 } ] } ) ;

        ruler.marker( 2 ).props.onDrag( { lngLat : { lat : 0 , lng : 2 } } ) ;
        expect( ruler.live()[ 0 ] ).toBe( '223 km' ) ;
        expect( ruler.told ).toHaveLength( 0 ) ;

        ruler.marker( 2 ).props.onDragEnd( { lngLat : { lat : 0 , lng : 3 } } ) ;
        expect( ruler.told.at( -1 ).points[ 1 ] ).toEqual( { latitude : 0 , longitude : 3 } ) ;

        ruler.press( 'Remove the points' ) ;
        expect( ruler.told.at( -1 ).points ).toEqual( [] ) ;
        expect( ruler.button( 'Remove the points' ).props.disabled ).toBe( true ) ;

        // The points come back, then the one that was dragged goes where it was, in one step.
        ruler.steps().onUndo() ;
        expect( ruler.told.at( -1 ).points[ 1 ] ).toEqual( { latitude : 0 , longitude : 3 } ) ;

        ruler.steps().onUndo() ;
        expect( ruler.told.at( -1 ).points[ 1 ] ).toEqual( { latitude : 0 , longitude : 1 } ) ;
        expect( ruler.live()[ 0 ] ).toBe( '111 km' ) ;
        expect( ruler.steps() ).toMatchObject( { canRedo : true , canUndo : false } ) ;

        ruler.steps().onRedo() ;
        expect( ruler.told.at( -1 ).points[ 1 ] ).toEqual( { latitude : 0 , longitude : 3 } ) ;

        // Another way was taken : what was undone is gone.
        ruler.map.click( 5 , 5 ) ;
        expect( ruler.steps() ).toMatchObject( { canRedo : false , canUndo : true } ) ;

        ruler.press( 'Stop measuring' ) ;
        ruler.press( 'Measure' ) ;
        expect( ruler.steps() ).toMatchObject( { canRedo : false , canUndo : false } ) ;
    } ) ;

    test( 'an area closes itself from three points, and gives no figure when its sides cross' , () =>
    {
        const ruler = mount( { defaultActive : true } ) ;

        ruler.choice().props.onChange( 'area' ) ;
        ruler.map.click( 0 , 0 ) ;
        ruler.map.click( 1 , 0 ) ;
        expect( ruler.live() ).toEqual( [ 'Three points at least' ] ) ;

        ruler.map.click( 1 , 1 ) ;
        expect( ruler.live()[ 0 ] ).toMatch( /km²$/ ) ;
        expect( ruler.live()[ 1 ] ).toMatch( /^Perimeter 379 km$/ ) ;
        expect( ruler.told.at( -1 ).perimeter ).toBeGreaterThan( 378_000 ) ;
        expect( ruler.line() ).toMatchObject( { dashed : false , data : { geometry : { type : 'Polygon' } } } ) ;

        ruler.map.click( 0.5 , -1 ) ;
        expect( ruler.live() ).toEqual( [ 'The sides cross: move a point' ] ) ;
        expect( ruler.told.at( -1 ) ).toMatchObject( { area : null , mode : 'area' } ) ;
    } ) ;

    test( 'with one mode, there is nothing to choose' , () =>
    {
        const ruler = mount( { defaultActive : true , modes : [ 'area' ] } ) ;

        expect( ruler.choice() ).toBeNull() ;
        ruler.map.click( 0 , 0 ) ;
        expect( ruler.told[ 0 ].mode ).toBe( 'area' ) ;
    } ) ;
} ) ;
