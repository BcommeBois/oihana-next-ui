import { describe , expect , test } from 'bun:test' ;

import resolveSeason from '../../../src/core/seasons/resolveSeason' ;

const seasons =
{
    autumn : { from : '10-25' , to : '11-02' } ,
    winter : { from : '12-20' , to : '01-02' } ,
    summer : { from : '07-13' , to : '07-15' } ,
} ;

const on = ( today , init = {} ) => resolveSeason( { seasons , today , ...init } ) ;

describe( 'resolveSeason — the calendar' , () =>
{
    test( 'a season inside its window, bounds included' , () =>
    {
        expect( on( '2026-10-25' ) ).toEqual( { refused : false , season : 'autumn' } ) ;
        expect( on( '2026-10-31' ) ).toEqual( { refused : false , season : 'autumn' } ) ;
        expect( on( '2026-11-02' ) ).toEqual( { refused : false , season : 'autumn' } ) ;
        expect( on( '2026-07-13' ).season ).toBe( 'summer' ) ;
        expect( on( '2026-07-15' ).season ).toBe( 'summer' ) ;
    } ) ;

    test( 'none the day before or after a window' , () =>
    {
        expect( on( '2026-10-24' ) ).toEqual( { refused : false , season : null } ) ;
        expect( on( '2026-11-03' ).season ).toBeNull() ;
        expect( on( '2026-07-12' ).season ).toBeNull() ;
        expect( on( '2026-07-16' ).season ).toBeNull() ;
    } ) ;

    test( 'a window that runs over the new year' , () =>
    {
        expect( on( '2026-12-19' ).season ).toBeNull() ;
        expect( on( '2026-12-20' ).season ).toBe( 'winter' ) ;
        expect( on( '2026-12-31' ).season ).toBe( 'winter' ) ;
        expect( on( '2027-01-01' ).season ).toBe( 'winter' ) ;
        expect( on( '2027-01-02' ).season ).toBe( 'winter' ) ;
        expect( on( '2027-01-03' ).season ).toBeNull() ;
    } ) ;

    test( 'no season for a day that is not YYYY-MM-DD' , () =>
    {
        expect( on( '31/12/2026' ).season ).toBeNull() ;
        expect( on( undefined ).season ).toBeNull() ;
        expect( on( '2026-12-31T10:00' ).season ).toBeNull() ;
    } ) ;

    test( 'the first season in order wins when two windows meet' , () =>
    {
        const overlapping = { first : { from : '01-01' , to : '01-10' } , second : { from : '01-05' , to : '01-15' } } ;

        expect( resolveSeason( { seasons : overlapping , today : '2026-01-07' } ).season ).toBe( 'first' ) ;
    } ) ;
} ) ;

describe( 'resolveSeason — the operator' , () =>
{
    test( 'off turns everything off, refusal and calendar included' , () =>
    {
        expect( on( '2026-12-31' , { forced : 'none' } ) ).toEqual( { refused : false , season : null } ) ;
        expect( on( '2026-12-31' , { forced : 'none' , chosen : 'none' } ) ).toEqual( { refused : false , season : null } ) ;
        expect( on( '2026-12-31' , { forced : 'none' , chosen : 'autumn' } ) ).toEqual( { refused : false , season : null } ) ;
    } ) ;

    test( 'a named season is forced out of its dates' , () =>
    {
        expect( on( '2026-05-01' , { forced : 'summer' } ) ).toEqual( { refused : false , season : 'summer' } ) ;
        expect( on( '2026-12-31' , { forced : 'autumn' } ).season ).toBe( 'autumn' ) ;
    } ) ;

    test( 'a forced season does not erase the reader’s refusal' , () =>
    {
        expect( on( '2026-05-01' , { forced : 'summer' , chosen : 'none' } ) ).toEqual( { refused : true , season : 'summer' } ) ;
    } ) ;

    test( 'an unknown or empty word of the operator is ignored' , () =>
    {
        expect( on( '2026-12-31' , { forced : 'carnival' } ).season ).toBe( 'winter' ) ;
        expect( on( '2026-12-31' , { forced : '' } ).season ).toBe( 'winter' ) ;
        expect( on( '2026-12-31' , { forced : '  WINTER ' } ).season ).toBe( 'winter' ) ;
        expect( on( '2026-05-01' , { forced : ' Summer' } ).season ).toBe( 'summer' ) ;
    } ) ;
} ) ;

describe( 'resolveSeason — the reader' , () =>
{
    test( 'a refusal keeps the season, marked refused' , () =>
    {
        expect( on( '2026-12-31' , { chosen : 'none' } ) ).toEqual( { refused : true , season : 'winter' } ) ;
    } ) ;

    test( 'a refusal out of season is no refusal at all' , () =>
    {
        expect( on( '2026-05-01' , { chosen : 'none' } ) ).toEqual( { refused : false , season : null } ) ;
    } ) ;

    test( 'a named season is shown out of its dates, and passes before the calendar' , () =>
    {
        expect( on( '2026-05-01' , { chosen : 'autumn' } ) ).toEqual( { refused : false , season : 'autumn' } ) ;
        expect( on( '2026-12-31' , { chosen : 'summer' } ).season ).toBe( 'summer' ) ;
    } ) ;

    test( 'the operator’s season passes before the reader’s' , () =>
    {
        expect( on( '2026-05-01' , { forced : 'summer' , chosen : 'autumn' } ).season ).toBe( 'summer' ) ;
    } ) ;

    test( 'an unknown word of the reader is ignored' , () =>
    {
        expect( on( '2026-12-31' , { chosen : 'carnival' } ) ).toEqual( { refused : false , season : 'winter' } ) ;
    } ) ;
} ) ;

describe( 'resolveSeason — settings' , () =>
{
    test( 'another word to turn off' , () =>
    {
        expect( on( '2026-12-31' , { chosen : 'off' , off : 'off' } ) ).toEqual( { refused : true , season : 'winter' } ) ;
        expect( on( '2026-12-31' , { chosen : 'none' , off : 'off' } ) ).toEqual( { refused : false , season : 'winter' } ) ;
    } ) ;

    test( 'no seasons, no season' , () =>
    {
        expect( resolveSeason( { today : '2026-12-31' } ) ).toEqual( { refused : false , season : null } ) ;
        expect( resolveSeason() ).toEqual( { refused : false , season : null } ) ;
    } ) ;
} ) ;
