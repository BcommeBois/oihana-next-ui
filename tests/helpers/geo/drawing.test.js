import { describe , expect , test } from 'bun:test' ;

import {
    TerraDraw ,
    TerraDrawCircleMode ,
    TerraDrawModeUndoRedo ,
    TerraDrawPolygonMode ,
    TerraDrawRectangleMode ,
    TerraDrawSelectMode ,
    TerraDrawSessionUndoRedo ,
} from 'terra-draw' ;

import '../../support/react' ;

import { EDITING , replay }                from '../../../src/components/maps/MapDraw' ;
import { readAreas }                       from '../../../src/components/maps/MapDrawAreas' ;
import { fromDrawFeature , toDrawFeature } from '../../../src/helpers/geo/fromDrawing' ;
import measureShape                        from '../../../src/helpers/geo/measureShape' ;
import toCirclePolygon                     from '../../../src/helpers/geo/toCirclePolygon' ;

/** Pixels of a degree : a Mercator map would do no more for what is tested here. */
const SCALE = 2000 ;

/** The real drawing engine, on a map made of numbers. */
const makeDraw = shape =>
{
    let hands ;

    const adapter =
    {
        clear                  : () => {} ,
        getCoordinatePrecision : () => 9 ,
        getLngLatFromEvent     : () => null ,
        getMapEventElement     : () => ( {} ) ,
        project                : ( longitude , latitude ) => ( { x : longitude * SCALE , y : -latitude * SCALE } ) ,
        register               : callbacks => { hands = callbacks ; callbacks.onReady?.() ; } ,
        render                 : () => {} ,
        setCursor              : () => {} ,
        setDoubleClickToZoom   : () => {} ,
        unproject              : ( x , y ) => ( { lat : -y / SCALE , lng : x / SCALE } ) ,
        unregister             : () => {} ,
    } ;

    const draw = new TerraDraw(
    {
        adapter ,
        modes : [ new TerraDrawPolygonMode() , new TerraDrawRectangleMode() , new TerraDrawCircleMode() , new TerraDrawSelectMode( { flags : EDITING } ) ] ,
        undoRedo : { modeLevel : new TerraDrawModeUndoRedo() , sessionLevel : new TerraDrawSessionUndoRedo() } ,
    } ) ;

    draw.start() ;
    draw.setMode( 'select' ) ;

    const [ { id , valid } ] = draw.addFeatures( [ toDrawFeature( shape , { circleToPolygon : toCirclePolygon } ) ] ) ;

    expect( valid ).toBe( true ) ;
    draw.clearUndoRedoHistory() ;
    draw.selectFeature( id ) ;

    const at = ( [ lng , lat ] ) => ( { button : 'left' , containerX : lng * SCALE , containerY : -lat * SCALE , heldKeys : [] , isContextMenu : false , lat , lng } ) ;

    return {
        click    : point => { hands.onMouseMove( at( point ) ) ; hands.onClick( at( point ) ) ; } ,
        draw ,
        drag ( from , to )
        {
            hands.onDragStart( at( from ) , () => {} ) ;
            hands.onDrag( at( from.map( ( value , axis ) => ( value + to[ axis ] ) / 2 ) ) , () => {} ) ;
            hands.onDrag( at( to ) , () => {} ) ;
            hands.onDragEnd( at( to ) , () => {} ) ;
        } ,
        read     : () => fromDrawFeature( draw.getSnapshotFeature( id ) ) ,
        ring     : () => draw.getSnapshotFeature( id ).geometry.coordinates[ 0 ] ,
        snapshot : () => draw.getSnapshot() ,
    } ;
} ;

