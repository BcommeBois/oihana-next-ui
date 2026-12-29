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

// In a process of its own : the time zone of this one is read once.
test( 'a week starts at midnight, after a day that has none' , () =>
{
    const { stdout } = Bun.spawnSync
    ( {
        cmd : [ process.execPath , '-e' , `
            import { getViewWindow } from './src/helpers/schedule/getViewWindow.js' ;
            for ( const weekStartsOn of [ undefined , 'mon' ] )
            {
                console.log( new Date( getViewWindow( 'week' , new Date( 2026 , 3 , 24 ) , { lang : 'en' , weekStartsOn } ).start ).getHours() ) ;
            }
        ` ] ,
        cwd : new URL( '../..' , import.meta.url ).pathname ,
        env : { ...process.env , TZ : 'Africa/Cairo' } ,
    } ) ;

    expect( stdout.toString().trim().split( '\n' ) ).toEqual( [ '0' , '0' ] ) ;
} ) ;
