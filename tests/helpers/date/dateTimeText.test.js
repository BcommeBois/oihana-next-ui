import { describe , expect , test } from 'bun:test' ;

import buildDateTime          from '../../../src/helpers/date/buildDateTime' ;
import buildDateTimeMask      from '../../../src/helpers/date/buildDateTimeMask' ;
import clampDateTimeText      from '../../../src/helpers/date/clampDateTimeText' ;
import dateTimeBounds         from '../../../src/helpers/date/dateTimeBounds' ;
import ceilMinutes            from '../../../src/helpers/date/ceilMinutes' ;
import clockDuration          from '../../../src/helpers/date/clockDuration' ;
import formatDateTimeForMode  from '../../../src/helpers/date/formatDateTimeForMode' ;
import formatDuration         from '../../../src/helpers/date/formatDuration' ;
import getDateTimePlaceholder from '../../../src/helpers/date/getDateTimePlaceholder' ;
import parseDateTimeForMode   from '../../../src/helpers/date/parseDateTimeForMode' ;
import splitDateTime          from '../../../src/helpers/date/splitDateTime' ;
import toDate                 from '../../../src/helpers/date/toDate' ;

const NOEL = new Date( 2026 , 11 , 25 , 14 , 30 ) ;

describe( 'buildDateTimeMask' , () =>
{
    const clamp = ( value , options ) => buildDateTimeMask( options ).postprocessors[ 0 ]( { value , selection : [ 0 , 0 ] } ).value ;

    test( 'one entry per character of the text' , () =>
    {
        expect( buildDateTimeMask().mask ).toHaveLength( '25/12/2026 14:30'.length ) ;
        expect( buildDateTimeMask( { useSeconds : true } ).mask ).toHaveLength( '25/12/2026 14:30:00'.length ) ;
    } ) ;

    test( 'a part out of its range comes back into it' , () =>
    {
        expect( clamp( '39/19/2026 29:30' ) ).toBe( '31/12/2026 23:30' ) ;
        expect( clamp( '00/00' ) ).toBe( '01/01' ) ;
        expect( clamp( '25/12/2026 19:30' , { ampm : true } ) ).toBe( '25/12/2026 12:30' ) ;
    } ) ;

    test( 'the day is one its month has, the 29th of February while the year is unknown' , () =>
    {
        expect( clamp( '31/04/2026' ) ).toBe( '30/04/2026' ) ;
        expect( clamp( '31/02' ) ).toBe( '29/02' ) ;
        expect( clamp( '29/02/2026' ) ).toBe( '28/02/2026' ) ;
        expect( clamp( '29/02/2028' ) ).toBe( '29/02/2028' ) ;
    } ) ;
} ) ;

describe( 'splitDateTime' , () =>
{
    test( 'the date, the hour and the meridiem' , () =>
    {
        expect( splitDateTime( '25/12/2026 02:30 pm' ) ).toEqual( { datePart : '25/12/2026' , field : '25/12/2026 02:30' , meridiem : 'PM' , timePart : '02:30' } ) ;
        expect( splitDateTime( '25/12/2026' ) ).toEqual( { datePart : '25/12/2026' , field : '25/12/2026' , meridiem : undefined , timePart : '' } ) ;
        expect( splitDateTime( undefined ) ).toEqual( { datePart : '' , field : '' , meridiem : undefined , timePart : '' } ) ;
    } ) ;
} ) ;

describe( 'buildDateTime' , () =>
{
    test( 'an hour on a day, which is left as it was' , () =>
    {
        const day = new Date( 2026 , 11 , 25 , 9 ) ;

        expect( buildDateTime( day , '14:30' ) ).toEqual( NOEL ) ;
        expect( buildDateTime( day , '02:30' , { ampm : true , meridiem : 'PM' } ) ).toEqual( NOEL ) ;
        expect( buildDateTime( day , '' ) ).toEqual( new Date( 2026 , 11 , 25 ) ) ;
        expect( buildDateTime( null , '14:30' ) ).toBeNull() ;
        expect( day.getHours() ).toBe( 9 ) ;
    } ) ;
} ) ;

