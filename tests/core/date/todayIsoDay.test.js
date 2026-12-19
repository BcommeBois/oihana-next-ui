import { describe , expect , test } from 'bun:test' ;

import todayIsoDay from '../../../src/core/date/todayIsoDay' ;

describe( 'todayIsoDay' , () =>
{
    test( 'writes the day of the zone' , () =>
    {
        const now = new Date( '2026-06-30T22:30:00Z' ) ;

        expect( todayIsoDay( { timeZone : 'UTC' , now } ) ).toBe( '2026-06-30' ) ;
        expect( todayIsoDay( { timeZone : 'Europe/Paris' , now } ) ).toBe( '2026-07-01' ) ;
    } ) ;

    test( 'pads the month and the day' , () =>
    {
        expect( todayIsoDay( { timeZone : 'UTC' , now : Date.UTC( 2026 , 0 , 5 , 8 ) } ) ).toBe( '2026-01-05' ) ;
    } ) ;

    test( 'reads the clock when no instant is given' , () =>
    {
        expect( todayIsoDay( { timeZone : 'UTC' } ) ).toBe( new Date().toISOString().slice( 0 , 10 ) ) ;
    } ) ;

    test( 'requires a zone' , () =>
    {
        expect( () => todayIsoDay() ).toThrow( TypeError ) ;
        expect( () => todayIsoDay( {} ) ).toThrow( TypeError ) ;
        expect( () => todayIsoDay( { timeZone : '' } ) ).toThrow( TypeError ) ;
    } ) ;

    test( 'throws on an unknown zone' , () =>
    {
        expect( () => todayIsoDay( { timeZone : 'Mars/Olympus' } ) ).toThrow( RangeError ) ;
    } ) ;
} ) ;
