import { describe , expect , test } from 'bun:test' ;

import parseISO from '../../../src/helpers/date/parseISO' ;
import toIsoDay from '../../../src/helpers/date/toIsoDay' ;

describe( 'toIsoDay' , () =>
{
    test( 'writes the local day' , () =>
    {
        expect( toIsoDay( new Date( 2026 , 6 , 1 ) ) ).toBe( '2026-07-01' ) ;
        expect( toIsoDay( new Date( 2026 , 11 , 31 , 23 , 59 ) ) ).toBe( '2026-12-31' ) ;
    } ) ;

    test( 'gives an empty string for what is not a valid Date' , () =>
    {
        expect( toIsoDay( new Date( 'nope' ) ) ).toBe( '' ) ;
        expect( toIsoDay( null ) ).toBe( '' ) ;
        expect( toIsoDay( undefined ) ).toBe( '' ) ;
        expect( toIsoDay( '2026-07-01' ) ).toBe( '' ) ;
        expect( toIsoDay( Date.now() ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'parseISO' , () =>
{
    test( 'reads a day into a local Date' , () =>
    {
        const date = parseISO( '2025-02-19' , '-' ) ;

        expect( [ date.getFullYear() , date.getMonth() , date.getDate() ] ).toEqual( [ 2025 , 1 , 19 ] ) ;
    } ) ;

    test( 'reads the day of a full timestamp' , () =>
    {
        const date = parseISO( '2026-12-19T10:00:00' , '-' ) ;

        expect( [ date.getFullYear() , date.getMonth() , date.getDate() ] ).toEqual( [ 2026 , 11 , 19 ] ) ;
    } ) ;

    test( 'gives null for what is not a string' , () =>
    {
        expect( parseISO( 42 , '-' ) ).toBeNull() ;
        expect( parseISO( new Date() , '-' ) ).toBeNull() ;
        expect( parseISO( null , '-' ) ).toBeNull() ;
        expect( parseISO( undefined , '-' ) ).toBeNull() ;
        expect( parseISO( '' , '-' ) ).toBeNull() ;
    } ) ;

    test( 'gives null for a string of another shape' , () =>
    {
        expect( parseISO( 'invalid' , '-' ) ).toBeNull() ;
        expect( parseISO( '2026-12' , '-' ) ).toBeNull() ;
    } ) ;
} ) ;
