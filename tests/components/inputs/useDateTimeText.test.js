import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import useDateTimeText from '../../../src/components/inputs/datetimerange/useDateTimeText' ;

import { useState } from 'react' ;

import { runHook } from '../../support/hook' ;

const at = ( hour , minute = 0 , second = 0 ) => new Date( 2026 , 11 , 28 , hour , minute , second ) ;

/** The hook under a parent that keeps the date, or what `answer` makes of it. */
const mount = ( { answer = date => date , ...options } = {} , initial = null ) =>
{
    const given = [] ;

    let put ;

    const field = runHook( () =>
    {
        const [ value , setValue ] = useState( initial ) ;

        put = setValue ;

        return useDateTimeText(
        {
            mode      : 'dd/mm/yyyy' ,
            onCommit  : date => { given.push( date ) ; setValue( answer( date ) ) ; } ,
            separator : '/' ,
            value ,
            ...options ,
        } ) ;
    } ) ;

    const type = text => { for ( let size = 1 ; size <= text.length ; size++ ) { field.current.setField( text.slice( 0 , size ) ) ; } } ;

    return { field , given , put : value => put( value ) , type } ;
} ;

describe( 'useDateTimeText' , () =>
{
    test( 'typed key by key, the date is given once, when the field is left' , () =>
    {
        const { field , given , type } = mount() ;

        type( '28/12/2026 14:30' ) ;
        expect( given ).toEqual( [] ) ;

        field.current.commit() ;
        expect( given ).toEqual( [ at( 14 , 30 ) ] ) ;
        expect( field.current.field ).toBe( '28/12/2026 14:30' ) ;

        field.current.commit() ;
        expect( given ).toHaveLength( 1 ) ;
    } ) ;

    test( 'opening a page, or leaving a field untouched, gives nothing' , () =>
    {
        const { field , given } = mount( {} , at( 14 , 30 , 45 ) ) ;

        expect( field.current.field ).toBe( '28/12/2026 14:30' ) ;

        field.current.commit() ;
        expect( given ).toEqual( [] ) ;
    } ) ;

    test( 'a text half typed is kept, and said to be incomplete until it is typed again' , () =>
    {
        const { field , given , type } = mount( {} , at( 14 ) ) ;

        type( '28/12/2026 1' ) ;
        field.current.commit() ;

        expect( given ).toEqual( [ null ] ) ;
        expect( field.current.field ).toBe( '28/12/2026 1' ) ;
        expect( field.current.incomplete ).toBe( true ) ;

        field.current.setField( '28/12/2026 15' ) ;
        expect( field.current.incomplete ).toBe( false ) ;
    } ) ;

    test( 'the text follows a value changed from the outside, and one that is corrected' , () =>
    {
        const { field , put , type } = mount( { answer : () => at( 18 ) } , at( 14 ) ) ;

        put( at( 16 ) ) ;
        expect( field.current.field ).toBe( '28/12/2026 16:00' ) ;

        type( '28/12/2026 23:00' ) ;
        field.current.commit() ;
        expect( field.current.field ).toBe( '28/12/2026 18:00' ) ;

        // Corrected to the value it already had.
        type( '28/12/2026 23:00' ) ;
        field.current.commit() ;
        expect( field.current.field ).toBe( '28/12/2026 18:00' ) ;

        put( null ) ;
        expect( field.current.field ).toBe( '' ) ;
    } ) ;

    test( 'cleared, it gives null and is not incomplete' , () =>
    {
        const { field , given } = mount( {} , at( 14 ) ) ;

        field.current.clear() ;

        expect( given ).toEqual( [ null ] ) ;
        expect( field.current.field ).toBe( '' ) ;
        expect( field.current.incomplete ).toBe( false ) ;
    } ) ;

    test( 'AM / PM : given at once on a complete text, kept for later on another' , () =>
    {
        const { field , given , type } = mount( { ampm : true } ) ;

        field.current.toggleMeridiem() ;
        expect( field.current.meridiem ).toBe( 'PM' ) ;
        expect( given ).toEqual( [] ) ;

        type( '28/12/2026 02:30' ) ;
        field.current.commit() ;
        expect( given ).toEqual( [ at( 14 , 30 ) ] ) ;

        field.current.toggleMeridiem() ;
        expect( given ).toEqual( [ at( 14 , 30 ) , at( 2 , 30 ) ] ) ;
        expect( field.current.field ).toBe( '28/12/2026 02:30' ) ;
    } ) ;
} ) ;
