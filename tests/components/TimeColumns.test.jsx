import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import TimeColumns from '../../src/components/times/TimeColumns' ;

import { findElement , runHook } from '../support/hook' ;

import Time from '../../src/helpers/time/Time' ;

/** The hours that cannot be chosen, and the minutes after them. */
const blocked = props => ( renderToStaticMarkup( <TimeColumns minuteStep={ 30 } value="10:00" { ...props } /> ).match( /<button[^>]*disabled=""[^>]*>\d\d</g ) ?? [] ).length ;

describe( 'TimeColumns' , () =>
{
    test( 'a bound is a text, a Time or a Date' , () =>
    {
        const nine = blocked( { min : '09:00' } ) ;

        expect( nine ).toBeGreaterThanOrEqual( 9 ) ;
        expect( blocked( { min : new Time( '09:00' ) } ) ).toBe( nine ) ;
        expect( blocked( { min : new Date( 2026 , 11 , 28 , 9 ) } ) ).toBe( nine ) ;
        expect( blocked( { max : new Date( 2026 , 11 , 28 , 18 ) } ) ).toBe( blocked( { max : '18:00' } ) ) ;
    } ) ;

    const isNow = ( { props , type } ) => type === 'button' && Boolean( props.onClick ) ;

    const now = props => findElement( runHook( () => TimeColumns( props ) ).current , isNow ) ;

    test( '« Now » writes the hour, or gives the moment to a host that holds a day' , () =>
    {
        const hours   = [] ;
        const moments = [] ;

        now( { onChange : hour => hours.push( hour ) } ).props.onClick() ;
        expect( hours ).toEqual( [ expect.stringMatching( /^\d\d:\d\d$/ ) ] ) ;

        now( { onChange : hour => hours.push( hour ) , onNow : moment => moments.push( moment ) } ).props.onClick() ;
        expect( hours ).toHaveLength( 1 ) ;
        expect( moments ).toEqual( [ expect.any( Date ) ] ) ;
    } ) ;

    test( '« Now » is off when its host says so' , () =>
    {
        expect( now( {} ).props.disabled ).toBe( false ) ;
        expect( now( { isNowDisabled : () => true } ).props.disabled ).toBe( true ) ;
    } ) ;
} ) ;
