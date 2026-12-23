import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import TimeColumns from '../../src/components/times/TimeColumns' ;

import { findElement , runHook } from '../support/hook' ;

describe( 'TimeColumns' , () =>
{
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
