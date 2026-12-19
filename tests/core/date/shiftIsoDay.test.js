import { describe , expect , test } from 'bun:test' ;

import shiftIsoDay from '../../../src/core/date/shiftIsoDay' ;

describe( 'shiftIsoDay' , () =>
{
    test( 'moves by days, across months and years' , () =>
    {
        expect( shiftIsoDay( '2026-12-31' , { days : 1 } ) ).toBe( '2027-01-01' ) ;
        expect( shiftIsoDay( '2026-03-01' , { days : -1 } ) ).toBe( '2026-02-28' ) ;
        expect( shiftIsoDay( '2028-02-28' , { days : 1 } ) ).toBe( '2028-02-29' ) ;
    } ) ;

    test( 'is not fooled by daylight saving time' , () =>
    {
        expect( shiftIsoDay( '2026-03-28' , { days : 1 } ) ).toBe( '2026-03-29' ) ;
        expect( shiftIsoDay( '2026-03-29' , { days : 1 } ) ).toBe( '2026-03-30' ) ;
        expect( shiftIsoDay( '2026-10-25' , { days : 1 } ) ).toBe( '2026-10-26' ) ;
    } ) ;

    test( 'moves by months, then days' , () =>
    {
        expect( shiftIsoDay( '2026-12-01' , { months : -11 } ) ).toBe( '2026-01-01' ) ;
        expect( shiftIsoDay( '2026-12-01' , { months : 1 } ) ).toBe( '2027-01-01' ) ;
        expect( shiftIsoDay( '2026-01-01' , { months : 1 , days : -1 } ) ).toBe( '2026-01-31' ) ;
    } ) ;

    test( 'rolls over past the end of the month reached, as Date does' , () =>
    {
        expect( shiftIsoDay( '2026-01-31' , { months : 1 } ) ).toBe( '2026-03-03' ) ;
    } ) ;

    test( 'gives the same day with no shift' , () =>
    {
        expect( shiftIsoDay( '2026-12-19' ) ).toBe( '2026-12-19' ) ;
    } ) ;

    test( 'refuses what is not a real day' , () =>
    {
        expect( shiftIsoDay( '2026-02-30' , { days : 1 } ) ).toBe( '' ) ;
        expect( shiftIsoDay( '2026-13-01' ) ).toBe( '' ) ;
        expect( shiftIsoDay( '2026-12-19T10:00' ) ).toBe( '' ) ;
        expect( shiftIsoDay( '19/12/2026' ) ).toBe( '' ) ;
        expect( shiftIsoDay( '' ) ).toBe( '' ) ;
        expect( shiftIsoDay( null ) ).toBe( '' ) ;
        expect( shiftIsoDay( new Date() ) ).toBe( '' ) ;
    } ) ;

    test( 'refuses a shift that is not a whole number' , () =>
    {
        expect( shiftIsoDay( '2026-12-19' , { days : 1.5 } ) ).toBe( '' ) ;
        expect( shiftIsoDay( '2026-12-19' , { months : Number.NaN } ) ).toBe( '' ) ;
        expect( shiftIsoDay( '2026-12-19' , { days : '1' } ) ).toBe( '' ) ;
    } ) ;
} ) ;
