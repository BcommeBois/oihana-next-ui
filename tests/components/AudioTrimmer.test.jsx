import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import audioTrimmer from '../../src/@locale/components/audioTrimmer' ;

import AudioTrimmer      from '../../src/components/media/AudioTrimmer' ;
import AudioTrimmerModal from '../../src/components/media/AudioTrimmerModal' ;

import TrimField       from '../../src/components/media/trimmer/TrimField' ;
import TrimStage       from '../../src/components/media/trimmer/TrimStage' ;
import TrimTrack       from '../../src/components/media/trimmer/TrimTrack' ;
import trimErrors      from '../../src/components/media/trimmer/trimErrors' ;
import useTrimPlayback from '../../src/components/media/trimmer/useTrimPlayback' ;

import { END , START } from '../../src/helpers/audio/trim/moveTrim' ;

import { withLocale }            from '../support/locale' ;
import { findElement , runHook } from '../support/hook' ;

const labels = audioTrimmer.fr ;

const render = element => renderToStaticMarkup( withLocale( { components : { audioTrimmer : labels } } , element ) ) ;

const SOURCE = { duration : 33 , file : new File( [ 'sound' ] , 'a.m4a' ) , peaks : [ 0 , 1 ] , url : 'blob:a' } ;

describe( 'AudioTrimmer' , () =>
{
    test( 'waits for the sound, and the dialog holds nothing while it is closed' , () =>
    {
        const html = render( <AudioTrimmer src="/a.mp3" /> ) ;

        expect( html ).toContain( 'aria-busy="true"' ) ;
        expect( html ).toContain( `aria-label="${ labels.region }"` ) ;
        expect( render( <AudioTrimmerModal src="/a.mp3" /> ) ).not.toContain( 'aria-busy' ) ;
    } ) ;

    test( 'every reason has its sentence, in the two languages' , () =>
    {
        const reasons = Object.keys( trimErrors ).sort() ;

        expect( Object.keys( audioTrimmer.fr.errors ).sort() ).toEqual( reasons ) ;
        expect( Object.keys( audioTrimmer.en.errors ).sort() ).toEqual( reasons ) ;
    } ) ;

    test( 'the whole sound at first : nothing to reset' , () =>
    {
        const html = render( <TrimStage labels={ labels } minDuration={ 1 } source={ SOURCE } /> ) ;

        expect( html ).toContain( 'aria-valuenow="0"' ) ;
        expect( html ).toContain( 'aria-valuenow="33"' ) ;
        expect( html ).toMatch( /<button[^>]*disabled[^>]*>.*Tout le son/ ) ;
    } ) ;

    test( 'opens on the extract it is given, inside the sound whatever it is' , () =>
    {
        const stage = defaultValue => render( <TrimStage defaultValue={ defaultValue } labels={ labels } minDuration={ 1 } source={ SOURCE } /> ) ;

        const html = stage( { end : 28.9 , start : 3.2 } ) ;

        expect( html ).toContain( 'aria-valuenow="3.2"' ) ;
        expect( html ).toContain( 'aria-valuenow="28.9"' ) ;
        expect( html ).toMatch( /Extrait : 0:25[.,]7 sur 0:33[.,]0/ ) ;

        expect( stage( { end : 99 , start : 60 } ) ).toContain( 'aria-valuenow="32"' ) ;
    } ) ;
} ) ;

describe( 'TrimTrack' , () =>
{
    const press = ( edge , event ) =>
    {
        const moves = [] ;

        const tree = runHook( () => TrimTrack( { duration : 33 , labels , onMove : ( ...move ) => moves.push( move ) , position : 4 , range : { end : 20 , start : 4 } , say : String } ) ).current ;

        const handle = findElement( tree , ( { props } ) => props.role === 'slider' && props[ 'aria-label' ] === labels[ edge ] ) ;

        handle.props.onKeyDown( { preventDefault() {} , ...event } ) ;

        return moves ;
    } ;

    test( 'the arrows, Shift, Page and the two ends' , () =>
    {
        expect( press( START , { key : 'ArrowRight' } ) ).toEqual( [ [ START , 4.1 ] ] ) ;
        expect( press( START , { key : 'ArrowLeft' , shiftKey : true } ) ).toEqual( [ [ START , 3 ] ] ) ;
        expect( press( END , { key : 'PageUp' } ) ).toEqual( [ [ END , 30 ] ] ) ;
        expect( press( START , { key : 'Home' } ) ).toEqual( [ [ START , 0 ] ] ) ;
        expect( press( END , { key : 'End' } ) ).toEqual( [ [ END , 33 ] ] ) ;
    } ) ;

    test( 'the other keys, and those of the browser, are left alone' , () =>
    {
        expect( press( START , { key : 'Tab' } ) ).toEqual( [] ) ;
        expect( press( START , { ctrlKey : true , key : 'ArrowLeft' } ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'TrimField' , () =>
{
    test( 'applied as it is typed, and left as typed until it is left' , () =>
    {
        const typed = [] ;

        const field = runHook( () => TrimField( { label : 'Début' , onChange : value => typed.push( value ) , separator : ',' , value : 3.2 } ) ) ;

        const input = () => findElement( field.current , ( { type } ) => type === 'input' ).props ;

        expect( input().value ).toBe( '0:03,2' ) ;

        input().onChange( { target : { value : '1:' } } ) ;
        input().onChange( { target : { value : '1:0,5' } } ) ;

        expect( typed ).toEqual( [ 60.5 ] ) ;
        expect( input().value ).toBe( '1:0,5' ) ;

        input().onBlur() ;
        expect( input().value ).toBe( '0:03,2' ) ;
    } ) ;
} ) ;

describe( 'useTrimPlayback' , () =>
{
    const { cancelAnimationFrame , requestAnimationFrame } = globalThis ;

    beforeEach( () =>
    {
        globalThis.requestAnimationFrame = () => 1 ;
        globalThis.cancelAnimationFrame  = () => {} ;
    } ) ;

    afterEach( () => Object.assign( globalThis , { cancelAnimationFrame , requestAnimationFrame } ) ) ;

    const listen = ( { at , paused = true } ) =>
    {
        const calls = [] ;

        const media = { currentTime : at , pause : () => calls.push( 'pause' ) , paused , play : () => calls.push( 'play' ) , seek : to => calls.push( to ) } ;

        const { current } = runHook( () => useTrimPlayback( { current : { currentTime : at } } , media , { end : 20 , start : 4 } ) ) ;

        return { calls , ...current } ;
    } ;

    test( 'starts at the start of the extract, or goes on where it was' , () =>
    {
        for ( const [ at , from ] of [ [ 0 , 4 ] , [ 12 , 12 ] , [ 20 , 4 ] , [ 30 , 4 ] ] )
        {
            const { calls , toggle } = listen( { at } ) ;

            toggle() ;
            expect( calls ).toEqual( [ from , 'play' ] ) ;
        }
    } ) ;

    test( 'stops at the end of the extract, and never leaves it' , () =>
    {
        expect( listen( { at : 20.01 , paused : false } ).calls ).toEqual( [ 'pause' , 20 ] ) ;

        const { calls , seek } = listen( { at : 5 } ) ;

        seek( 31 ) ;
        seek( 1 ) ;
        expect( calls ).toEqual( [ 20 , 4 ] ) ;
    } ) ;
} ) ;
