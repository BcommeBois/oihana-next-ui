import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import InputDateTimeRangePicker from '../../../src/components/inputs/InputDateTimeRangePicker' ;
import RangePanel               from '../../../src/components/inputs/datetimerange/RangePanel' ;

import LangContext from '../../../src/contexts/lang/context' ;
import TimeColumns from '../../../src/components/times/TimeColumns' ;

import { findElement , runHook } from '../../support/hook' ;
import { withLocale } from '../../support/locale' ;

const at = ( day , hour , minute = 0 ) => new Date( 2026 , 11 , day , hour , minute ) ;

const LABELS = { duration : 'Duration' , end : 'End' , name : 'Slot' , start : 'Start' } ;

const field = props => renderToStaticMarkup( <InputDateTimeRangePicker { ...props } /> ) ;

const panel = props => renderToStaticMarkup( withLocale( {} , <RangePanel labels={ LABELS } onPick={ () => {} } onTab={ () => {} } tab="start" { ...props } /> ) ) ;

/** What a reader sees, the no-break spaces as plain ones. */
const text = markup => markup.replace( /<[^>]+>/g , ' ' ).replace( /[\u00a0\u202f\s]+/g , ' ' ) ;

describe( 'InputDateTimeRangePicker' , () =>
{
    test( 'each field has a button that says what it opens' , () =>
    {
        const markup = field( { value : { start : at( 28 , 14 ) , end : at( 28 , 15 ) } } ) ;

        expect( markup ).toContain( 'aria-label="Choose the start"' ) ;
        expect( markup ).toContain( 'aria-label="Choose the end"' ) ;
        expect( markup.match( /aria-expanded="false"/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'read only, there is nothing to open' , () =>
    {
        expect( field( { readOnly : true } ) ).not.toContain( 'Choose the start' ) ;
    } ) ;

    test( 'a blocked day is an error with `strict` only, under the end that holds it' , () =>
    {
        const props = { disabledDates : at( 29 , 0 ) , value : { start : at( 28 , 14 ) , end : at( 29 , 15 ) } } ;

        expect( field( props ) ).not.toContain( 'This date is not available' ) ;
        expect( field( { ...props , strict : true } ).match( /This date is not available/g ) ).toHaveLength( 1 ) ;
        expect( field( { ...props , disabledLabel : 'Closed' , strict : true } ) ).toContain( 'Closed' ) ;
    } ) ;
} ) ;

describe( 'RangePanel' , () =>
{
    test( 'the two tabs, the day written once when it is the same, and the length' , () =>
    {
        const same = text( panel( { draft : { start : at( 28 , 14 ) , end : at( 28 , 15 , 30 ) } } ) ) ;

        expect( same ).toContain( 'Start Mon 28 Dec · 14:00 End 15:30' ) ;
        expect( same ).toContain( 'Duration : 1 hr 30 min' ) ;

        expect( text( panel( { draft : { start : at( 28 , 14 ) , end : at( 30 , 14 ) } } ) ) ).toContain( 'End Wed 30 Dec · 14:00' ) ;
    } ) ;

    test( 'no end yet, a 12-hour time, an error in the place of the length' , () =>
    {
        const alone = text( panel( { ampm : true , draft : { start : at( 28 , 14 ) , end : null } } ) ) ;

        expect( alone ).toContain( 'Mon 28 Dec · 02:00 PM End —' ) ;
        expect( alone ).not.toContain( 'Duration' ) ;

        expect( text( panel( { draft : { start : at( 28 , 14 ) , end : at( 28 , 14 ) } , error : 'Too short' } ) ) ).toContain( 'Too short' ) ;
    } ) ;

    test( '« Now » belongs to the start' , () =>
    {
        const draft = { start : at( 28 , 14 ) , end : at( 28 , 15 ) } ;

        expect( text( panel( { draft } ) ) ).toContain( 'Now' ) ;
        expect( text( panel( { draft , tab : 'end' } ) ) ).not.toContain( 'Now' ) ;
    } ) ;

    test( '« Now » is today, at this minute, and off when that cannot be chosen' , () =>
    {
        const draft   = { start : at( 28 , 14 ) , end : at( 28 , 15 ) } ;
        const picked  = [] ;
        const columns = props => findElement
        (
            runHook
            (
                () => RangePanel( { draft , labels : LABELS , onPick : change => picked.push( change( draft.start ) ) , tab : 'start' , ...props } ) ,
                new Map( [ [ LangContext , { lang : 'en' } ] ] )
            )
            .current ,
            ( { type } ) => type === TimeColumns
        )
        .props ;

        const now = new Date( 2026 , 11 , 23 , 22 , 41 , 37 , 512 ) ;

        columns().onNow( now ) ;
        columns( { useSeconds : true } ).onNow( now ) ;
        expect( picked ).toEqual( [ at( 23 , 22 , 41 ) , new Date( 2026 , 11 , 23 , 22 , 41 , 37 ) ] ) ;

        expect( columns().isNowDisabled( now ) ).toBe( false ) ;
        expect( columns( { min : at( 23 , 9 ) , max : at( 28 , 18 ) } ).isNowDisabled( now ) ).toBe( false ) ;
        expect( columns( { max : at( 23 , 18 ) } ).isNowDisabled( now ) ).toBe( true ) ;
        expect( columns( { min : at( 28 , 9 ) } ).isNowDisabled( now ) ).toBe( true ) ;
        expect( columns( { isBlocked : () => true } ).isNowDisabled( now ) ).toBe( true ) ;
    } ) ;

    test( 'the hours are bounded on the day of the bound only' , () =>
    {
        const blocked = day => ( panel( { draft : { start : at( day , 14 ) , end : at( day , 15 ) } , min : at( 28 , 9 ) } ).match( /<button[^>]*disabled=""[^>]*>0[0-8]<\/button>/g ) ?? [] ).length ;

        expect( blocked( 28 ) ).toBeGreaterThanOrEqual( 9 ) ;
        expect( blocked( 29 ) ).toBe( 0 ) ;
    } ) ;
} ) ;
