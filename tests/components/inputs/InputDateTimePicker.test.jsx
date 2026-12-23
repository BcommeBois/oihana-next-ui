import '../../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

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

describe( 'InputDateTimePicker' , () =>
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
    } ) ;
} ) ;
