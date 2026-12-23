import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { useState } from 'react' ;

import useResultKeys , { resultId } from '../../../src/components/search/useResultKeys' ;

import { runHook } from '../../support/hook' ;

const press = ( key , more ) => ( { key , prevented : false , preventDefault() { this.prevented = true ; } , ...more } ) ;

describe( 'useResultKeys' , () =>
{
    const before = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;

    let clicked ;

    beforeEach( () =>
    {
        clicked = [] ;
        Object.defineProperty( globalThis , 'document' , { configurable : true , value : { getElementById : id => ( { click : () => clicked.push( id ) } ) } } ) ;
    } ) ;

    afterEach( () =>
    {
        if ( before )
        {
            Object.defineProperty( globalThis , 'document' , before ) ;
        }
        else
        {
            delete globalThis.document ;
        }
    } ) ;

    const run = ( { count = 3 , onEscape } = {} ) => runHook( () =>
    {
        const [ search , setSearch ] = useState( { count , query : 'a' } ) ;

        return { ...useResultKeys( { count : search.count , onEscape , resetKey : search.query } ) , setSearch } ;
    } ) ;

    test( 'the arrows walk the list both ways, and past its ends' , () =>
    {
        const keys = run() ;

        expect( keys.current.activeIndex ).toBe( 0 ) ;

        keys.current.onKeyDown( press( 'ArrowDown' ) ) ;
        expect( keys.current.activeIndex ).toBe( 1 ) ;

        keys.current.onKeyDown( press( 'ArrowUp' ) ) ;
        keys.current.onKeyDown( press( 'ArrowUp' ) ) ;
        expect( keys.current.activeIndex ).toBe( 2 ) ;

        keys.current.onKeyDown( press( 'ArrowDown' ) ) ;
        expect( keys.current.activeIndex ).toBe( 0 ) ;
    } ) ;

    test( 'Enter opens the result chosen, not while a word is being composed' , () =>
    {
        const keys = run() ;

        keys.current.setActive( 1 ) ;

        keys.current.onKeyDown( press( 'Enter' , { nativeEvent : { isComposing : true } } ) ) ;
        expect( clicked ).toEqual( [] ) ;

        const enter = press( 'Enter' ) ;

        keys.current.onKeyDown( enter ) ;
        expect( clicked ).toEqual( [ resultId( keys.current.listId , 1 ) ] ) ;
        expect( enter.prevented ).toBe( true ) ;
    } ) ;

    test( 'another search starts from its first result' , () =>
    {
        const keys = run() ;

        keys.current.setActive( 2 ) ;
        keys.current.setSearch( { count : 3 , query : 'ab' } ) ;

        expect( keys.current.activeIndex ).toBe( 0 ) ;
    } ) ;

    test( 'a list that got shorter keeps a result chosen' , () =>
    {
        const keys = run() ;

        keys.current.setActive( 2 ) ;
        keys.current.setSearch( { count : 2 , query : 'a' } ) ;

        expect( keys.current.activeIndex ).toBe( 1 ) ;
    } ) ;

    test( 'no result : the keys are left to the field, Escape still answers' , () =>
    {
        const escaped = [] ;
        const keys    = run( { count : 0 , onEscape : event => escaped.push( event.key ) } ) ;
        const down    = press( 'ArrowDown' ) ;

        keys.current.onKeyDown( down ) ;
        keys.current.onKeyDown( press( 'Escape' ) ) ;

        expect( keys.current.activeIndex ).toBe( -1 ) ;
        expect( keys.current.fieldProps[ 'aria-expanded' ] ).toBe( false ) ;
        expect( down.prevented ).toBe( false ) ;
        expect( escaped ).toEqual( [ 'Escape' ] ) ;
    } ) ;
} ) ;
