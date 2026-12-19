import { describe , expect , test } from 'bun:test' ;

import { maskitoParseDate } from '@maskito/kit' ;

import formatDateTimeForMode , { joinDateTime } from '../../../src/helpers/date/formatDateTimeForMode' ;

import Time            from '../../../src/helpers/time/Time' ;
import convertTo24Hour from '../../../src/helpers/time/convertTo24Hour' ;

const CHRISTMAS = new Date( 2026 , 11 , 25 , 14 , 30 , 45 ) ;

/**
 * Reads the text back as `InputDateTimePicker` does : the date part through
 * Maskito, the time part through `Time`.
 */
const readBack = ( text , { mode = 'dd/mm/yyyy' , ampm = false } = {} ) =>
{
    const meridiem = text.match( /(AM|PM)$/ )?.[ 1 ] ;
    const [ datePart , timePart ] = text.replace( /\s*(AM|PM)$/ , '' ).split( ' ' ) ;
    const date = maskitoParseDate( datePart , { mode } ) ;
    const time = new Time( ampm && meridiem ? `${ timePart } ${ meridiem }` : timePart ) ;
    const hour = time.ampm ? convertTo24Hour( time.hour , time.meridiem ) : time.hour ;

    date.setHours( hour , time.minute , time.second , 0 ) ;

    return date ;
} ;

describe( 'formatDateTimeForMode' , () =>
{
    test( 'the picker’s default : day first, 24 hours, no seconds' , () =>
    {
        expect( formatDateTimeForMode( CHRISTMAS ) ).toBe( '25/12/2026 14:30' ) ;
    } ) ;

    test( 'each mode and separator' , () =>
    {
        expect( formatDateTimeForMode( CHRISTMAS , { mode : 'mm/dd/yyyy' } ) ).toBe( '12/25/2026 14:30' ) ;
        expect( formatDateTimeForMode( CHRISTMAS , { mode : 'yyyy/mm/dd' , separator : '-' } ) ).toBe( '2026-12-25 14:30' ) ;
        expect( formatDateTimeForMode( CHRISTMAS , { separator : '.' } ) ).toBe( '25.12.2026 14:30' ) ;
    } ) ;

    test( 'the seconds' , () =>
    {
        expect( formatDateTimeForMode( CHRISTMAS , { useSeconds : true } ) ).toBe( '25/12/2026 14:30:45' ) ;
    } ) ;

    test( 'AM / PM, midnight and noon included' , () =>
    {
        expect( formatDateTimeForMode( CHRISTMAS , { ampm : true } ) ).toBe( '25/12/2026 02:30 PM' ) ;
        expect( formatDateTimeForMode( new Date( 2026 , 0 , 1 , 0 , 5 ) , { ampm : true } ) ).toBe( '01/01/2026 12:05 AM' ) ;
        expect( formatDateTimeForMode( new Date( 2026 , 0 , 1 , 12 , 0 ) , { ampm : true } ) ).toBe( '01/01/2026 12:00 PM' ) ;
    } ) ;

    test( 'nothing, or an invalid date, gives an empty text' , () =>
    {
        for ( const value of [ null , undefined , '' , 'soon' , new Date( Number.NaN ) ] )
        {
            expect( formatDateTimeForMode( value ) ).toBe( '' ) ;
        }
    } ) ;

    test( 'a timestamp or a string is read as a date' , () =>
    {
        expect( formatDateTimeForMode( CHRISTMAS.getTime() ) ).toBe( '25/12/2026 14:30' ) ;
    } ) ;

    test( 'the text reads back to the same date, as the picker reads it' , () =>
    {
        const minute = new Date( 2026 , 11 , 25 , 14 , 30 ) ;

        expect( readBack( formatDateTimeForMode( minute ) ).getTime() ).toBe( minute.getTime() ) ;
        expect( readBack( formatDateTimeForMode( minute , { mode : 'mm/dd/yyyy' } ) , { mode : 'mm/dd/yyyy' } ).getTime() ).toBe( minute.getTime() ) ;
        expect( readBack( formatDateTimeForMode( minute , { ampm : true } ) , { ampm : true } ).getTime() ).toBe( minute.getTime() ) ;
        expect( readBack( formatDateTimeForMode( CHRISTMAS , { useSeconds : true } ) ).getTime() ).toBe( CHRISTMAS.getTime() ) ;
    } ) ;
} ) ;

describe( 'joinDateTime' , () =>
{
    test( 'one space between the parts given' , () =>
    {
        expect( joinDateTime( '25/12/2026' , '02:30' , 'PM' ) ).toBe( '25/12/2026 02:30 PM' ) ;
        expect( joinDateTime( '' , '14:30' ) ).toBe( '14:30' ) ;
        expect( joinDateTime( '25/12/2026' ) ).toBe( '25/12/2026' ) ;
    } ) ;
} ) ;
