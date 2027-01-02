import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import DisplayContext from '../../../src/contexts/display/context' ;
import LangContext    from '../../../src/contexts/lang/context' ;
import LocaleContext  from '../../../src/contexts/locale/context' ;

import ChartFrame        from '../../../src/components/charts/ChartFrame' ;
import CellGrid          from '../../../src/components/grids/CellGrid' ;
import MapPopup          from '../../../src/components/maps/MapPopup' ;
import SchedulerMonth    from '../../../src/components/scheduler/SchedulerMonth' ;
import SchedulerTimeGrid from '../../../src/components/scheduler/SchedulerTimeGrid' ;
import SchedulerTimeline from '../../../src/components/scheduler/SchedulerTimeline' ;

import useChartLayout from '../../../src/hooks/useChartLayout' ;

import { Popup } from '../../../src/components/maps/engine' ;

import { buildChartTheme } from '../../../src/themes/charts/theme' ;
import { getChartLayout }  from '../../../src/themes/charts/layout' ;

import { findElement , runHook } from '../../support/hook' ;
import { withLocale }            from '../../support/locale' ;

const MINUTE = 60 * 1000 ;
const HOUR   = 60 * MINUTE ;

// Far from a clock change, and never today.
const DAY = new Date( 2026 , 5 , 10 ).getTime() ;

const at = hour => DAY + hour * HOUR ;

const day = { days : 1 , end : at( 24 ) , start : DAY } ;

const display = scale => ( { levels : [] , scale , text : scale * 100 } ) ;

const draw = ( element , scale ) => renderToStaticMarkup( withLocale( {} , scale === undefined ? element : <DisplayContext value={ display( scale ) }>{ element }</DisplayContext> ) ) ;

const langs = { lang : 'en' , languages : [ 'en' ] , setLang : () => {} } ;

/** The tree a component returns, at a size. */
const tree = ( Component , props , scale ) => runHook( () => Component( props ) , new Map( [ [ DisplayContext , display( scale ) ] , [ LangContext , langs ] , [ LocaleContext , { getLocale : ( _path , value ) => value } ] ] ) ).current ;

const booking = { end : at( 10 ) , id : 'a' , resourceId : 'r' , start : at( 9 ) , title : 'Visit' } ;

const grid     = <SchedulerTimeGrid events={ [ booking ] } height={ 400 } window={ day } /> ;
const timeline = <SchedulerTimeline events={ [ booking ] } resources={ [ { id : 'r' , name : 'Room' } ] } window={ day } /> ;
const month    = <SchedulerMonth date={ DAY } events={ [ { ...booking , allDay : true } ] } window={ { days : 7 , end : DAY + 7 * 24 * HOUR , start : DAY } } /> ;
const cells    = <CellGrid cells={ [ { badge : 4 , col : 1 , id : 'b' , row : 0 } ] } cols={ 2 } rows={ 1 } zones={ [ { col : 0 , id : 'z' , label : 'Zone' , row : 0 , span : { cols : 2 } } ] } /> ;
const chart    = <ChartFrame ariaLabel="Sales" data={ [ 1 ] } height={ 400 }>chart</ChartFrame> ;

const host = { cancelAnimationFrame : globalThis.cancelAnimationFrame , document : globalThis.document , requestAnimationFrame : globalThis.requestAnimationFrame , window : globalThis.window } ;

afterEach( () => Object.assign( globalThis , host ) ) ;

describe( 'at 100 % , nothing changes' , () =>
{
    test.each( [ [ 'the hours' , grid ] , [ 'the timeline' , timeline ] , [ 'the month' , month ] , [ 'the cells' , cells ] , [ 'a chart' , chart ] ] )( '%s' , ( _name , element ) =>
    {
        expect( draw( element , 1 ) ).toBe( draw( element ) ) ;
    } ) ;
} ) ;

