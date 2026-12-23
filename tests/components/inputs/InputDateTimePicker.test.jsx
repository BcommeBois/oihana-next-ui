import '../../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import Popover             from '../../../src/components/Popover' ;
import Calendar            from '../../../src/components/dates/Calendar' ;
import Input               from '../../../src/components/inputs/Input' ;
import InputDateTimePicker from '../../../src/components/inputs/InputDateTimePicker' ;
import TimeColumns         from '../../../src/components/times/TimeColumns' ;

import { findElement , runHook } from '../../support/hook' ;

const NOW = new Date( 2026 , 11 , 23 , 22 , 41 , 37 ) ;

// Its effects ask for the width of the screen.
const { window : before } = globalThis ;

beforeAll( () => { globalThis.window = { matchMedia : () => ( { addEventListener() {} , matches : true , removeEventListener() {} } ) } ; } ) ;

afterAll( () =>
{
    if ( before === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = before ;
    }
} ) ;

/** What « Now » writes in the field, and whether it is off. */
const now = props =>
{
    const texts = [] ;

    const picker  = runHook( () => InputDateTimePicker( { onChange : text => texts.push( text ) , ...props } ) ) ;
    const columns = findElement( picker.current , ( { type } ) => type === TimeColumns ).props ;

    columns.onNow( NOW ) ;

    return { disabled : columns.isNowDisabled( NOW ) , texts } ;
} ;

const at = ( day , hour , minute = 0 ) => new Date( 2026 , 11 , day , hour , minute ) ;

/** The field, its panel, and what it gave. */
const mount = props =>
{
    const dates = [] ;

    const picker = runHook( () => InputDateTimePicker( { onDateTime : date => dates.push( date ) , ...props } ) ) ;
    const find   = match => findElement( picker.current , match ).props ;
    const of     = component => find( ( { type } ) => type === component ) ;

    return {
        calendar : () => of( Calendar ) ,
        columns  : () => of( TimeColumns ) ,
        dates ,
        enter    : () => find( ( { props : { onKeyDown } } ) => Boolean( onKeyDown ) ).onKeyDown( { key : 'Enter' , target : null } ) ,
        leave    : ( relatedTarget = null ) => find( ( { props : { onBlur } } ) => Boolean( onBlur ) ).onBlur( { currentTarget : { contains : node => node === 'inside' } , relatedTarget } ) ,
        popover  : () => of( Popover ) ,
        text     : () => of( Input ).value ,
        type     : text => of( Input ).onChange( text ) ,
    } ;
} ;

const BOUNDS = { max : at( 28 , 18 ) , min : at( 28 , 9 ) } ;

describe( 'InputDateTimePicker, the hour typed' , () =>
{
    test( 'half typed it is no date : 14:3 is not 14:03' , () =>
    {
        const field = mount( { defaultValue : '28/12/2026 14:00' } ) ;

        for ( const text of [ '28/12/2026 14:' , '28/12/2026 14:3' , '28/12/2026 14:30' ] )
        {
            field.type( text ) ;
        }

        expect( field.dates.filter( Boolean ) ).toEqual( [ at( 28 , 14 ) , at( 28 , 14 , 30 ) ] ) ;
        expect( field.dates.at( -2 ) ).toBeNull() ;
    } ) ;

    test( 'a day alone is still its midnight, and an hour of one digit is read' , () =>
    {
        expect( mount( { defaultValue : '28/12/2026' } ).dates ).toEqual( [ at( 28 , 0 ) ] ) ;
        expect( mount( { defaultValue : '28/12/2026 9:30' } ).dates ).toEqual( [ at( 28 , 9 , 30 ) ] ) ;
    } ) ;

    test( 'outside the bounds, it waits for the field to be left' , () =>
    {
        const field = mount( BOUNDS ) ;

        field.type( '28/12/2026 08:00' ) ;
        field.leave( 'inside' ) ;
        expect( field.text() ).toBe( '28/12/2026 08:00' ) ;
        expect( field.dates.at( -1 ) ).toEqual( at( 28 , 8 ) ) ;

        field.leave() ;
        expect( field.text() ).toBe( '28/12/2026 09:00' ) ;
        expect( field.dates.at( -1 ) ).toEqual( at( 28 , 9 ) ) ;
    } ) ;

    test( 'or for Enter' , () =>
    {
        const field = mount( BOUNDS ) ;

        field.type( '30/12/2026 10:00' ) ;
        field.enter() ;
        expect( field.text() ).toBe( '28/12/2026 18:00' ) ;
    } ) ;

    test( 'the value of the host stays as it is when nothing is typed' , () =>
    {
        const field = mount( { ...BOUNDS , defaultValue : '28/12/2026 08:00' } ) ;

        field.leave() ;
        expect( field.text() ).toBe( '28/12/2026 08:00' ) ;
    } ) ;
} ) ;

