import { describe , expect , test } from 'bun:test' ;

import zonedDateParts from '../../../src/core/date/zonedDateParts' ;

describe( 'zonedDateParts' , () =>
{
    test( 'reads the day of the zone, not of the machine' , () =>
    {
        const now = new Date( '2026-12-31T23:30:00Z' ) ;

        expect( zonedDateParts( { timeZone : 'UTC' , now } ) ).toEqual( { year : 2026 , month : 12 , day : 31 } ) ;
        expect( zonedDateParts( { timeZone : 'Europe/Paris' , now } ) ).toEqual( { year : 2027 , month : 1 , day : 1 } ) ;
        expect( zonedDateParts( { timeZone : 'America/New_York' , now } ) ).toEqual( { year : 2026 , month : 12 , day : 31 } ) ;
    } ) ;

    test( 'follows daylight saving time' , () =>
    {
        const now = new Date( '2026-06-30T22:30:00Z' ) ;

        expect( zonedDateParts( { timeZone : 'Europe/Paris' , now } ) ).toEqual( { year : 2026 , month : 7 , day : 1 } ) ;
    } ) ;

    test( 'takes a timestamp as well as a Date' , () =>
    {
        const now = Date.UTC( 2026 , 1 , 28 , 12 ) ;

        expect( zonedDateParts( { timeZone : 'UTC' , now } ) ).toEqual( { year : 2026 , month : 2 , day : 28 } ) ;
    } ) ;

    test( 'falls back on the machine zone' , () =>
    {
        const now = new Date( 2026 , 4 , 9 , 12 ) ;

        expect( zonedDateParts( { now } ) ).toEqual( { year : 2026 , month : 5 , day : 9 } ) ;
    } ) ;

    test( 'throws on an unknown zone or an invalid instant' , () =>
    {
        expect( () => zonedDateParts( { timeZone : 'Mars/Olympus' } ) ).toThrow( RangeError ) ;
        expect( () => zonedDateParts( { timeZone : 'UTC' , now : new Date( 'nope' ) } ) ).toThrow( RangeError ) ;
    } ) ;
} ) ;