describe( 'the scheduler' , () =>
{
    test( 'an hour is as tall as its texts ask' , () =>
    {
        expect( draw( grid ) ).toContain( 'height:400px' ) ;
        expect( draw( grid ) ).toContain( `top:${ 9 * 48 }px` ) ;

        expect( draw( grid , 2 ) ).toContain( 'height:800px' ) ;
        expect( draw( grid , 2 ) ).toContain( `height:${ 24 * 96 }px` ) ;
        expect( draw( grid , 2 ) ).toContain( `top:${ 9 * 96 }px` ) ;
    } ) ;

    test( 'a height that is not in pixels is left alone' , () =>
    {
        expect( draw( <SchedulerTimeGrid events={ [] } height="50vh" window={ day } /> , 2 ) ).toContain( 'height:50vh' ) ;
    } ) ;

    test( 'a card prints on one line or two at the same length of time' , () =>
    {
        const short = { ...booking , end : at( 9.5 ) } ;

        const stacked = ( event , scale ) => draw( <SchedulerTimeGrid events={ [ event ] } window={ day } /> , scale ).includes( 'leading-[1.25]' ) ;

        for ( const scale of [ 1 , 1.5 , 2 ] )
        {
            expect( stacked( booking , scale ) ).toBe( true ) ;
            expect( stacked( short , scale ) ).toBe( false ) ;
        }
    } ) ;

    test( 'a click lands on the hour that is drawn there' , () =>
    {
        for ( const scale of [ 1 , 1.5 , 2 ] )
        {
            const made = [] ;

            const view = tree( SchedulerTimeGrid , { creatable : true , events : [] , onEventCreate : range => made.push( range.start ) , window : day } , scale ) ;

            const column = findElement( view , node => node.props.role === 'group' ) ;
            const axis   = findElement( view , node => node.props.ref && node.props.style?.height === 24 * 48 * scale ) ;

            axis.props.ref.current = { getBoundingClientRect : () => ( { left : 0 , top : 0 } ) } ;

            column.props.onClick( { clientY : 9 * 48 * scale + 1 , currentTarget : axis , target : axis } ) ;

            expect( made ).toEqual( [ at( 9 ) ] ) ;
        }
    } ) ;

    test( 'an event that is dragged lands on the hour that is drawn there' , async () =>
    {
        for ( const scale of [ 1 , 1.5 , 2 ] )
        {
            const listeners = new Map() ;

            Object.assign( globalThis ,
            {
                cancelAnimationFrame  : () => {} ,
                document              : { body : { style : {} } } ,
                requestAnimationFrame : () => 0 ,
                window                : { addEventListener : ( name , run ) => listeners.set( name , run ) , removeEventListener : () => {} } ,
            } ) ;

            const moves = [] ;

            const view = tree( SchedulerTimeGrid , { events : [ booking ] , movable : true , onEventMove : ( _event , to ) => moves.push( to ) , window : day } , scale ) ;

            const axis  = findElement( view , node => node.props.ref && node.props.style?.height === 24 * 48 * scale ) ;
            const block = findElement( axis , node => node.props.onPointerDown && node.props.role !== 'group' ) ;

            axis.props.ref.current = { getBoundingClientRect : () => ( { left : 0 , top : 0 } ) } ;

            // Taken a little under its top, and left where eleven o'clock is drawn.
            const pointer = hour => ( { button : 0 , clientX : 10 , clientY : hour * 48 * scale + 5 , pointerId : 1 , pointerType : 'mouse' , preventDefault : () => {} , stopPropagation : () => {} } ) ;

            block.props.onPointerDown( pointer( 9 ) ) ;
            listeners.get( 'pointermove' )( pointer( 11 ) ) ;
            listeners.get( 'pointerup' )( pointer( 11 ) ) ;

            expect( moves.map( ( { end , start } ) => [ start , end ] ) ).toEqual( [ [ at( 11 ) , at( 12 ) ] ] ) ;

            // The gesture takes its last listener away a moment later, from the page of this test.
            await new Promise( done => setTimeout( done , 5 ) ) ;
        }
    } ) ;

    test( 'the timeline grows along both ways' , () =>
    {
        expect( draw( timeline ) ).toContain( `width:${ 24 * 60 }px` ) ;
        expect( draw( timeline ) ).toContain( 'height:34px' ) ;

        expect( draw( timeline , 2 ) ).toContain( `width:${ 24 * 120 }px` ) ;
        expect( draw( timeline , 2 ) ).toContain( 'height:68px' ) ;
        expect( draw( timeline , 2 ) ).toContain( `inset-inline-start:${ 9 * 120 }px` ) ;
    } ) ;

    test( 'the month keeps the room of its rails' , () =>
    {
        expect( draw( month ) ).toContain( 'height:22px' ) ;
        expect( draw( month ) ).toContain( 'top:24px' ) ;

        expect( draw( month , 2 ) ).toContain( 'height:44px' ) ;
        expect( draw( month , 2 ) ).toContain( 'top:48px' ) ;
    } ) ;
} ) ;