describe( 'InputDateTimePicker, the hour picked' , () =>
{
    test( 'comes back between the bounds at once' , () =>
    {
        const field = mount( { ...BOUNDS , defaultValue : '27/12/2026 08:00' } ) ;

        field.calendar().onChange( at( 28 , 0 ) ) ;
        expect( field.text() ).toBe( '28/12/2026 09:00' ) ;
        expect( field.columns().value ).toBe( '09:00' ) ;

        field.columns().onChange( '19:00' ) ;
        expect( field.text() ).toBe( '28/12/2026 18:00' ) ;
    } ) ;

    test( 'with a footer, in the draft first' , () =>
    {
        const field = mount( { ...BOUNDS , defaultValue : '' , footer : 'always' } ) ;

        field.calendar().onChange( at( 28 , 0 ) ) ;
        field.columns().onChange( '08:00' ) ;
        expect( field.text() ).toBe( '' ) ;
        expect( field.columns().value ).toBe( '09:00' ) ;

        field.popover().onApply() ;
        expect( field.text() ).toBe( '28/12/2026 09:00' ) ;
    } ) ;

    test( 'the hours are bounded on the day of the bound only, and a `max` at midnight is a day' , () =>
    {
        const hours = props =>
        {
            const field = mount( props ) ;
            field.calendar().onChange( at( 28 , 0 ) ) ;
            const { max , min } = field.columns() ;
            return [ min , max ] ;
        } ;

        expect( hours( BOUNDS ) ).toEqual( [ BOUNDS.min , BOUNDS.max ] ) ;
        expect( hours( { min : at( 27 , 9 ) , max : at( 29 , 18 ) } ) ).toEqual( [ undefined , undefined ] ) ;
        expect( hours( { max : at( 28 , 0 ) } ) ).toEqual( [ undefined , at( 28 , 23 , 59 ) ] ) ;
    } ) ;
} ) ;

describe( 'InputDateTimePicker, « Now »' , () =>
{
    test( '« Now » writes today and the hour, once, whatever was there' , () =>
    {
        expect( now( { value : '28/12/2026 14:00' } ).texts ).toEqual( [ '23/12/2026 22:41' ] ) ;
        expect( now( { value : '' } ).texts ).toEqual( [ '23/12/2026 22:41' ] ) ;
        expect( now( { ampm : true , useSeconds : true , value : '28/12/2026 02:00:00 AM' } ).texts ).toEqual( [ '23/12/2026 10:41:37 PM' ] ) ;
        expect( now( { mode : 'yyyy/mm/dd' , separator : '-' , value : '' } ).texts ).toEqual( [ '2026-12-23 22:41' ] ) ;
    } ) ;

    test( 'with a footer, it waits for « Apply »' , () =>
    {
        expect( now( { footer : 'always' , value : '28/12/2026 14:00' } ).texts ).toEqual( [] ) ;
    } ) ;

    test( '« Now » is off when today cannot be chosen' , () =>
    {
        expect( now( {} ).disabled ).toBe( false ) ;
        expect( now( { disabledDates : NOW } ).disabled ).toBe( true ) ;
        expect( now( { min : new Date( 2026 , 11 , 28 ) } ).disabled ).toBe( true ) ;
        expect( now( { max : at( 23 , 18 ) } ).disabled ).toBe( true ) ;
        expect( now( { max : at( 23 , 0 ) } ).disabled ).toBe( false ) ;

        // The same minute is not outside : `min={ new Date() }` is a little later at each render.
        expect( now( { max : at( 23 , 22 , 41 ) , min : new Date( 2026 , 11 , 23 , 22 , 41 , 50 ) } ).disabled ).toBe( false ) ;
    } ) ;
} ) ;
