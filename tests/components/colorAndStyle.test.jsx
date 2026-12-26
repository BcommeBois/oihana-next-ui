import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Scheduler      from '../../src/components/scheduler/Scheduler' ;
import SchedulerEvent from '../../src/components/scheduler/SchedulerEvent' ;
import Sparkline      from '../../src/components/metrics/Sparkline' ;
import TrackerBlock   from '../../src/components/metrics/TrackerBlock' ;

import LangContext    from '../../src/contexts/lang/context' ;
import LocaleProvider from '../../src/contexts/locale/provider' ;

const COLOR = '#0EA5E9' ;
const RULE  = `border-inline-start-color:${ COLOR }` ;

const DAY   = new Date( '2026-08-13T00:00:00' ) ;
const EVENT = { allDay : true , color : COLOR , end : '2026-08-15T00:00:00' , id : 'a' , start : '2026-08-13T00:00:00' , title : 'Fair' } ;

const lang = { lang : 'en' , languages : [ 'en' ] , setLang : () => {} } ;

const render = node => renderToStaticMarkup( <LangContext value={ lang }><LocaleProvider defaultLang="en">{ node }</LocaleProvider></LangContext> ) ;

const stylesOf = html => [ ...html.matchAll( /style="([^"]*)"/g ) ].map( match => match[ 1 ] ) ;

describe( 'a free colour and a received style' , () =>
{
    test( 'SchedulerEvent keeps both, as a text and as a button' , () =>
    {
        const event = { ...EVENT , end : Date.parse( EVENT.end ) , start : Date.parse( EVENT.start ) } ;

        for ( const onSelect of [ undefined , () => {} ] )
        {
            const [ style ] = stylesOf( render( <SchedulerEvent event={ event } onSelect={ onSelect } style={ { gridRow : 2 } } /> ) ) ;

            expect( style ).toContain( 'background-color:' ) ;
            expect( style ).toContain( RULE ) ;
            expect( style ).toContain( 'grid-row:2' ) ;
        }
    } ) ;

    test( 'the received style wins on the same property' , () =>
    {
        expect( stylesOf( render( <TrackerBlock status={ COLOR } style={ { backgroundColor : 'red' } } /> ) ) ).toEqual( [ 'background-color:red' ] ) ;
    } ) ;

    test( 'an event has its colour in the month, and in the all-day band' , () =>
    {
        for ( const view of [ 'month' , 'week' , 'day' ] )
        {
            const placed = stylesOf( render( <Scheduler defaultDate={ DAY } defaultView={ view } events={ [ EVENT ] } /> ) ).filter( style => style.includes( RULE ) ) ;

            expect( placed.length ).toBeGreaterThan( 0 ) ;
            expect( placed.every( style => style.includes( 'grid-column:' ) ) ).toBe( true ) ;
        }
    } ) ;

    test( 'Sparkline and TrackerBlock keep both' , () =>
    {
        const style = { opacity : 0.5 } ;

        for ( const props of [ {} , { ariaLabel : 'Visits' } ] )
        {
            expect( render( <Sparkline color={ COLOR } data={ [ 1 , 3 , 2 ] } style={ style } { ...props } /> ) ).toContain( `style="color:${ COLOR };opacity:0.5"` ) ;
        }

        for ( const props of [ {} , { tooltip : 'Up' } ] )
        {
            expect( render( <TrackerBlock status={ COLOR } style={ style } { ...props } /> ) ).toContain( `style="background-color:${ COLOR };opacity:0.5"` ) ;
        }
    } ) ;
} ) ;
