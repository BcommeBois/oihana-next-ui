import '../support/react' ;

import 'dayjs/locale/fr' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import dayjs from '../../src/helpers/date/configureDayjs' ;

import { getWeekdayLabels } from '../../src/helpers/date/getMonthMatrix' ;
import { getViewWindow }    from '../../src/helpers/schedule/getViewWindow' ;

import LangContext  from '../../src/contexts/lang/context' ;
import useScheduler from '../../src/hooks/useScheduler' ;

import { runHook } from '../support/hook' ;

const DATE = new Date( 2026 , 11 , 15 ) ;

/** The width of the screen, for the media queries. */
let width = 390 ;

const { window : page } = globalThis ;

beforeAll( () =>
{
    globalThis.window = { matchMedia : query => ( { addEventListener : () => {} , matches : width >= Number.parseFloat( query.match( /[\d.]+/ )[ 0 ] ) , removeEventListener : () => {} } ) } ;
} ) ;

afterAll( () =>
{
    if ( page === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = page ;
    }
} ) ;

const SUNDAY = 0 ;
const MONDAY = 1 ;

const dayOf = window => dayjs( window.start ).day() ;

// dayjs has one language for the whole page : it may still be the one of before.
describe.each( [ 'en' , 'fr' ] )( 'the first day of a week, with dayjs in "%s"' , global =>
{
    let kept ;

    beforeAll( () => { kept = dayjs.locale() ; dayjs.locale( global ) ; } ) ;
    afterAll( () => { dayjs.locale( kept ) ; } ) ;

    test.each( [ 'month' , 'week' , 'timeline' ] )( 'the %s starts with the one of the language it is given' , view =>
    {
        expect( dayOf( getViewWindow( view , DATE , { lang : 'fr' , timelineDays : 7 } ) ) ).toBe( MONDAY ) ;
        expect( dayOf( getViewWindow( view , DATE , { lang : 'en' , timelineDays : 7 } ) ) ).toBe( SUNDAY ) ;
        expect( dayOf( getViewWindow( view , DATE , { lang : 'fr' , timelineDays : 7 , weekStartsOn : 'wed' } ) ) ).toBe( 3 ) ;
    } ) ;

    test( 'without a language, it is the one of dayjs' , () =>
        expect( dayOf( getViewWindow( 'week' , DATE ) ) ).toBe( global === 'fr' ? MONDAY : SUNDAY ) ) ;

    test.each( [ [ 'en' , SUNDAY , 'Su' ] , [ 'fr' , MONDAY , 'lu' ] ] )( 'useScheduler in "%s" : the first column is under its own name' , ( lang , day , name ) =>
    {
        const { current } = runHook( () => useScheduler( { date : DATE , view : 'month' } ) , new Map( [ [ LangContext , { lang } ] ] ) ) ;

        expect( dayOf( current.window ) ).toBe( day ) ;
        expect( getWeekdayLabels( lang )[ 0 ] ).toBe( name ) ;
    } ) ;
} ) ;

describe( 'useScheduler when the language changes' , () =>
{
    test( 'the window follows' , () =>
    {
        const contexts = new Map( [ [ LangContext , { lang : 'en' } ] ] ) ;

        const page = runHook( () => useScheduler( { defaultDate : DATE , defaultView : 'month' } ) , contexts ) ;

        expect( dayOf( page.current.window ) ).toBe( SUNDAY ) ;

        contexts.set( LangContext , { lang : 'fr' } ) ;
        page.current.setDate( new Date( DATE ) ) ;

        expect( dayOf( page.current.window ) ).toBe( MONDAY ) ;
    } ) ;
} ) ;

describe( 'the view useScheduler starts with' , () =>
{
    const viewOf = props => runHook( () => useScheduler( { date : DATE , ...props } ) , new Map( [ [ LangContext , { lang : 'en' } ] ] ) ).current.view ;

    test( 'the one it is given' , () => expect( viewOf( { defaultView : 'week' } ) ).toBe( 'week' ) ) ;

    test( 'by width, the one of the screen' , () =>
    {
        const defaultView = { md : 'week' , xs : 'month' } ;

        expect( viewOf( { defaultView } ) ).toBe( 'month' ) ;

        width = 1280 ;
        expect( viewOf( { defaultView } ) ).toBe( 'week' ) ;
        width = 390 ;
    } ) ;

    test( 'by width, until a view is chosen' , () =>
    {
        width = 1280 ;

        const screen = runHook( () => useScheduler( { date : DATE , defaultView : { md : 'week' , xs : 'month' } } ) , new Map( [ [ LangContext , { lang : 'en' } ] ] ) ) ;

        screen.current.setView( 'day' ) ;
        expect( screen.current.view ).toBe( 'day' ) ;
        width = 390 ;
    } ) ;

    test( 'the agenda when the width has none' , () => expect( viewOf( { defaultView : { md : 'week' } } ) ).toBe( 'agenda' ) ) ;

    test( 'a controlled view wins' , () => expect( viewOf( { defaultView : { xs : 'month' } , view : 'day' } ) ).toBe( 'day' ) ) ;
} ) ;
