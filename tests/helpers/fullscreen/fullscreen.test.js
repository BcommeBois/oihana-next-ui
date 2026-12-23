import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import canRequestFullscreen from '../../../src/helpers/fullscreen/canRequestFullscreen' ;
import exitFullscreen       from '../../../src/helpers/fullscreen/exitFullscreen' ;
import getFullscreenElement from '../../../src/helpers/fullscreen/getFullscreenElement' ;
import requestFullscreen    from '../../../src/helpers/fullscreen/requestFullscreen' ;
import subscribeFullscreen  from '../../../src/helpers/fullscreen/subscribeFullscreen' ;

import { FakeDocument , refusal } from '../../support/media' ;

const before = globalThis.document ;

describe( 'helpers/fullscreen' , () =>
{
    beforeEach( () =>
    {
        globalThis.document = new FakeDocument() ;
    } ) ;

    afterEach( () =>
    {
        globalThis.document = before ;
    } ) ;

    test( 'without a page : nothing is fullscreen, nothing can be, no error' , async () =>
    {
        globalThis.document = undefined ;

        expect( getFullscreenElement() ).toBeNull() ;
        expect( canRequestFullscreen( { requestFullscreen : () => {} } ) ).toBe( false ) ;
        expect( await exitFullscreen() ).toBe( false ) ;
        expect( () => subscribeFullscreen( () => {} )() ).not.toThrow() ;
    } ) ;

    test( 'the fullscreen element is read under both spellings' , () =>
    {
        const frame = {} ;

        document.fullscreenElement = frame ;
        expect( getFullscreenElement() ).toBe( frame ) ;

        globalThis.document = { webkitFullscreenElement : frame } ;
        expect( getFullscreenElement() ).toBe( frame ) ;
    } ) ;

    test( 'both events are followed, until the unsubscribe' , () =>
    {
        let heard = 0 ;

        const unsubscribe = subscribeFullscreen( () => { heard += 1 ; } ) ;

        document.dispatchEvent( new Event( 'fullscreenchange' ) ) ;
        document.dispatchEvent( new Event( 'webkitfullscreenchange' ) ) ;
        expect( heard ).toBe( 2 ) ;

        unsubscribe() ;
        document.dispatchEvent( new Event( 'fullscreenchange' ) ) ;
        expect( heard ).toBe( 2 ) ;
        expect( document.listening ).toBe( 0 ) ;
    } ) ;

    test( 'an element can go fullscreen where the page may and the method exists' , () =>
    {
        expect( canRequestFullscreen( { requestFullscreen : () => {} } ) ).toBe( true ) ;
        expect( canRequestFullscreen( {} ) ).toBe( false ) ;
        expect( canRequestFullscreen( null ) ).toBe( false ) ;

        document.fullscreenEnabled = false ;
        expect( canRequestFullscreen( { requestFullscreen : () => {} } ) ).toBe( false ) ;

        globalThis.document = { webkitFullscreenEnabled : true } ;
        expect( canRequestFullscreen( { webkitRequestFullscreen : () => {} } ) ).toBe( true ) ;
    } ) ;

    test( 'a request taken, refused, impossible' , async () =>
    {
        expect( await requestFullscreen( { requestFullscreen : async () => {} } ) ).toBe( true ) ;
        expect( await requestFullscreen( { requestFullscreen : async () => { throw refusal( 'TypeError' ) ; } } ) ).toBe( false ) ;
        expect( await requestFullscreen( {} ) ).toBe( false ) ;
    } ) ;

    test( 'leaving, under both spellings, and when nothing is fullscreen' , async () =>
    {
        expect( await exitFullscreen() ).toBe( false ) ;

        document.fullscreenElement = {} ;
        expect( await exitFullscreen() ).toBe( true ) ;
        expect( getFullscreenElement() ).toBeNull() ;

        let left = false ;

        globalThis.document = { webkitExitFullscreen : () => { left = true ; } , webkitFullscreenElement : {} } ;
        expect( await exitFullscreen() ).toBe( true ) ;
        expect( left ).toBe( true ) ;
    } ) ;
} ) ;