describe( 'the charts' , () =>
{
    const height = ( props , scale ) => draw( <ChartFrame ariaLabel="Sales" data={ [ 1 ] } { ...props }>chart</ChartFrame> , scale ) ;

    test( 'a height in pixels grows, up to 150 %' , () =>
    {
        expect( height( { height : 400 } , 1.25 ) ).toContain( 'height:500px' ) ;
        expect( height( { height : 400 } , 1.5 ) ).toContain( 'height:600px' ) ;
        expect( height( { height : 400 } , 2 ) ).toContain( 'height:600px' ) ;
    } ) ;

    test( 'a height of its own and a ratio do not' , () =>
    {
        expect( height( { height : '36rem' } , 2 ) ).toContain( 'height:36rem' ) ;
        expect( height( { aspect : '16/9' } , 2 ) ).toContain( 'aspect-ratio:16/9' ) ;
    } ) ;

    test( 'the margins and the titles of the axes follow, those given too' , () =>
    {
        const props = { margin : { left : 120 } , xAxis : { legend : 'country' , tickRotation : -45 , tickValues : 5 } , yAxis : {} } ;

        const layoutAt = scale => runHook( () => useChartLayout( props ) , new Map( [ [ DisplayContext , display( scale ) ] ] ) ).current ;

        const normal = layoutAt( 1 ) ;
        const large  = layoutAt( 2 ) ;

        expect( normal ).toEqual( getChartLayout( props ) ) ;
        expect( large ).toEqual( layoutAt( 1.5 ) ) ;

        expect( large.margin.left ).toBe( 180 ) ;
        expect( large.margin.bottom ).toBe( normal.margin.bottom * 1.5 ) ;
        expect( large.axisBottom.legendOffset ).toBe( normal.axisBottom.legendOffset * 1.5 ) ;

        // A rotation and a count of ticks are not lengths.
        expect( large.axisBottom.tickRotation ).toBe( -45 ) ;
        expect( large.axisBottom.tickValues ).toBe( 5 ) ;
    } ) ;

    test( 'every text of the theme follows, and nothing else' , () =>
    {
        const overrides = { axis : { ticks : { text : { fontSize : 14 } } } } ;

        const normal = buildChartTheme( { overrides } ) ;
        const large  = buildChartTheme( { overrides , textScale : 1.5 } ) ;

        expect( normal.axis.ticks.text.fontSize ).toBe( 14 ) ;
        expect( large.axis.ticks.text.fontSize ).toBe( 21 ) ;
        expect( large.text.fontSize ).toBe( 18 ) ;

        const grow = theme => JSON.parse( JSON.stringify( theme ) , ( key , value ) => ( key === 'fontSize' ? value * 1.5 : value ) ) ;

        expect( large ).toEqual( grow( normal ) ) ;
    } ) ;
} ) ;

test( 'the cells and their bands follow' , () =>
{
    expect( draw( cells ) ).toContain( 'height:44px;left:92px' ) ;
    expect( draw( cells , 2 ) ).toContain( 'height:88px;left:180px' ) ;
} ) ;

test( 'the bubble of a map is as wide as its texts' , () =>
{
    const width = props => findElement( tree( MapPopup , { children : 'A' , latitude : 48 , longitude : 2 , ...props } , 1 ) , node => node.type === Popup ).props.maxWidth ;

    expect( width() ).toBe( '20rem' ) ;
    expect( width( { maxWidth : 240 } ) ).toBe( '15rem' ) ;
    expect( width( { maxWidth : '50vw' } ) ).toBe( '50vw' ) ;
} ) ;
