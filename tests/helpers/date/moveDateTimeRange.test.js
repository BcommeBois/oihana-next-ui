import { describe , expect , test } from 'bun:test' ;

import moveDateTimeRange from '../../../src/helpers/date/moveDateTimeRange' ;

const at    = ( day , hour , minute = 0 ) => new Date( 2026 , 11 , day , hour , minute ) ;
const pair  = ( start , end ) => ( { start , end } ) ;
const SLOT  = pair( at( 28 , 14 ) , at( 28 , 15 ) ) ;

describe( 'moveDateTimeRange' , () =>
{
    test( 'the start takes the end along, later or earlier' , () =>
    {
        expect( moveDateTimeRange( SLOT , { start : at( 28 , 14 , 30 ) } ) ).toEqual( pair( at( 28 , 14 , 30 ) , at( 28 , 15 , 30 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { start : at( 26 , 14 ) } ) ).toEqual( pair( at( 26 , 14 ) , at( 26 , 15 ) ) ) ;
        expect( moveDateTimeRange( pair( at( 28 , 14 ) , at( 28 , 16 ) ) , { start : at( 30 , 14 ) } ) ).toEqual( pair( at( 30 , 14 ) , at( 30 , 16 ) ) ) ;
    } ) ;

    test( 'the end changes the length' , () =>
    {
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 16 ) } ) ).toEqual( pair( at( 28 , 14 ) , at( 28 , 16 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 14 , 15 ) } ) ).toEqual( pair( at( 28 , 14 ) , at( 28 , 14 , 15 ) ) ) ;
    } ) ;

    test( 'an end on the start or before it takes the start back' , () =>
    {
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 13 ) } ) ).toEqual( pair( at( 28 , 12 ) , at( 28 , 13 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 14 ) } ) ).toEqual( pair( at( 28 , 13 ) , at( 28 , 14 ) ) ) ;
    } ) ;

    test( 'a missing end is proposed, unless the duration is null' , () =>
    {
        const start = at( 28 , 14 ) ;

        expect( moveDateTimeRange( pair( null , null ) , { start } ) ).toEqual( SLOT ) ;
        expect( moveDateTimeRange( pair( null , null ) , { start } , { duration : 15 } ) ).toEqual( pair( start , at( 28 , 14 , 15 ) ) ) ;
        expect( moveDateTimeRange( pair( null , null ) , { start } , { duration : null } ) ).toEqual( pair( start , null ) ) ;
        expect( moveDateTimeRange( null , { start } , { adjust : false } ) ).toEqual( SLOT ) ;
    } ) ;

    test( 'emptying one end leaves the other' , () =>
    {
        expect( moveDateTimeRange( SLOT , { start : null } ) ).toEqual( pair( null , SLOT.end ) ) ;
        expect( moveDateTimeRange( SLOT , { end : null } ) ).toEqual( pair( SLOT.start , null ) ) ;
    } ) ;

    test( 'a range without a length : the end stays when it still follows, or is proposed' , () =>
    {
        expect( moveDateTimeRange( pair( null , at( 28 , 18 ) ) , { start : at( 28 , 14 ) } ) ).toEqual( pair( at( 28 , 14 ) , at( 28 , 18 ) ) ) ;
        expect( moveDateTimeRange( pair( null , at( 28 , 10 ) ) , { start : at( 28 , 14 ) } ) ).toEqual( SLOT ) ;
        expect( moveDateTimeRange( pair( null , null ) , { end : at( 28 , 15 ) } ) ).toEqual( pair( null , at( 28 , 15 ) ) ) ;
        expect( moveDateTimeRange( pair( at( 28 , 14 ) , null ) , { end : at( 28 , 13 ) } ) ).toEqual( pair( at( 28 , 12 ) , at( 28 , 13 ) ) ) ;
        expect( moveDateTimeRange( pair( at( 28 , 14 ) , null ) , { end : at( 28 , 13 ) } , { duration : null } ) ).toEqual( pair( at( 28 , 14 ) , at( 28 , 13 ) ) ) ;
    } ) ;

    test( 'adjust off : the other end never moves' , () =>
    {
        expect( moveDateTimeRange( SLOT , { start : at( 28 , 16 ) } , { adjust : false } ) ).toEqual( pair( at( 28 , 16 ) , at( 28 , 15 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 13 ) } , { adjust : false } ) ).toEqual( pair( at( 28 , 14 ) , at( 28 , 13 ) ) ) ;
    } ) ;

    test( 'both ends stay between the bounds' , () =>
    {
        const min = at( 28 , 9 ) ;
        const max = at( 28 , 18 ) ;

        expect( moveDateTimeRange( SLOT , { start : at( 28 , 17 , 30 ) } , { max , min } ) ).toEqual( pair( at( 28 , 17 , 30 ) , max ) ) ;
        expect( moveDateTimeRange( SLOT , { start : at( 20 , 14 ) } , { max , min } ) ).toEqual( pair( min , at( 28 , 10 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { end : at( 28 , 9 , 30 ) } , { max , min } ) ).toEqual( pair( min , at( 28 , 9 , 30 ) ) ) ;
        expect( moveDateTimeRange( SLOT , { end : at( 30 , 9 ) } , { max , min } ) ).toEqual( pair( at( 28 , 14 ) , max ) ) ;
    } ) ;

    test( 'the length is one of the clock : the same hour, three days later, when the clocks change' , () =>
    {
        const before = pair( new Date( 2026 , 2 , 10 , 14 ) , new Date( 2026 , 2 , 13 , 9 ) ) ;
        const start  = new Date( 2026 , 2 , 27 , 14 ) ;

        expect( moveDateTimeRange( before , { start } ) ).toEqual( pair( start , new Date( 2026 , 2 , 30 , 9 ) ) ) ;
    } ) ;
} ) ;