describe( 'parseDateTimeForMode' , () =>
{
    test( 'reads what formatDateTimeForMode writes' , () =>
    {
        for ( const options of [ {} , { mode : 'mm/dd/yyyy' } , { mode : 'yyyy/mm/dd' , separator : '-' } , { separator : '.' } , { ampm : true } , { useSeconds : true } , { ampm : true , useSeconds : true } ] )
        {
            expect( parseDateTimeForMode( formatDateTimeForMode( NOEL , options ) , options ) ).toEqual( NOEL ) ;
        }
    } ) ;

    test( 'a text half typed is not a date yet' , () =>
    {
        for ( const text of [ '' , null , '25/12' , '25/12/2026' , '25/12/2026 1' , '25/12/2026 14' , '25/12/2026 14:' , '25/12/2026 14:3' ] )
        {
            expect( parseDateTimeForMode( text ) ).toBeNull() ;
        }

        expect( parseDateTimeForMode( '25/12/2026 14:30' , { useSeconds : true } ) ).toBeNull() ;
    } ) ;

    test( 'nor is a day or an hour that does not exist' , () =>
    {
        expect( parseDateTimeForMode( '31/02/2026 14:30' ) ).toBeNull() ;
        expect( parseDateTimeForMode( '25/12/2026 24:00' ) ).toBeNull() ;
        expect( parseDateTimeForMode( '25/12/2026 14:30 PM' , { ampm : true } ) ).toBeNull() ;
    } ) ;

    test( 'a 12-hour time without its meridiem is in the morning' , () =>
    {
        expect( parseDateTimeForMode( '25/12/2026 02:30' , { ampm : true } ) ).toEqual( new Date( 2026 , 11 , 25 , 2 , 30 ) ) ;
    } ) ;
} ) ;

describe( 'getDateTimePlaceholder' , () =>
{
    test( 'follows the settings' , () =>
    {
        expect( getDateTimePlaceholder() ).toBe( 'DD/MM/YYYY HH:MM' ) ;
        expect( getDateTimePlaceholder( { mode : 'yyyy/mm/dd' , separator : '-' , useSeconds : true } ) ).toBe( 'YYYY-MM-DD HH:MM:SS' ) ;
    } ) ;
} ) ;

describe( 'toDate' , () =>
{
    test( 'a date, milliseconds, an ISO text' , () =>
    {
        expect( toDate( NOEL ) ).toBe( NOEL ) ;
        expect( toDate( NOEL.getTime() ) ).toEqual( NOEL ) ;
        expect( toDate( NOEL.toISOString() ) ).toEqual( NOEL ) ;
        expect( toDate( '2026-12-25' ) ).toEqual( new Date( 2026 , 11 , 25 ) ) ;
    } ) ;

    test( 'nothing for the rest' , () =>
    {
        for ( const value of [ null , undefined , '' , 'soon' , new Date( Number.NaN ) ] )
        {
            expect( toDate( value ) ).toBeNull() ;
        }
    } ) ;
} ) ;

