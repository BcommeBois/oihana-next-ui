import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import SchedulerTimeGrid from '../../src/components/scheduler/SchedulerTimeGrid' ;

import { normalizeEvent } from '../../src/helpers/schedule/normalizeEvent' ;

import { withLocale } from '../support/locale' ;

const start = new Date( 2026 , 7 , 10 ).getTime() ;
const week  = { start , end : new Date( 2026 , 7 , 17 ).getTime() } ;

const events = [ normalizeEvent( { allDay : true , end : new Date( 2026 , 7 , 11 ) , id : 'a' , start : new Date( 2026 , 7 , 10 ) , title : 'Exhibition' } ) ] ;

const render = () => renderToStaticMarkup( withLocale( {} , <SchedulerTimeGrid events={ events } window={ week } /> ) ) ;

describe( 'SchedulerTimeGrid, when the days scroll sideways' , () =>
{
    test( 'the day names and the all-day band each have a strip that can follow' , () => expect( render().match( /min-w-0 flex-1 overflow-hidden/g ) ).toHaveLength( 2 ) ) ;

    test( 'the band is as wide as the days' , () => expect( render() ).toContain( 'min-width:42rem' ) ) ;

    test( 'the hours stay at the edge' , () => expect( render() ).toContain( 'sticky start-0' ) ) ;
} ) ;