describe( 'a shape edited on the map' , () =>
{
    test( 'a circle nobody touched keeps its very figure' , () =>
    {
        expect( makeDraw( { circle : '48.7489 2.3606 4000' } ).read().circle ).toMatch( / 4000$/ ) ;
    } ) ;

    test( 'a shape written with many decimals is not refused' , () =>
    {
        expect( makeDraw( { polygon : '48.12345678901 2.1 48.2 2.12345678901 48.1 2.3' } ).read().polygon ).toStartWith( '48.123456789 2.1 ' ) ;
    } ) ;

    test( 'a circle pulled by a handle grows, stays round, and is saved with its new radius' , () =>
    {
        const draw = makeDraw( { circle : '48 2 4000' } ) ;
        const [ east , north ] = draw.ring()[ 0 ] ;

        draw.drag( [ east , north ] , [ 2 + 2 * ( east - 2 ) , north ] ) ;

        const [ latitude , longitude , radius ] = draw.read().circle.split( ' ' ).map( Number ) ;

        expect( latitude ).toBeCloseTo( 48 , 2 ) ;
        expect( longitude ).toBeCloseTo( 2 , 2 ) ;
        expect( Math.abs( radius / 8000 - 1 ) ).toBeLessThan( 0.02 ) ;
    } ) ;

    test( 'a rectangle pulled by a corner stays a rectangle, the one that is saved' , () =>
    {
        const draw = makeDraw( { box : '48 2 48.1 2.2' } ) ;

        draw.drag( [ 2.2 , 48.1 ] , [ 2.4 , 48.2 ] ) ;

        const [ south , west , north , east ] = draw.read().box.split( ' ' ).map( Number ) ;

        // The engine follows the pointer closely, not exactly.
        expect( south ).toBeCloseTo( 48 , 6 ) ;
        expect( west ).toBeCloseTo( 2 , 6 ) ;
        expect( north ).toBeGreaterThan( 48.15 ) ;
        expect( east ).toBeGreaterThan( 2.3 ) ;
        expect( new Set( draw.ring().map( ( [ longitude ] ) => longitude.toFixed( 4 ) ) ).size ).toBe( 2 ) ;
    } ) ;

    test( 'the area is the one of what is saved, in the middle of the shape' , () =>
    {
        const draw = makeDraw( { box : '48 2 48.1 2.2' } ) ;
        const areas = readAreas( draw.snapshot() ) ;

        expect( areas ).toHaveLength( 1 ) ;
        expect( areas[ 0 ].area ).toBe( measureShape( draw.read() ) ) ;
        expect( areas[ 0 ].latitude ).toBeCloseTo( 48.05 , 6 ) ;
        expect( areas[ 0 ].longitude ).toBeCloseTo( 2.1 , 6 ) ;
    } ) ;

    test( 'a polygon whose sides cross has no area to show' , () =>
    {
        const eight = { geometry : { coordinates : [ [ [ 0 , 0 ] , [ 1 , 1 ] , [ 1 , 0 ] , [ 0 , 1.5 ] , [ 0 , 0 ] ] ] , type : 'Polygon' } , id : 'a' , properties : { mode : 'polygon' } , type : 'Feature' } ;

        expect( readAreas( [ eight ] ) ).toEqual( [] ) ;
        expect( readAreas( [ { geometry : { coordinates : [ 0 , 0 ] , type : 'Point' } , id : 'b' , properties : { mode : 'polygon' } , type : 'Feature' } ] ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'a step taken back on the map' , () =>
{
    const shapes = ( { snapshot } ) => snapshot().map( fromDrawFeature ).filter( Boolean ) ;

    test( 'the shapes it started from stay' , () =>
    {
        expect( makeDraw( { box : '48 2 48.4 2.4' } ).draw.canUndo() ).toBe( false ) ;
    } ) ;

    test( 'a shape resized goes back, then forth, and can be resized again' , () =>
    {
        const { drag , draw , read , snapshot } = makeDraw( { box : '48 2 48.4 2.4' } ) ;

        drag( [ 2.4 , 48.4 ] , [ 2.6 , 48.6 ] ) ;
        const { box } = read() ;
        expect( box ).not.toBe( '48 2 48.4 2.4' ) ;

        replay( draw , 'undo' ) ;
        expect( read().box ).toBe( '48 2 48.4 2.4' ) ;
        expect( draw.canUndo() ).toBe( false ) ;

        replay( draw , 'redo' ) ;
        expect( read().box ).toBe( box ) ;
        expect( draw.canRedo() ).toBe( false ) ;

        // Its handles are there again.
        expect( snapshot().filter( ( { geometry } ) => geometry.type === 'Point' ) ).toHaveLength( 4 ) ;

        replay( draw , 'undo' ) ;
        expect( read().box ).toBe( '48 2 48.4 2.4' ) ;
    } ) ;

    test( 'a corner, then the whole shape' , () =>
    {
        const bench = makeDraw( { box : '48 2 48.4 2.4' } ) ;

        bench.draw.setMode( 'polygon' ) ;
        bench.click( [ 3 , 45 ] ) ;
        bench.click( [ 3.5 , 45 ] ) ;
        bench.click( [ 3.5 , 45.5 ] ) ;
        replay( bench.draw , 'undo' ) ;
        bench.click( [ 3.5 , 45.7 ] ) ;
        bench.click( [ 3 , 45.7 ] ) ;
        bench.click( [ 3 , 45.7 ] ) ;
        expect( shapes( bench ) ).toHaveLength( 2 ) ;
        expect( shapes( bench )[ 1 ].polygon ).not.toContain( '45.5' ) ;

        replay( bench.draw , 'undo' ) ;
        expect( shapes( bench ) ).toHaveLength( 1 ) ;

        replay( bench.draw , 'redo' ) ;
        expect( shapes( bench ) ).toHaveLength( 2 ) ;
    } ) ;
} ) ;