describe( 'formatDuration' , () =>
{
    // The space between a number and its unit is a no-break one, wide or narrow.
    const write = ( minutes , locale ) => formatDuration( minutes * 60_000 , locale ).replace( /[\u00a0\u202f]/g , ' ' ) ;

    test( 'the units it needs, in the language given' , () =>
    {
        expect( write( 90 , 'fr' ) ).toBe( '1 h 30 min' ) ;
        expect( write( 90 , 'en' ) ).toBe( '1 hr 30 min' ) ;
        expect( write( 60 , 'fr' ) ).toBe( '1 h' ) ;
        expect( write( 2 * 24 * 60 , 'fr' ) ).toBe( '2 j' ) ;
        expect( write( 0.5 , 'fr' ) ).toBe( '30 s' ) ;
    } ) ;

    test( 'no length, and what is not one' , () =>
    {
        expect( write( 0 , 'fr' ) ).toBe( '0 min' ) ;
        expect( formatDuration( -1 , 'fr' ) ).toBe( '' ) ;
        expect( formatDuration( Number.NaN , 'fr' ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'ceilMinutes' , () =>
{
    const at = ( hour , minute , second = 0 ) => new Date( 2026 , 11 , 28 , hour , minute , second ) ;

    test( 'the next step, itself when it is on one, the next hour at the end' , () =>
    {
        expect( ceilMinutes( at( 14 , 7 ) , 15 ) ).toEqual( at( 14 , 15 ) ) ;
        expect( ceilMinutes( at( 14 , 15 ) , 15 ) ).toEqual( at( 14 , 15 ) ) ;
        expect( ceilMinutes( at( 14 , 15 , 1 ) , 15 ) ).toEqual( at( 14 , 30 ) ) ;
        expect( ceilMinutes( at( 23 , 50 ) , 15 ) ).toEqual( new Date( 2026 , 11 , 29 ) ) ;
        expect( ceilMinutes( at( 14 , 55 ) , 25 ) ).toEqual( at( 15 , 0 ) ) ;
    } ) ;
} ) ;

describe( 'dateTimeBounds' , () =>
{
    test( 'a max at midnight is the whole day, and the seconds are rounded inside' , () =>
    {
        expect( dateTimeBounds() ).toEqual( { max : null , min : null } ) ;
        expect( dateTimeBounds( { max : new Date( 2026 , 11 , 28 ) } ).max ).toEqual( new Date( 2026 , 11 , 28 , 23 , 59 ) ) ;
        expect( dateTimeBounds( { max : new Date( 2026 , 11 , 28 ) , useSeconds : true } ).max ).toEqual( new Date( 2026 , 11 , 28 , 23 , 59 , 59 ) ) ;

        const moment = new Date( 2026 , 11 , 28 , 14 , 7 , 30 ) ;

        expect( dateTimeBounds( { max : moment , min : moment } ) ).toEqual( { max : new Date( 2026 , 11 , 28 , 14 , 7 ) , min : new Date( 2026 , 11 , 28 , 14 , 8 ) } ) ;
    } ) ;
} ) ;

describe( 'clampDateTimeText' , () =>
{
    const bounds = { max : new Date( 2026 , 11 , 28 , 18 ) , min : new Date( 2026 , 11 , 28 , 9 ) } ;

    test( 'the nearest moment, in the format of the field' , () =>
    {
        expect( clampDateTimeText( '28/12/2026 08:00' , bounds ) ).toBe( '28/12/2026 09:00' ) ;
        expect( clampDateTimeText( '27/12/2026 20:00' , bounds ) ).toBe( '28/12/2026 09:00' ) ;
        expect( clampDateTimeText( '29/12/2026 10:00' , bounds ) ).toBe( '28/12/2026 18:00' ) ;
        expect( clampDateTimeText( '28/12/2026 08:00 PM' , { ...bounds , ampm : true } ) ).toBe( '28/12/2026 06:00 PM' ) ;
        expect( clampDateTimeText( '2026-12-28 08:00' , { ...bounds , mode : 'yyyy/mm/dd' , separator : '-' } ) ).toBe( '2026-12-28 09:00' ) ;
    } ) ;

    test( 'what is inside, half typed or without an hour stays' , () =>
    {
        for ( const text of [ '' , '28/12/2026 09:00' , '28/12/2026 18:00' , '28/12/2026 08:0' , '28/12/20' , '28/12/2026' , '08:00' ] )
        {
            expect( clampDateTimeText( text , bounds ) ).toBe( text ) ;
        }

        expect( clampDateTimeText( '27/12/2026' , bounds ) ).toBe( '28/12/2026' ) ;
    } ) ;
} ) ;

describe( 'clockDuration' , () =>
{
    test( 'three days are three days, even when the clocks change' , () =>
    {
        expect( clockDuration( new Date( 2026 , 2 , 27 , 14 ) , new Date( 2026 , 2 , 30 , 14 ) ) ).toBe( 3 * 86_400_000 ) ;
        expect( clockDuration( NOEL , new Date( 2026 , 11 , 25 , 14 ) ) ).toBe( -30 * 60_000 ) ;
    } ) ;
} ) ;
