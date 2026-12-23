import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import useRangePanel from '../../../src/components/inputs/datetimerange/useRangePanel' ;

import { runHook } from '../../support/hook' ;

const at    = ( day , hour , minute = 0 ) => new Date( 2026 , 11 , day , hour , minute ) ;
const pair  = ( start , end ) => ( { start , end } ) ;
const EMPTY = pair( null , null ) ;
const SLOT  = pair( at( 28 , 14 ) , at( 28 , 15 ) ) ;

const mount = ( value , options = {} ) => runHook( () => useRangePanel( { now : () => at( 28 , 14 , 7 ) , value , ...options } ) ) ;

const hour = ( hours , minutes ) => date => { const next = new Date( date ) ; next.setHours( hours , minutes ?? next.getMinutes() ) ; return next ; } ;

describe( 'useRangePanel' , () =>
{
    test( 'opens on the tab asked, with the range as it is' , () =>
    {
        const panel = mount( SLOT ) ;

        expect( panel.current.isOpen ).toBe( false ) ;

        panel.current.open( 'end' ) ;

        expect( panel.current.isOpen ).toBe( true ) ;
        expect( panel.current.tab ).toBe( 'end' ) ;
        expect( panel.current.draft ).toEqual( SLOT ) ;
    } ) ;

    test( 'the start takes the end along' , () =>
    {
        const panel = mount( SLOT ) ;

        panel.current.open( 'start' ) ;
        panel.current.pick( () => at( 30 , 14 ) ) ;
        panel.current.pick( hour( 9 ) ) ;

        expect( panel.current.draft ).toEqual( pair( at( 30 , 9 ) , at( 30 , 10 ) ) ) ;
    } ) ;

    test( 'passing before the start on the way to an hour leaves the start in place' , () =>
    {
        const panel = mount( SLOT ) ;

        panel.current.open( 'end' ) ;
        panel.current.pick( hour( 14 ) ) ;
        expect( panel.current.draft ).toEqual( pair( at( 28 , 13 ) , at( 28 , 14 ) ) ) ;

        panel.current.pick( hour( 14 , 30 ) ) ;
        expect( panel.current.draft ).toEqual( pair( at( 28 , 14 ) , at( 28 , 14 , 30 ) ) ) ;
    } ) ;

    test( 'two picks in one gesture add up' , () =>
    {
        const panel = mount( SLOT ) ;

        panel.current.open( 'start' ) ;

        const { pick } = panel.current ;
        pick( hour( 9 , 20 ) ) ;
        pick( date => hour( date.getHours() + 12 )( date ) ) ;

        expect( panel.current.draft.start ).toEqual( at( 28 , 21 , 20 ) ) ;
    } ) ;

    test( 'another tab starts from what the first one left ; the opener stays' , () =>
    {
        const panel = mount( SLOT ) ;

        panel.current.open( 'start' ) ;
        panel.current.pick( hour( 9 ) ) ;
        panel.current.show( 'end' ) ;
        panel.current.pick( hour( 11 ) ) ;

        expect( panel.current.draft ).toEqual( pair( at( 28 , 9 ) , at( 28 , 11 ) ) ) ;
        expect( panel.current.opener ).toBe( 'start' ) ;
    } ) ;

    test( 'closed, it forgets' , () =>
    {
        const panel = mount( SLOT ) ;

        panel.current.open( 'start' ) ;
        panel.current.pick( hour( 9 ) ) ;
        panel.current.close() ;

        expect( panel.current.draft ).toEqual( SLOT ) ;

        panel.current.open( 'start' ) ;
        expect( panel.current.draft ).toEqual( SLOT ) ;
    } ) ;

    test( 'empty, it proposes the next quarter of an hour, or the next step' , () =>
    {
        const start = options => { const panel = mount( EMPTY , options ) ; panel.current.open( 'start' ) ; return panel.current.draft ; } ;

        expect( start() ).toEqual( pair( at( 28 , 14 , 15 ) , at( 28 , 15 , 15 ) ) ) ;
        expect( start( { minuteStep : 5 } ).start ).toEqual( at( 28 , 14 , 15 ) ) ;
        expect( start( { minuteStep : 10 } ).start ).toEqual( at( 28 , 14 , 10 ) ) ;
        expect( start( { minuteStep : 30 } ).start ).toEqual( at( 28 , 14 , 30 ) ) ;
    } ) ;

    test( 'the proposal keeps to the bounds and to the days that are not blocked' , () =>
    {
        const blocked = mount( EMPTY , { isBlocked : date => date.getDate() < 30 } ) ;
        blocked.current.open( 'start' ) ;
        expect( blocked.current.draft.start ).toEqual( at( 30 , 14 , 15 ) ) ;

        const later = mount( EMPTY , { min : at( 29 , 9 ) } ) ;
        later.current.open( 'start' ) ;
        expect( later.current.draft ).toEqual( pair( at( 29 , 9 ) , at( 29 , 10 ) ) ) ;

        const over = mount( EMPTY , { max : at( 20 , 18 ) } ) ;
        over.current.open( 'start' ) ;
        expect( over.current.draft ).toEqual( pair( at( 20 , 18 ) , at( 20 , 18 ) ) ) ;

        // No day is free : it stops looking.
        const never = mount( EMPTY , { isBlocked : () => true } ) ;
        never.current.open( 'start' ) ;
        expect( never.current.isOpen ).toBe( true ) ;
    } ) ;

    test( 'an optional end is proposed when its tab is entered, not before' , () =>
    {
        const panel = mount( pair( at( 28 , 14 ) , null ) , { duration : null } ) ;

        panel.current.open( 'start' ) ;
        expect( panel.current.draft.end ).toBeNull() ;

        panel.current.show( 'end' ) ;
        expect( panel.current.draft ).toEqual( SLOT ) ;
    } ) ;

    test( 'a start alone missing is proposed before the end' , () =>
    {
        const panel = mount( pair( null , at( 28 , 15 ) ) ) ;

        panel.current.open( 'end' ) ;
        expect( panel.current.draft.start ).toBeNull() ;

        panel.current.show( 'start' ) ;
        expect( panel.current.draft ).toEqual( SLOT ) ;
    } ) ;
} ) ;
